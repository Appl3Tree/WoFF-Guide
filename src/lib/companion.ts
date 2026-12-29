// Lightweight companion & pre-cutoff gate engine — ZERO heavy catalog imports.
import { getPlaystyleStepIds } from '../data/progressIds';
import { PRE_CUTOFF_GATES, STORY_STEP_BRIEF_META } from '../data/volumeMeta';
import type {
  CompanionMirrorSummary,
  GuidePersistedState,
  GuidePlatform,
  PlaystyleMode,
  PreCutoffGateDefinition,
  RecoveryStatus,
} from '../types/guide';
import {
  COMPANION_MIRROR_KEY,
  isPlainRecord,
  isValidPlaystyle,
  parseRouteBookmark,
} from './storage';

export interface PlaystyleOptionMeta {
  id: PlaystyleMode;
  label: string;
  shortLabel: string;
  tagline: string;
  description: string;
}

export const PLAYSTYLE_OPTIONS: readonly PlaystyleOptionMeta[] = [
  {
    id: 'story',
    label: 'Story / Casual · Zero Missables',
    shortLabel: 'Story / Casual',
    tagline: 'Main story through True Ending + critical watchpoints',
    description:
      'Focuses on Volumes I–IV through the True Ending while keeping every one-time watchpoint (Secret Quacheon 7 & irreversible switches) visible.',
  },
  {
    id: 'platinum',
    label: 'Platinum / Trophies',
    shortLabel: 'Platinum',
    tagline: 'Every trophy & Gamerscore milestone for your edition',
    description:
      'Tracks all platform trophies/achievements: Base + EX Dungeons & 100-Board Mastery on PS4/Steam, or full 1,000G Maxima milestones on Xbox/Switch.',
  },
  {
    id: '100%',
    label: 'True 100%',
    shortLabel: 'True 100%',
    tagline: 'Complete Grymoire Codex (Base + DLC + Maxima)',
    description:
      'Tracks every single milestone across Base, Pre-Maxima DLC, and Maxima Endgame: 36 steps, 253 chests, 247 Mirages, 45 Interventions, 110 Coliseum bouts & all superbosses.',
  },
];

export interface RecoveryBadgeMeta {
  badgeClass: string;
  shortLabel: string;
}

export const RECOVERY_BADGE_META: Readonly<Record<RecoveryStatus, RecoveryBadgeMeta>> = {
  permanent: {
    badgeClass: 'woff-badge-rose',
    shortLabel: 'Permanent One-Time Quest',
  },
  'irreversible-shift': {
    badgeClass: 'woff-badge-prism',
    shortLabel: 'Irreversible Map Shift',
  },
  'temporary-lockout': {
    badgeClass: 'woff-badge-royal',
    shortLabel: 'Reopens Post-True Ending',
  },
  recoverable: {
    badgeClass: 'woff-badge-emerald',
    shortLabel: 'Recoverable via Revisit / Replay',
  },
  'inventory-cap': {
    badgeClass: 'woff-badge-prism',
    shortLabel: 'Inventory-Cap Trap (<99)',
  },
};

export interface CompanionSettings {
  playstyle: PlaystyleMode;
  focusMode: boolean;
}

export const DEFAULT_COMPANION_SETTINGS: CompanionSettings = {
  playstyle: '100%',
  focusMode: false,
};

export function parseCompanionSettings(raw: unknown): CompanionSettings {
  if (!isPlainRecord(raw)) {
    return { ...DEFAULT_COMPANION_SETTINGS };
  }
  const playstyle: PlaystyleMode = isValidPlaystyle(raw.playstyle)
    ? raw.playstyle
    : DEFAULT_COMPANION_SETTINGS.playstyle;
  const focusMode =
    typeof raw.focusMode === 'boolean'
      ? raw.focusMode
      : DEFAULT_COMPANION_SETTINGS.focusMode;
  return { playstyle, focusMode };
}

export function readCompanionSettings(): CompanionSettings {
  if (typeof window === 'undefined') return { ...DEFAULT_COMPANION_SETTINGS };
  try {
    const raw = window.localStorage.getItem(COMPANION_MIRROR_KEY);
    if (!raw) return { ...DEFAULT_COMPANION_SETTINGS };
    return parseCompanionSettings(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_COMPANION_SETTINGS };
  }
}

export interface EvaluatedPreCutoffGate {
  gate: PreCutoffGateDefinition;
  requiredIds: string[];
  remainingIds: string[];
  doneCount: number;
  totalCount: number;
  isSafeToAdvance: boolean;
}

const STEP_BRIEF_BY_ID: ReadonlyMap<string, (typeof STORY_STEP_BRIEF_META)[number]> = new Map(
  STORY_STEP_BRIEF_META.map((s) => [s.id, s]),
);

export function getGateRequiredIds(
  gate: PreCutoffGateDefinition,
  playstyle: PlaystyleMode,
  platform: GuidePlatform = 'ps4',
): string[] {
  if (playstyle === 'story') {
    return gate.storyIds;
  }
  if (playstyle === 'platinum') {
    const isMaximaBuiltIn = platform === 'xbox' || platform === 'switch';
    return isMaximaBuiltIn && gate.platinumMaximaIds
      ? gate.platinumMaximaIds
      : gate.platinumBaseIds;
  }
  return gate.hundredPercentIds;
}

export function evaluatePreCutoffGate(
  gate: PreCutoffGateDefinition,
  checked: Record<string, true>,
  playstyle: PlaystyleMode,
  platform: GuidePlatform = 'ps4',
): EvaluatedPreCutoffGate {
  const requiredIds = getGateRequiredIds(gate, playstyle, platform);
  const remainingIds: string[] = [];
  for (const id of requiredIds) {
    if (!Object.prototype.hasOwnProperty.call(checked, id)) {
      remainingIds.push(id);
    }
  }
  const totalCount = requiredIds.length;
  const doneCount = totalCount - remainingIds.length;
  return {
    gate,
    requiredIds,
    remainingIds,
    doneCount,
    totalCount,
    isSafeToAdvance: remainingIds.length === 0,
  };
}

export function getNextUncheckedCutoff(
  checked: Record<string, true>,
  playstyle: PlaystyleMode,
  platform: GuidePlatform = 'ps4',
): EvaluatedPreCutoffGate | null {
  for (const gate of PRE_CUTOFF_GATES) {
    const evaluated = evaluatePreCutoffGate(gate, checked, playstyle, platform);
    if (evaluated.totalCount > 0 && !evaluated.isSafeToAdvance) {
      return evaluated;
    }
  }
  return null;
}

export function resolveCurrentStepId(
  checked: Record<string, true>,
  routeBookmark: string,
  playstyle: PlaystyleMode,
  platform: GuidePlatform = 'ps4',
): string {
  const manual = parseRouteBookmark(routeBookmark);
  if (manual && STEP_BRIEF_BY_ID.has(manual.stepId)) {
    return manual.stepId;
  }
  const stepIds = getPlaystyleStepIds(playstyle, platform);
  const firstUnchecked = stepIds.find(
    (id) => !Object.prototype.hasOwnProperty.call(checked, id),
  );
  return firstUnchecked ?? stepIds[stepIds.length - 1] ?? 'vol1-01';
}

export function resolveCurrentStepLabel(
  state: GuidePersistedState,
  playstyle: PlaystyleMode,
): string {
  const stepId = resolveCurrentStepId(
    state.checked,
    state.preferences.routeBookmark,
    playstyle,
    state.preferences.platform,
  );
  const brief = STEP_BRIEF_BY_ID.get(stepId);
  if (!brief) return `Vol. ${state.preferences.activeVolume}`;
  return `Vol. ${brief.volume} · ${brief.chapterLabel}: ${brief.safeTitle}`;
}

export function buildCompanionMirrorSummary(
  state: GuidePersistedState,
  companion: CompanionSettings,
  updatedAt: string = new Date().toISOString(),
): CompanionMirrorSummary {
  const { playstyle, focusMode } = companion;
  const platform = state.preferences.platform;
  const currentLabel = resolveCurrentStepLabel(state, playstyle);
  const nextGate = getNextUncheckedCutoff(state.checked, playstyle, platform);
  const nextCutoff = nextGate
    ? `Vol. ${nextGate.gate.volume} · ${nextGate.gate.title} (${nextGate.remainingIds.length} left)`
    : null;
  return {
    playstyle,
    focusMode,
    currentLabel,
    nextCutoff,
    updatedAt,
  };
}

export function writeCompanionMirror(
  state: GuidePersistedState,
  companion: CompanionSettings,
): void {
  if (typeof window === 'undefined') return;
  try {
    const summary = buildCompanionMirrorSummary(state, companion);
    window.localStorage.setItem(COMPANION_MIRROR_KEY, JSON.stringify(summary));
  } catch {
    // Private browsing / quota errors are non-fatal for the local companion store.
  }
}
