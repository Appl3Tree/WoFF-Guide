import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import type { User } from 'firebase/auth';
import type {
  FirebaseServices,
  getGuideDocRef as GetGuideDocRef,
} from '../lib/firebase';
import { firebaseEnabled, GUIDE_SLUG } from '../lib/firebaseConfig';
import {
  parseCompanionSettings,
  readCompanionSettings,
  writeCompanionMirror,
  type CompanionSettings,
} from '../lib/companion';
import {
  AUTH_HINT_KEY,
  COMPANION_MIRROR_KEY,
  createDefaultState,
  getLocalStorageKey,
  hashPersistedState,
  isPlainRecord,
  isSafeStorageKey,
  isValidActiveVolume,
  isValidNoteKey,
  isValidPlatform,
  isValidPlaystyle,
  isValidTrackableId,
  isValidWatchpointId,
  LOCAL_STORAGE_KEY,
  MAX_CHECKED_KEYS,
  MAX_NOTE_KEYS,
  MAX_NOTE_LENGTH,
  MAX_REVIEWED_WATCHPOINTS,
  parseAndValidateBackupJson,
  parsePersistedState,
  ROUTE_BOOKMARK_PATTERN,
  sanitizePreferences,
  SCHEMA_VERSION,
  serializeBackupJson,
  THEME_MIRROR_KEY,
  toCloudPreferences,
} from '../lib/storage';
import {
  GuideSyncEngine,
  type CloudSyncAdapter,
  type ConditionalWriteResult,
  type SyncMeta,
} from '../lib/syncEngine';
import type {
  GuidePersistedState,
  GuidePlatform,
  GuidePreferences,
  PlaystyleMode,
  ScopeTag,
  SyncConflict,
  SyncStatus,
} from '../types/guide';

const SYNC_DEBOUNCE_MS = 900;

class UserFacingAuthError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'UserFacingAuthError';
  }
}

export interface GuideProgressContextValue {
  state: GuidePersistedState;
  playstyle: PlaystyleMode;
  focusMode: boolean;
  user: User | null;
  firebaseEnabled: boolean;
  syncStatus: SyncStatus;
  syncError: string | null;
  conflict: SyncConflict | null;
  isChecked: (id: string) => boolean;
  toggleChecked: (id: string) => void;
  setNote: (key: string, text: string, generation?: number) => void;
  setSpoilerSafe: (value: boolean) => void;
  setTheme: (theme: 'light' | 'dark') => void;
  setPlatform: (platform: GuidePlatform) => void;
  setPlaystyle: (playstyle: PlaystyleMode) => void;
  setFocusMode: (value: boolean) => void;
  toggleReviewedWatchpoint: (watchpointId: string) => void;
  setActiveVolume: (volume: number) => void;
  setRouteBookmark: (bookmark: string) => void;
  setHideCompleted: (value: boolean) => void;
  toggleScope: (scope: ScopeTag) => void;
  updatePreferences: (patch: Partial<GuidePreferences>) => void;
  resetProgress: (generation?: number) => void;
  exportBackup: () => string;
  authGeneration: number;
  getAuthGeneration: () => number;
  importBackup: (
    rawBackup: string,
    generation?: number,
  ) => { checkedCount: number; notesCount: number };
  ensureAuthReady: () => Promise<void>;
  signInEmail: (email: string, password: string) => Promise<void>;
  signUpEmail: (email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signInGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  retrySync: () => Promise<void>;
  resolveConflict: (choice: 'local' | 'cloud' | 'merge') => Promise<void>;
  clearSyncError: () => void;
}

const GuideProgressContext = createContext<GuideProgressContextValue | null>(null);

function readScopedLocalState(uid: string | null): GuidePersistedState {
  if (typeof window === 'undefined') return createDefaultState();
  try {
    const raw = window.localStorage.getItem(getLocalStorageKey(uid));
    if (raw) return parsePersistedState(JSON.parse(raw));
    if (uid === null) {
      const legacy = window.localStorage.getItem(LOCAL_STORAGE_KEY);
      if (legacy) return parsePersistedState(JSON.parse(legacy));
    }
    return createDefaultState();
  } catch {
    return createDefaultState();
  }
}

function hasScopedLocalRecord(uid: string | null): boolean {
  if (typeof window === 'undefined') return false;
  try {
    if (window.localStorage.getItem(getLocalStorageKey(uid)) !== null) return true;
    if (uid === null) {
      return window.localStorage.getItem(LOCAL_STORAGE_KEY) !== null;
    }
    return false;
  } catch {
    return false;
  }
}

function writeScopedLocalState(uid: string | null, next: GuidePersistedState): boolean {
  if (typeof window === 'undefined') return true;
  try {
    window.localStorage.setItem(getLocalStorageKey(uid), JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

function clearScopedLocalState(uid: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(getLocalStorageKey(uid));
    if (uid === null) {
      window.localStorage.removeItem(LOCAL_STORAGE_KEY);
    }
  } catch {
    // Ignore storage removal errors
  }
}

function getSyncMetaStorageKey(uid: string): string {
  return `${LOCAL_STORAGE_KEY}:meta:uid:${uid}`;
}

function readScopedSyncMeta(uid: string): SyncMeta | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(getSyncMetaStorageKey(uid));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isPlainRecord(parsed)) return null;
    const lastSyncedCloudHash =
      typeof parsed.lastSyncedCloudHash === 'string'
        ? parsed.lastSyncedCloudHash
        : parsed.lastSyncedCloudHash === null
          ? null
          : undefined;
    if (lastSyncedCloudHash === undefined) return null;
    const lastSyncedBase =
      parsed.lastSyncedBase === null || parsed.lastSyncedBase === undefined
        ? null
        : parsePersistedState(parsed.lastSyncedBase);
    return { lastSyncedCloudHash, lastSyncedBase };
  } catch {
    return null;
  }
}

function writeScopedSyncMeta(uid: string, meta: SyncMeta): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(getSyncMetaStorageKey(uid), JSON.stringify(meta));
  } catch {
    // Non-fatal; state write handles browser storage warnings
  }
}

function hasAuthHint(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(AUTH_HINT_KEY) === '1';
  } catch {
    return false;
  }
}

function setAuthHint(signedIn: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    if (signedIn) window.localStorage.setItem(AUTH_HINT_KEY, '1');
    else window.localStorage.removeItem(AUTH_HINT_KEY);
  } catch {
    // Ignore storage errors
  }
}

function formatAuthError(err: unknown): string {
  if (err instanceof UserFacingAuthError) {
    return err.message;
  }
  if (typeof err === 'object' && err !== null && 'code' in err) {
    const code = String(err.code ?? '');
    switch (code) {
      case 'auth/popup-blocked':
        return 'Sign-in popup was blocked. Allow popups or use Email/Password sign-in.';
      case 'auth/popup-closed-by-user':
      case 'auth/cancelled-popup-request':
        return 'Google sign-in popup was closed before completing.';
      case 'auth/invalid-credential':
      case 'auth/wrong-password':
      case 'auth/user-not-found':
        return 'Invalid email or password.';
      case 'auth/email-already-in-use':
        return 'Unable to complete registration with that email. Try signing in or resetting your password.';
      case 'auth/weak-password':
        return 'Please choose a stronger password (at least 10 characters).';
      case 'auth/invalid-email':
        return 'Please enter a valid email address.';
      case 'auth/too-many-requests':
        return 'Too many attempts. Please wait before trying again.';
      case 'auth/network-request-failed':
        return 'Could not connect right now. Check your internet connection and try again.';
      default:
        return 'Could not complete sign-in. Please try again.';
    }
  }
  return 'Could not complete sign-in. Please try again.';
}

interface LoadedFirebaseHandle {
  services: FirebaseServices;
  getGuideDocRef: typeof GetGuideDocRef;
}

let cachedFirebaseHandle: LoadedFirebaseHandle | null = null;

async function loadFirebaseHandle(): Promise<LoadedFirebaseHandle | null> {
  if (!firebaseEnabled) return null;
  if (cachedFirebaseHandle) return cachedFirebaseHandle;
  // Lazy code-split: guests without an auth hint never download or initialize Firebase SDKs.
  const mod = await import('../lib/firebase');
  const services = await mod.getFirebaseServices();
  if (!services) return null;
  cachedFirebaseHandle = { services, getGuideDocRef: mod.getGuideDocRef };
  return cachedFirebaseHandle;
}

export function GuideProgressProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GuidePersistedState>(() => readScopedLocalState(null));
  const [companion, setCompanion] = useState<CompanionSettings>(() => readCompanionSettings());
  const [user, setUser] = useState<User | null>(null);
  const [syncStatus, setSyncStatus] = useState<SyncStatus>('local-only');
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);
  const [authGeneration, setAuthGeneration] = useState<number>(0);

  const latestStateRef = useRef<GuidePersistedState>(state);
  const lastExternalHashRef = useRef<string | null>(null);
  const servicesRef = useRef<FirebaseServices | null>(null);
  const authReadyPromiseRef = useRef<Promise<FirebaseServices | null> | null>(null);
  const authUnsubRef = useRef<(() => void) | null>(null);
  const disposedRef = useRef(false);
  const debounceTimerRef = useRef<number | null>(null);
  const engineRef = useRef<GuideSyncEngine | null>(null);

  if (!engineRef.current) {
    const adapter: CloudSyncAdapter = {
      readCloud: async (uid: string) => {
        const handle = await loadFirebaseHandle();
        if (!handle || !firebaseEnabled) return null;
        const svc = handle.services;
        servicesRef.current = svc;
        const ref = handle.getGuideDocRef(svc, uid);
        const snap = await svc.getDoc(ref);
        if (!snap.exists()) return null;
        return parsePersistedState(snap.data());
      },
      writeCloudConditional: async (
        uid: string,
        nextState: GuidePersistedState,
        expectedRemoteHash: string | null,
      ): Promise<ConditionalWriteResult> => {
        const handle = await loadFirebaseHandle();
        if (!handle || !firebaseEnabled) {
          throw new Error('Cloud sync is not available right now.');
        }
        const svc = handle.services;
        servicesRef.current = svc;
        const ref = handle.getGuideDocRef(svc, uid);
        const sanitizedNext = parsePersistedState(nextState);
        const nextHash = hashPersistedState(sanitizedNext);

        return svc.runTransaction(svc.db, async (tx) => {
          const snap = await tx.get(ref);
          const remoteState = snap.exists() ? parsePersistedState(snap.data()) : null;
          const remoteHash = remoteState ? hashPersistedState(remoteState) : null;

          if (remoteHash === nextHash) {
            return { status: 'saved', hash: nextHash };
          }
          if (remoteHash !== expectedRemoteHash) {
            return {
              status: 'conflict',
              remoteState: remoteState ?? createDefaultState(),
              remoteHash,
            };
          }

          tx.set(ref, {
            checked: sanitizedNext.checked,
            notes: sanitizedNext.notes,
            preferences: toCloudPreferences(sanitizedNext.preferences),
            guideSlug: GUIDE_SLUG,
            schemaVersion: SCHEMA_VERSION,
            updatedAt: svc.serverTimestamp(),
          });
          return { status: 'saved', hash: nextHash };
        });
      },
      readLocal: readScopedLocalState,
      hasLocalRecord: hasScopedLocalRecord,
      writeLocal: writeScopedLocalState,
      clearLocal: clearScopedLocalState,
      readSyncMeta: readScopedSyncMeta,
      writeSyncMeta: writeScopedSyncMeta,
    };

    engineRef.current = new GuideSyncEngine(state, adapter, {
      onStateChange: (next) => {
        latestStateRef.current = next;
        setState(next);
      },
      onStatusChange: setSyncStatus,
      onErrorChange: setSyncError,
      onConflictChange: setConflict,
      onAuthGenerationChange: (gen) => {
        if (!disposedRef.current) setAuthGeneration(gen);
      },
    });
  }

  const applyUserMutation = useCallback(
    (updater: (prev: GuidePersistedState) => GuidePersistedState) => {
      const prev = latestStateRef.current;
      const next = updater(prev);
      if (next === prev) return;
      lastExternalHashRef.current = null;
      latestStateRef.current = next;
      engineRef.current!.setLocalState(next, true);
      setState(next);
    },
    [],
  );

  const attachAuthListener = useCallback((svc: FirebaseServices): FirebaseServices => {
    servicesRef.current = svc;
    if (!authUnsubRef.current && !disposedRef.current) {
      const engine = engineRef.current!;
      authUnsubRef.current = svc.onAuthStateChanged(svc.auth, async (nextUser) => {
        if (disposedRef.current) return;
        if (debounceTimerRef.current !== null) {
          window.clearTimeout(debounceTimerRef.current);
          debounceTimerRef.current = null;
        }
        setAuthHint(Boolean(nextUser));
        setUser(nextUser);
        await engine.handleAuthChange(nextUser?.uid ?? null);
      });
    }
    return svc;
  }, []);

  const ensureServices = useCallback((): Promise<FirebaseServices | null> => {
    if (!firebaseEnabled) return Promise.resolve(null);
    if (servicesRef.current) {
      return Promise.resolve(attachAuthListener(servicesRef.current));
    }
    if (authReadyPromiseRef.current) return authReadyPromiseRef.current;

    const promise = loadFirebaseHandle()
      .then((handle) => {
        const svc = handle?.services ?? null;
        if (disposedRef.current || !svc) {
          authReadyPromiseRef.current = null;
          return null;
        }
        return attachAuthListener(svc);
      })
      .catch((err) => {
        authReadyPromiseRef.current = null;
        throw err;
      });

    authReadyPromiseRef.current = promise;
    return promise;
  }, [attachAuthListener]);

  const ensureAuthReady = useCallback(async (): Promise<void> => {
    try {
      await ensureServices();
    } catch {
      // Explicit auth actions surface formatted errors via formatAuthError()
    }
  }, [ensureServices]);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === AUTH_HINT_KEY) {
        if (e.newValue === '1' && firebaseEnabled) {
          void ensureServices().catch(() => {});
        }
        return;
      }
      if (e.key === COMPANION_MIRROR_KEY && e.newValue) {
        try {
          const nextCompanion = parseCompanionSettings(JSON.parse(e.newValue));
          setCompanion((prev) =>
            prev.playstyle === nextCompanion.playstyle &&
            prev.focusMode === nextCompanion.focusMode
              ? prev
              : nextCompanion,
          );
        } catch {
          // Ignore corrupted cross-tab companion mirror
        }
        return;
      }
      const activeUid = engineRef.current?.getActiveUid() ?? null;
      if (activeUid && e.key === getSyncMetaStorageKey(activeUid) && e.newValue) {
        const meta = readScopedSyncMeta(activeUid);
        if (meta) {
          engineRef.current?.applyExternalSyncMeta(activeUid, meta);
        }
        return;
      }
      const persistUid = engineRef.current?.getPersistUid() ?? null;
      if (e.key !== getLocalStorageKey(persistUid) || !e.newValue) return;
      try {
        const external = parsePersistedState(JSON.parse(e.newValue));
        const extHash = hashPersistedState(external);
        if (extHash !== hashPersistedState(latestStateRef.current)) {
          lastExternalHashRef.current = extHash;
          latestStateRef.current = external;
          engineRef.current?.applyExternalStorageState(external);
          setState(external);
        }
      } catch {
        // Ignore corrupted cross-tab value
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [ensureServices]);

  // Default to Sunlit Storybook Light theme; toggle `.dark` class only for Twilight Dark theme.
  useEffect(() => {
    const root = document.documentElement;
    const nextTheme = state.preferences.theme === 'dark' ? 'dark' : 'light';
    if (nextTheme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem(THEME_MIRROR_KEY, nextTheme);
    } catch {
      // Ignore storage errors
    }
  }, [state.preferences.theme]);

  // Persist local companion preferences (playstyle, focusMode) & live summary to ff-guides:companion:woff.
  // Managed completely outside GuideSyncEngine so cloud adoption/merge never overwrites playstyle or focusMode.
  useEffect(() => {
    writeCompanionMirror(state, companion);
  }, [state, companion]);

  const triggerBestEffortFlush = useCallback((): void => {
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const engine = engineRef.current;
    if (!engine || !firebaseEnabled || !engine.isCloudReady()) return;
    if (engine.isCleanlySynced()) return;
    void engine.drainCloudWrites();
  }, []);

  useEffect(() => {
    disposedRef.current = false;
    const engine = engineRef.current!;
    if (firebaseEnabled && hasAuthHint()) {
      void ensureServices().catch(() => {});
    }

    return () => {
      disposedRef.current = true;
      engine.dispose();
      authUnsubRef.current?.();
      authUnsubRef.current = null;
      authReadyPromiseRef.current = null;
    };
  }, [ensureServices]);

  useEffect(() => {
    const engine = engineRef.current;
    if (
      !firebaseEnabled ||
      !user ||
      !engine ||
      !engine.isCloudReady() ||
      conflict ||
      syncStatus === 'error'
    ) {
      return;
    }
    if (debounceTimerRef.current !== null) window.clearTimeout(debounceTimerRef.current);
    debounceTimerRef.current = window.setTimeout(() => {
      debounceTimerRef.current = null;
      const hash = hashPersistedState(latestStateRef.current);
      if (engine.isCleanlySynced() || hash === lastExternalHashRef.current) return;
      void engine.drainCloudWrites();
    }, SYNC_DEBOUNCE_MS);
    return () => {
      if (debounceTimerRef.current !== null) {
        window.clearTimeout(debounceTimerRef.current);
        debounceTimerRef.current = null;
      }
    };
  }, [state, user, conflict, syncStatus]);

  useEffect(() => {
    const handleFlush = () => triggerBestEffortFlush();
    const handleVisibility = () => {
      if (document.visibilityState === 'hidden') triggerBestEffortFlush();
    };
    const handleOnline = () => {
      if (firebaseEnabled) void engineRef.current?.retrySync();
    };
    window.addEventListener('pagehide', handleFlush);
    window.addEventListener('online', handleOnline);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      window.removeEventListener('pagehide', handleFlush);
      window.removeEventListener('online', handleOnline);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [triggerBestEffortFlush]);

  const isChecked = useCallback(
    (id: string) => Object.prototype.hasOwnProperty.call(state.checked, id),
    [state.checked],
  );

  const toggleChecked = useCallback(
    (id: string) => {
      if (!isSafeStorageKey(id) || !isValidTrackableId(id)) return;
      applyUserMutation((prev) => {
        const nextChecked = { ...prev.checked };
        if (Object.prototype.hasOwnProperty.call(nextChecked, id)) {
          delete nextChecked[id];
        } else {
          if (Object.keys(nextChecked).length >= MAX_CHECKED_KEYS) return prev;
          nextChecked[id] = true;
        }
        return { ...prev, checked: nextChecked };
      });
    },
    [applyUserMutation],
  );

  const setNote = useCallback(
    (key: string, text: string, generation?: number) => {
      if (
        (generation !== undefined && generation !== engineRef.current!.getAuthGeneration()) ||
        !isValidNoteKey(key)
      ) {
        return;
      }
      applyUserMutation((prev) => {
        const nextNotes = { ...prev.notes };
        if (text.trim().length === 0) {
          if (!Object.prototype.hasOwnProperty.call(nextNotes, key)) return prev;
          delete nextNotes[key];
        } else {
          if (
            !Object.prototype.hasOwnProperty.call(nextNotes, key) &&
            Object.keys(nextNotes).length >= MAX_NOTE_KEYS
          ) {
            return prev;
          }
          const nextValue = text.slice(0, MAX_NOTE_LENGTH);
          if (nextNotes[key] === nextValue) return prev;
          nextNotes[key] = nextValue;
        }
        return { ...prev, notes: nextNotes };
      });
    },
    [applyUserMutation],
  );

  const updatePreferences = useCallback(
    (patch: Partial<GuidePreferences>) => {
      applyUserMutation((prev) => ({
        ...prev,
        preferences: sanitizePreferences({ ...prev.preferences, ...patch }),
      }));
    },
    [applyUserMutation],
  );

  const setSpoilerSafe = useCallback(
    (value: boolean) => {
      applyUserMutation((prev) => {
        const nextVal = Boolean(value);
        if (prev.preferences.spoilerSafe === nextVal) return prev;
        return {
          ...prev,
          preferences: sanitizePreferences({ ...prev.preferences, spoilerSafe: nextVal }),
        };
      });
    },
    [applyUserMutation],
  );

  const setTheme = useCallback(
    (theme: 'light' | 'dark') => {
      const nextTheme = theme === 'dark' ? 'dark' : 'light';
      applyUserMutation((prev) => {
        if (prev.preferences.theme === nextTheme) return prev;
        return {
          ...prev,
          preferences: sanitizePreferences({ ...prev.preferences, theme: nextTheme }),
        };
      });
    },
    [applyUserMutation],
  );

  const setPlatform = useCallback(
    (platform: GuidePlatform) => {
      if (!isValidPlatform(platform)) return;
      applyUserMutation((prev) => {
        if (prev.preferences.platform === platform) return prev;
        return {
          ...prev,
          preferences: sanitizePreferences({ ...prev.preferences, platform }),
        };
      });
    },
    [applyUserMutation],
  );

  const setPlaystyle = useCallback((playstyle: PlaystyleMode) => {
    if (!isValidPlaystyle(playstyle)) return;
    setCompanion((prev) => (prev.playstyle === playstyle ? prev : { ...prev, playstyle }));
  }, []);

  const setFocusMode = useCallback((value: boolean) => {
    const nextVal = Boolean(value);
    setCompanion((prev) => (prev.focusMode === nextVal ? prev : { ...prev, focusMode: nextVal }));
  }, []);

  const toggleReviewedWatchpoint = useCallback(
    (watchpointId: string) => {
      if (!isValidWatchpointId(watchpointId)) return;
      applyUserMutation((prev) => {
        const current = prev.preferences.reviewedWatchpoints;
        const exists = current.includes(watchpointId);
        const nextWatchpoints = exists
          ? current.filter((id) => id !== watchpointId)
          : [...current, watchpointId].slice(-MAX_REVIEWED_WATCHPOINTS);
        return {
          ...prev,
          preferences: sanitizePreferences({
            ...prev.preferences,
            reviewedWatchpoints: nextWatchpoints,
          }),
        };
      });
    },
    [applyUserMutation],
  );

  const setActiveVolume = useCallback(
    (volume: number) => {
      if (!isValidActiveVolume(volume)) return;
      applyUserMutation((prev) => {
        if (prev.preferences.activeVolume === volume) return prev;
        return {
          ...prev,
          preferences: sanitizePreferences({ ...prev.preferences, activeVolume: volume }),
        };
      });
    },
    [applyUserMutation],
  );

  const setRouteBookmark = useCallback(
    (bookmark: string) => {
      const nextBookmark =
        bookmark === '' ? '' : ROUTE_BOOKMARK_PATTERN.test(bookmark) ? bookmark : null;
      if (nextBookmark === null) return;
      applyUserMutation((prev) => {
        if (prev.preferences.routeBookmark === nextBookmark) return prev;
        return {
          ...prev,
          preferences: sanitizePreferences({
            ...prev.preferences,
            routeBookmark: nextBookmark,
          }),
        };
      });
    },
    [applyUserMutation],
  );

  const setHideCompleted = useCallback(
    (value: boolean) => {
      applyUserMutation((prev) => {
        const nextVal = Boolean(value);
        if (prev.preferences.hideCompleted === nextVal) return prev;
        return {
          ...prev,
          preferences: sanitizePreferences({ ...prev.preferences, hideCompleted: nextVal }),
        };
      });
    },
    [applyUserMutation],
  );

  const toggleScope = useCallback(
    (scope: ScopeTag) => {
      applyUserMutation((prev) => {
        const current = prev.preferences.activeScopes;
        const exists = current.includes(scope);
        if (exists && current.length <= 1) return prev;
        const nextScopes = exists
          ? current.filter((s) => s !== scope)
          : [...current, scope];
        return {
          ...prev,
          preferences: sanitizePreferences({
            ...prev.preferences,
            activeScopes: nextScopes,
          }),
        };
      });
    },
    [applyUserMutation],
  );

  const resetProgress = useCallback(
    (generation?: number) => {
      const effectiveGen = generation ?? engineRef.current!.getAuthGeneration();
      if (!engineRef.current!.canImportBackup(effectiveGen)) {
        throw new Error('Your sign-in changed while this window was open. No progress was cleared.');
      }
      applyUserMutation((prev) => ({
        schemaVersion: SCHEMA_VERSION,
        guideSlug: GUIDE_SLUG,
        checked: {},
        notes: {},
        preferences: sanitizePreferences({
          ...prev.preferences,
          reviewedWatchpoints: [],
          routeBookmark: '',
        }),
      }));
    },
    [applyUserMutation],
  );

  const exportBackup = useCallback(
    () => serializeBackupJson(latestStateRef.current, GUIDE_SLUG),
    [],
  );

  const getAuthGeneration = useCallback(() => engineRef.current!.getAuthGeneration(), []);

  const importBackup = useCallback(
    (rawBackup: string, generation?: number) => {
      const effectiveGen = generation ?? engineRef.current!.getAuthGeneration();
      if (!engineRef.current!.canImportBackup(effectiveGen)) {
        throw new Error(
          'Your sign-in changed while this window was open. Reopen Backup and choose the file again.',
        );
      }
      const validated = parseAndValidateBackupJson(rawBackup, GUIDE_SLUG);
      applyUserMutation(() => validated);
      return {
        checkedCount: Object.keys(validated.checked).length,
        notesCount: Object.keys(validated.notes).length,
      };
    },
    [applyUserMutation],
  );

  const signInEmail = useCallback(
    async (email: string, password: string) => {
      setSyncError(null);
      if (password.length < 6 || password.trim().length === 0) {
        throw new Error('Please enter your password (at least 6 characters).');
      }
      try {
        const svc = await ensureServices();
        if (!svc) throw new UserFacingAuthError('Cloud sign-in is not available right now.');
        await svc.signInWithEmailAndPassword(svc.auth, email.trim(), password);
        setAuthHint(true);
      } catch (err) {
        throw new Error(formatAuthError(err));
      }
    },
    [ensureServices],
  );

  const signUpEmail = useCallback(
    async (email: string, password: string) => {
      setSyncError(null);
      if (password.length < 10 || password.trim().length === 0) {
        throw new Error(
          'Please choose a password of at least 10 characters (cannot be spaces only).',
        );
      }
      try {
        const svc = await ensureServices();
        if (!svc) throw new UserFacingAuthError('Cloud sign-in is not available right now.');
        await svc.createUserWithEmailAndPassword(svc.auth, email.trim(), password);
        setAuthHint(true);
      } catch (err) {
        throw new Error(formatAuthError(err));
      }
    },
    [ensureServices],
  );

  const resetPassword = useCallback(
    async (email: string) => {
      setSyncError(null);
      try {
        const svc = await ensureServices();
        if (!svc) throw new UserFacingAuthError('Cloud sign-in is not available right now.');
        await svc.sendPasswordResetEmail(svc.auth, email.trim());
      } catch (err) {
        if (
          typeof err === 'object' &&
          err !== null &&
          'code' in err &&
          err.code === 'auth/user-not-found'
        ) {
          return;
        }
        throw new Error(formatAuthError(err));
      }
    },
    [ensureServices],
  );

  const signInGoogle = useCallback(async () => {
    setSyncError(null);
    try {
      const svc = await ensureServices();
      if (!svc) throw new UserFacingAuthError('Cloud sign-in is not available right now.');
      await svc.signInWithPopup(svc.auth, svc.googleProvider);
      setAuthHint(true);
    } catch (err) {
      throw new Error(formatAuthError(err));
    }
  }, [ensureServices]);

  const signOut = useCallback(async () => {
    let svc: FirebaseServices | null;
    try {
      svc = await ensureServices();
    } catch (err) {
      throw new Error(formatAuthError(err));
    }
    if (!svc) return;
    if (debounceTimerRef.current !== null) {
      window.clearTimeout(debounceTimerRef.current);
      debounceTimerRef.current = null;
    }
    const engine = engineRef.current;
    const activeUid = engine?.getActiveUid() ?? null;
    const persistUid = engine?.getPersistUid() ?? null;
    if (!engine?.isCleanlySynced()) {
      writeScopedLocalState(persistUid, latestStateRef.current);
      if (
        engine &&
        engine.isCloudReady() &&
        (typeof navigator === 'undefined' || navigator.onLine !== false)
      ) {
        let timerId: number | null = null;
        const deadline = new Promise<void>((resolve) => {
          timerId = window.setTimeout(resolve, 2500);
        });
        try {
          await Promise.race([engine.drainCloudWrites(), deadline]);
        } finally {
          if (timerId !== null) window.clearTimeout(timerId);
        }
      }
    }
    const cleanlySynced = Boolean(engine?.isCleanlySynced());
    if (persistUid !== null && cleanlySynced) {
      clearScopedLocalState(persistUid);
    }
    try {
      if (typeof window !== 'undefined') {
        if (activeUid !== null && activeUid !== persistUid) {
          window.localStorage.removeItem(getSyncMetaStorageKey(activeUid));
        }
        if (persistUid !== null && cleanlySynced) {
          window.localStorage.removeItem(getSyncMetaStorageKey(persistUid));
        }
      }
    } catch {
      // Ignore storage removal errors
    }
    try {
      await svc.signOut(svc.auth);
      setAuthHint(false);
    } catch (err) {
      throw new Error(formatAuthError(err));
    }
  }, [ensureServices]);

  const retrySync = useCallback(async () => {
    if (!firebaseEnabled) return;
    await engineRef.current?.retrySync();
  }, []);

  const resolveConflict = useCallback(async (choice: 'local' | 'cloud' | 'merge') => {
    await engineRef.current?.resolveConflict(choice);
  }, []);

  const clearSyncError = useCallback(() => setSyncError(null), []);

  const value = useMemo<GuideProgressContextValue>(
    () => ({
      state,
      playstyle: companion.playstyle,
      focusMode: companion.focusMode,
      user,
      firebaseEnabled,
      syncStatus,
      syncError,
      conflict,
      isChecked,
      toggleChecked,
      setNote,
      setSpoilerSafe,
      setTheme,
      setPlatform,
      setPlaystyle,
      setFocusMode,
      toggleReviewedWatchpoint,
      setActiveVolume,
      setRouteBookmark,
      setHideCompleted,
      toggleScope,
      updatePreferences,
      resetProgress,
      exportBackup,
      authGeneration,
      getAuthGeneration,
      importBackup,
      ensureAuthReady,
      signInEmail,
      signUpEmail,
      resetPassword,
      signInGoogle,
      signOut,
      retrySync,
      resolveConflict,
      clearSyncError,
    }),
    [
      state,
      companion.playstyle,
      companion.focusMode,
      user,
      syncStatus,
      syncError,
      conflict,
      isChecked,
      toggleChecked,
      setNote,
      setSpoilerSafe,
      setTheme,
      setPlatform,
      setPlaystyle,
      setFocusMode,
      toggleReviewedWatchpoint,
      setActiveVolume,
      setRouteBookmark,
      setHideCompleted,
      toggleScope,
      updatePreferences,
      resetProgress,
      exportBackup,
      authGeneration,
      getAuthGeneration,
      importBackup,
      ensureAuthReady,
      signInEmail,
      signUpEmail,
      resetPassword,
      signInGoogle,
      signOut,
      retrySync,
      resolveConflict,
      clearSyncError,
    ],
  );

  return (
    <GuideProgressContext.Provider value={value}>
      {children}
    </GuideProgressContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useGuideProgress(): GuideProgressContextValue {
  const ctx = useContext(GuideProgressContext);
  if (!ctx) throw new Error('useGuideProgress must be used inside GuideProgressProvider');
  return ctx;
}
