import {
  lazy,
  Suspense,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  Archive,
  ArrowLeft,
  Cloud,
  Eye,
  EyeOff,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from 'lucide-react';
import { PrismStackCrest } from './components/svg/PrismStackCrest';
import { StarlightPrismProgress } from './components/svg/StarlightPrismProgress';
import {
  ChampionMedallionIcon,
  ColiseumArenaIcon,
  GrymoireStorybookIcon,
  MiragePrismIcon,
  MirageTotemIcon,
  MirajewelEmporiumIcon,
  SerafieScrollIcon,
  StarRibbonPointerIcon,
  TreasureChestIcon,
  type GameIconComponent,
} from './components/ui/GameIcons';
import { lockBodyScroll, ModalShell } from './components/ui/ModalShell';
import { PlaystyleModeSelector } from './components/ui/PlaystyleModeSelector';
import type { NavigationRequest } from './components/ui/tabListNav';
import { ModalErrorBoundary, ViewBoundary } from './components/ui/ViewBoundary';
import { StorybookHubView } from './components/views/StorybookHubView';
import { getProgressSummary } from './data/progressIds';
import { WALKTHROUGH_VOLUME_META } from './data/volumeMeta';
import { useGuideProgress } from './hooks/useGuideProgress';
import type { ActiveView, SearchResultItem } from './types/guide';

const StoryWalkthroughView = lazy(() => import('./components/views/StoryWalkthroughView'));
const MirageManualView = lazy(() => import('./components/views/MirageManualView'));
const QuestsAndExplorationView = lazy(() => import('./components/views/QuestsAndExplorationView'));
const ChestsAndPuzzlesView = lazy(() => import('./components/views/ChestsAndPuzzlesView'));
const ArenaAndMinigamesView = lazy(() => import('./components/views/ArenaAndMinigamesView'));
const ItemsAndShopsView = lazy(() => import('./components/views/ItemsAndShopsView'));
const TrophiesView = lazy(() => import('./components/views/TrophiesView'));

const CommandPalette = lazy(() => import('./components/ui/CommandPalette'));
const AuthSyncModal = lazy(() => import('./components/ui/AuthSyncModal'));
const BackupModal = lazy(() => import('./components/ui/BackupModal'));
const SyncConflictModal = lazy(() => import('./components/ui/SyncConflictModal'));

type OverlayKind = 'none' | 'search' | 'auth' | 'backup' | 'drawer';

const VOLUME_ROMAN: readonly string[] = ['I', 'II', 'III', 'IV', 'V'];

const NAV_TABS: readonly {
  id: ActiveView;
  label: string;
  ribbonLabel: string;
  icon: GameIconComponent;
}[] = [
  { id: 'hub', label: 'Storybook Hub', ribbonLabel: 'Storybook Hub', icon: GrymoireStorybookIcon },
  { id: 'walkthrough', label: 'Story Walkthrough', ribbonLabel: 'Walkthrough', icon: MirageTotemIcon },
  { id: 'mirages', label: 'Mirage Manual', ribbonLabel: 'Mirages & Boards', icon: MiragePrismIcon },
  { id: 'quests', label: 'Quests & Rifts', ribbonLabel: 'Interventions', icon: SerafieScrollIcon },
  { id: 'chests', label: 'Chests & Puzzles', ribbonLabel: 'Chests & Seals', icon: TreasureChestIcon },
  { id: 'arena', label: 'Arena & Minigames', ribbonLabel: 'Arena & Medals', icon: ColiseumArenaIcon },
  { id: 'items', label: 'Items & Shops', ribbonLabel: 'Items & Shops', icon: MirajewelEmporiumIcon },
  { id: 'trophies', label: 'Trophies & Maxima', ribbonLabel: 'Trophies', icon: ChampionMedallionIcon },
];

const DRAWER_FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function ViewLoadingFallback({ label }: { label: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="woff-storybook-plaque flex min-h-[240px] flex-col items-center justify-center gap-2.5 p-8 text-center"
    >
      <PrismStackCrest size={42} />
      <p className="font-storybook text-lg font-bold text-[var(--text-primary)]">
        Opening {label}…
      </p>
      <p className="text-xs text-[var(--text-muted)]">Turning pages in the Grymoire Codex</p>
    </div>
  );
}

function ModalLoadingFallback({
  title,
  onClose,
  closeDisabled = false,
}: {
  title: string;
  onClose: () => void;
  closeDisabled?: boolean;
}) {
  return (
    <ModalShell
      open={true}
      onClose={onClose}
      closeDisabled={closeDisabled}
      shouldRestoreFocus={() => false}
      title={title}
      maxWidthClass="max-w-md"
    >
      <p role="status" className="py-6 text-center text-sm text-[var(--text-secondary)]">
        Loading…
      </p>
    </ModalShell>
  );
}

function getSyncPillLabel(status: string, signedIn: boolean): string {
  if (!signedIn) return 'Save & Sync';
  switch (status) {
    case 'saving':
      return 'Saving…';
    case 'loading-cloud':
      return 'Checking…';
    case 'error':
      return 'Sync Paused';
    case 'conflict':
      return 'Resolve Sync';
    case 'saved':
      return 'Synced';
    default:
      return 'Save & Sync';
  }
}

export function App() {
  const {
    state,
    playstyle,
    user,
    syncStatus,
    conflict,
    setSpoilerSafe,
    setTheme,
    setPlaystyle,
    setActiveVolume,
    signOut,
  } = useGuideProgress();

  const [activeView, setActiveView] = useState<ActiveView>('hub');
  const [activeOverlay, setActiveOverlay] = useState<OverlayKind>('none');
  const [pendingNav, setPendingNav] = useState<NavigationRequest | null>(null);

  const navNonceRef = useRef(0);
  const mainRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement | null>(null);
  const overlayReturnFocusRef = useRef<HTMLElement | null>(null);
  const skipOverlayFocusRestoreRef = useRef(false);
  const activeOverlayRef = useRef<OverlayKind>('none');
  const prevEffectiveOverlayRef = useRef<OverlayKind | 'conflict'>('none');

  const summary = useMemo(
    () => getProgressSummary(state.checked, state.preferences.platform, playstyle),
    [state.checked, state.preferences.platform, playstyle],
  );

  // Strict single active overlay: cloud conflict always preempts every other modal or drawer.
  const effectiveOverlay: OverlayKind | 'conflict' = conflict ? 'conflict' : activeOverlay;

  useEffect(() => {
    activeOverlayRef.current = activeOverlay;
  }, [activeOverlay]);

  const openOverlay = useCallback((kind: Exclude<OverlayKind, 'none'>) => {
    // Capture focus BEFORE <header>/<main> receive inert and BEFORE lazy <Suspense> fallbacks mount.
    if (
      activeOverlayRef.current === 'none' &&
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
    ) {
      overlayReturnFocusRef.current = document.activeElement;
    } else if (kind === 'drawer' && !overlayReturnFocusRef.current) {
      overlayReturnFocusRef.current = drawerTriggerRef.current;
    }
    skipOverlayFocusRestoreRef.current = false;
    setActiveOverlay(kind);
  }, []);

  const closeOverlay = useCallback((options?: { skipFocusRestore?: boolean }) => {
    if (options?.skipFocusRestore) {
      skipOverlayFocusRestoreRef.current = true;
    }
    setActiveOverlay('none');
  }, []);

  // Restore focus once <header>/<main> are no longer inert after any modal or drawer closes.
  useEffect(() => {
    const prev = prevEffectiveOverlayRef.current;
    prevEffectiveOverlayRef.current = effectiveOverlay;
    if (prev !== 'none' && effectiveOverlay === 'none') {
      const skip = skipOverlayFocusRestoreRef.current;
      skipOverlayFocusRestoreRef.current = false;
      const target = overlayReturnFocusRef.current;
      overlayReturnFocusRef.current = null;
      if (skip) return;

      if (
        target &&
        target.isConnected &&
        target.getClientRects().length > 0 &&
        !target.closest('[inert]')
      ) {
        target.focus();
      } else {
        const activeDesktopTab = document.querySelector<HTMLElement>(
          '.woff-ribbon-tab[aria-current="page"]',
        );
        if (activeDesktopTab && activeDesktopTab.getClientRects().length > 0) {
          activeDesktopTab.focus();
        } else {
          mainRef.current?.focus({ preventScroll: true });
        }
      }
    }
  }, [effectiveOverlay]);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing || conflict) return;
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (activeOverlayRef.current === 'search') {
          closeOverlay();
        } else {
          openOverlay('search');
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [conflict, openOverlay, closeOverlay]);

  // Auto-close mobile Chapters drawer if viewport resizes to lg+ (>= 1024px)
  useEffect(() => {
    if (effectiveOverlay !== 'drawer' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(min-width: 1024px)');
    if (mq.matches) {
      closeOverlay();
      return;
    }
    const handleChange = (e: MediaQueryListEvent) => {
      if (e.matches) closeOverlay();
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, [effectiveOverlay, closeOverlay]);

  // Focus trap + ref-counted body scroll lock for Chapters slide-over drawer
  useEffect(() => {
    if (effectiveOverlay !== 'drawer') return;

    const releaseLock = lockBodyScroll();

    const drawerEl = drawerRef.current;
    if (drawerEl) {
      const first = drawerEl.querySelector<HTMLElement>(DRAWER_FOCUSABLE_SELECTOR);
      if (first) first.focus();
      else drawerEl.focus();
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeOverlay();
        return;
      }
      if (e.key !== 'Tab') return;
      const el = drawerRef.current;
      if (!el) return;
      const items = Array.from(el.querySelectorAll<HTMLElement>(DRAWER_FOCUSABLE_SELECTOR)).filter(
        (node) => node.getClientRects().length > 0,
      );
      if (items.length === 0) {
        e.preventDefault();
        el.focus();
        return;
      }
      const first = items[0]!;
      const last = items[items.length - 1]!;
      const active = document.activeElement;
      if (!(active instanceof HTMLElement) || !el.contains(active)) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      releaseLock();
    };
  }, [effectiveOverlay, closeOverlay]);

  const focusMainContent = useCallback(() => {
    window.requestAnimationFrame(() => {
      mainRef.current?.focus({ preventScroll: true });
    });
  }, []);

  const navigateTo = useCallback(
    (view: ActiveView, volume?: number, anchorId?: string) => {
      if (view === 'walkthrough' && volume !== undefined) {
        setActiveVolume(volume);
      }

      setActiveView(view);

      if (anchorId || volume !== undefined) {
        navNonceRef.current += 1;
        setPendingNav({
          view,
          anchorId,
          volume,
          nonce: navNonceRef.current,
        });
      } else {
        setPendingNav(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [setActiveVolume],
  );

  const handleNavigateTarget = useCallback(
    (view: ActiveView, anchorId?: string) => {
      navigateTo(view, undefined, anchorId);
    },
    [navigateTo],
  );

  const handleSearchSelect = useCallback(
    (item: SearchResultItem) => {
      navigateTo(item.targetView, item.targetVolume, item.targetAnchorId);
    },
    [navigateTo],
  );

  const consumeNav = useCallback(() => {
    setPendingNav(null);
  }, []);

  const isDark = state.preferences.theme === 'dark';
  const spoilerSafe = state.preferences.spoilerSafe;

  return (
    <div className="min-h-screen overflow-x-clip bg-[var(--bg-ground)] text-[var(--text-primary)]">
      <a
        href="#woff-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-xl focus:border-2 focus:border-[var(--book-outline)] focus:bg-[var(--accent-royal-btn)] focus:px-4 focus:py-2 focus:font-storybook focus:text-sm focus:font-bold focus:text-[var(--accent-royal-ink)]"
      >
        Skip to main content
      </a>

      {/* Slim Sticky Hardcover Storybook Masthead */}
      <header inert={effectiveOverlay !== 'none'} className="woff-masthead sticky top-0 z-40">
        <div className="mx-auto flex min-h-[64px] max-w-[1380px] flex-wrap items-center justify-between gap-2 px-3 py-2 sm:flex-nowrap sm:px-5">
          <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
            <a
              href="https://appl3tree.github.io/FF-Guides/"
              className="woff-hub-ribbon min-h-11 shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>All Guides</span>
            </a>

            <span
              aria-hidden="true"
              className="hidden h-7 border-l-2 border-dashed border-[var(--border-subtle)] sm:inline-block"
            />

            <h1 className="min-w-0 font-storybook text-base font-bold tracking-tight text-[var(--text-primary)] sm:text-lg">
              <button
                type="button"
                onClick={() => navigateTo('hub')}
                title="Return to Storybook Hub"
                className="woff-touch inline-flex max-w-full items-center gap-2 rounded-xl px-1 text-left"
              >
                <PrismStackCrest size={34} className="shrink-0" />
                <span className="truncate sm:hidden">WoFF</span>
                <span className="hidden truncate sm:inline xl:hidden">WoFF Codex</span>
                <span className="hidden truncate xl:inline">
                  World of Final Fantasy · Storybook Codex
                </span>
              </button>
            </h1>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => openOverlay('search')}
              aria-label="Search Grymoire Codex (Ctrl+K)"
              className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold sm:px-3"
            >
              <Search className="h-4 w-4 text-[var(--accent-royal-strong)]" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden rounded-md border border-[var(--border-subtle)] bg-[var(--bg-inset)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-muted)] xl:inline">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              aria-pressed={spoilerSafe}
              onClick={() => setSpoilerSafe(!spoilerSafe)}
              className={`woff-touch hidden items-center gap-1.5 px-2.5 py-2 text-xs font-bold lg:inline-flex ${
                spoilerSafe ? 'woff-btn-active' : 'woff-btn-ghost'
              }`}
            >
              {spoilerSafe ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Spoiler-Safe {spoilerSafe ? 'ON' : 'OFF'}</span>
            </button>

            <button
              type="button"
              onClick={() => openOverlay('backup')}
              className="woff-btn-ghost woff-touch hidden items-center gap-1.5 px-2.5 py-2 text-xs font-bold lg:inline-flex"
            >
              <Archive
                className="h-3.5 w-3.5 text-[var(--accent-prism-strong)]"
                aria-hidden="true"
              />
              <span>Backup</span>
            </button>

            <button
              type="button"
              onClick={() => openOverlay('auth')}
              aria-label={getSyncPillLabel(syncStatus, Boolean(user))}
              className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-bold sm:px-3"
            >
              <Cloud
                className={`h-4 w-4 ${
                  user ? 'text-[var(--accent-emerald-strong)]' : 'text-[var(--accent-royal-strong)]'
                }`}
                aria-hidden="true"
              />
              <span className="hidden md:inline">
                {getSyncPillLabel(syncStatus, Boolean(user))}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTheme(isDark ? 'light' : 'dark')}
              aria-label={
                isDark
                  ? 'Switch to Nine Wood Hills Sunlit Storybook Light theme'
                  : 'Switch to Cozy Starlit Grymoire Library Dark theme'
              }
              title={
                isDark
                  ? 'Nine Wood Hills Sunlit Storybook (Light)'
                  : 'Cozy Starlit Grymoire Library (Dark)'
              }
              className="woff-btn-ghost woff-touch inline-flex h-11 w-11 items-center justify-center"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[var(--accent-prism-strong)]" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--accent-royal-strong)]" aria-hidden="true" />
              )}
            </button>

            <button
              ref={drawerTriggerRef}
              type="button"
              onClick={() => openOverlay('drawer')}
              aria-expanded={effectiveOverlay === 'drawer'}
              aria-controls="woff-chapters-drawer"
              className="woff-btn-primary woff-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
              <span>Chapters</span>
            </button>
          </div>
        </div>

        {/* Compact <lg Utility Strip */}
        <div className="woff-stitch-t bg-[var(--bg-elevated)] lg:hidden">
          <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-2 px-3 py-1.5 sm:px-5">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-pressed={spoilerSafe}
                onClick={() => setSpoilerSafe(!spoilerSafe)}
                className={`woff-touch inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold ${
                  spoilerSafe ? 'woff-btn-active' : 'woff-btn-ghost'
                }`}
              >
                {spoilerSafe ? (
                  <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>Spoiler-Safe {spoilerSafe ? 'ON' : 'OFF'}</span>
              </button>
              <button
                type="button"
                onClick={() => openOverlay('backup')}
                className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold"
              >
                <Archive
                  className="h-3.5 w-3.5 text-[var(--accent-prism-strong)]"
                  aria-hidden="true"
                />
                <span>Backup</span>
              </button>
            </div>
            <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
              {playstyle === 'story' ? 'Story' : playstyle === 'platinum' ? 'Platinum' : '100%'} ·{' '}
              {summary.chestsOpened}/253 Chests · {summary.overallPercent}%
            </span>
          </div>
        </div>
      </header>

      {/* Authentic WoFF Illustrated Storybook Shell:
          Left-Docked Rounded Pill-Ribbon Bookmark Rail (lg+) + Main Storybook Spread */}
      <div
        inert={effectiveOverlay !== 'none'}
        className="mx-auto flex max-w-[1380px] flex-col gap-5 px-3 py-5 sm:px-5 sm:py-6 lg:flex-row lg:items-start lg:gap-6"
      >
        {/* Desktop lg+ Left-Docked Storybook Bookmark-Ribbon Rail */}
        <aside
          aria-label="Grymoire menu rail"
          className="hidden lg:sticky lg:top-[calc(var(--woff-header-height)+14px)] lg:block lg:w-[238px] lg:shrink-0 xl:w-[254px]"
        >
          <div className="woff-storybook-plaque space-y-4 p-4">
            <div className="flex flex-col items-center border-b-2 border-dashed border-[var(--border-subtle)] pb-2.5 text-center">
              <span className="woff-codex-flourish">Grymoire Menu</span>
              <p className="mt-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                Select a Storybook Bookmark
              </p>
            </div>

            <nav aria-label="Storybook sections" className="space-y-1.5">
              {NAV_TABS.map((tab) => {
                const Icon = tab.icon;
                const current = activeView === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-current={current ? 'page' : undefined}
                    onClick={() => navigateTo(tab.id)}
                    className="woff-ribbon-tab woff-touch px-3 py-2 text-left text-[13px]"
                  >
                    {current && (
                      <StarRibbonPointerIcon className="woff-star-pointer h-4 w-5 shrink-0" />
                    )}
                    <Icon className="h-5 w-5 shrink-0" />
                    <span className="min-w-0 truncate">{tab.ribbonLabel}</span>
                  </button>
                );
              })}
            </nav>

            {/* Playstyle Mode 3-Way Switcher */}
            <div className="woff-stitch-t pt-3">
              <p className="mb-1.5 text-center font-storybook text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Playstyle Mode
              </p>
              <PlaystyleModeSelector
                value={playstyle}
                onChange={setPlaystyle}
                variant="rail"
                ariaLabel="Sidebar playstyle mode selector"
              />
            </div>

            {/* WoFF-Inspired Status Plaque (echoing Funds / Play Time below the left menu) */}
            <div className="woff-inset space-y-2 p-3">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-storybook text-xs font-bold uppercase tracking-wider text-[var(--accent-prism-strong)]">
                  {playstyle === 'story'
                    ? 'Story Progress'
                    : playstyle === 'platinum'
                      ? 'Platinum Progress'
                      : 'Codex Progress'}
                </span>
                <span className="font-mono text-sm font-medium tabular-nums text-[var(--accent-royal-strong)]">
                  {summary.overallPercent}%
                </span>
              </div>
              <StarlightPrismProgress
                value={summary.overallDone}
                max={summary.overallTotal}
                ariaLabel="Overall Grymoire completion percentage"
                tone="gold"
                size="sm"
              />
              <dl className="grid grid-cols-2 gap-1.5 pt-0.5 text-[11px]">
                <div className="rounded-lg bg-[var(--bg-folio)] px-2 py-1">
                  <dt className="font-semibold text-[var(--text-muted)]">Mirages</dt>
                  <dd className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                    {summary.miragesDone}/{summary.miragesTotal}
                  </dd>
                </div>
                <div className="rounded-lg bg-[var(--bg-folio)] px-2 py-1">
                  <dt className="font-semibold text-[var(--text-muted)]">Chests</dt>
                  <dd className="font-mono font-medium tabular-nums text-[var(--text-primary)]">
                    {summary.chestsOpened}/{summary.chestsTotal}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Quick Volume Ribbons */}
            <div className="woff-stitch-t pt-3">
              <p className="mb-2 text-center font-storybook text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Quick Volume Jump
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {WALKTHROUGH_VOLUME_META.map((vol) => {
                  const isCurrentVol =
                    activeView === 'walkthrough' && state.preferences.activeVolume === vol.volume;
                  return (
                    <button
                      key={vol.volume}
                      type="button"
                      aria-label={`Jump to ${vol.shortLabel} (${vol.chapterSpan})`}
                      title={`${vol.shortLabel}: ${vol.chapterSpan}`}
                      onClick={() => navigateTo('walkthrough', vol.volume)}
                      className={`woff-touch inline-flex items-center justify-center rounded-lg border px-3 font-storybook text-xs font-bold transition-colors ${
                        isCurrentVol ? 'woff-btn-active' : 'woff-btn-ghost'
                      }`}
                    >
                      {VOLUME_ROMAN[vol.volume - 1] ?? vol.volume}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Main Storybook Content */}
        <main
          ref={mainRef}
          id="woff-main-content"
          tabIndex={-1}
          className="min-w-0 flex-1 focus:outline-none"
        >
          {activeView === 'hub' && (
            <ViewBoundary sectionName="Storybook Hub">
              <StorybookHubView onNavigateView={navigateTo} />
            </ViewBoundary>
          )}

          {activeView === 'walkthrough' && (
            <ViewBoundary sectionName="Story Walkthrough">
              <Suspense fallback={<ViewLoadingFallback label="Story Walkthrough" />}>
                <StoryWalkthroughView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'mirages' && (
            <ViewBoundary sectionName="Mirage Manual">
              <Suspense fallback={<ViewLoadingFallback label="Mirage Manual" />}>
                <MirageManualView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'quests' && (
            <ViewBoundary sectionName="Quests & Exploration">
              <Suspense fallback={<ViewLoadingFallback label="Quests & Exploration" />}>
                <QuestsAndExplorationView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'chests' && (
            <ViewBoundary sectionName="Chests & Puzzle Switches">
              <Suspense fallback={<ViewLoadingFallback label="Chests & Puzzle Switches" />}>
                <ChestsAndPuzzlesView
                  pendingNav={pendingNav}
                  onConsumeNav={consumeNav}
                  onNavigateToTarget={handleNavigateTarget}
                />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'arena' && (
            <ViewBoundary sectionName="Champions, Coliseum & Minigames">
              <Suspense fallback={<ViewLoadingFallback label="Champions & Arena" />}>
                <ArenaAndMinigamesView pendingNav={pendingNav} onConsumeNav={consumeNav} />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'items' && (
            <ViewBoundary sectionName="Items, Mirajewels & Shops">
              <Suspense fallback={<ViewLoadingFallback label="Items & Shops" />}>
                <ItemsAndShopsView
                  pendingNav={pendingNav}
                  onConsumeNav={consumeNav}
                  onNavigateToTarget={handleNavigateTarget}
                />
              </Suspense>
            </ViewBoundary>
          )}

          {activeView === 'trophies' && (
            <ViewBoundary sectionName="Achievements & Trophies">
              <Suspense fallback={<ViewLoadingFallback label="Achievements & Trophies" />}>
                <TrophiesView
                  pendingNav={pendingNav}
                  onConsumeNav={consumeNav}
                  onNavigateView={navigateTo}
                />
              </Suspense>
            </ViewBoundary>
          )}
        </main>
      </div>

      <footer
        inert={effectiveOverlay !== 'none'}
        className="woff-footer mt-8 py-5 text-center text-xs text-[var(--text-muted)]"
      >
        <div className="mx-auto flex max-w-[1380px] flex-col items-center justify-between gap-3 px-4 sm:flex-row sm:px-5">
          <p className="inline-flex items-center gap-2 font-storybook text-sm font-semibold text-[var(--text-secondary)]">
            <GrymoireStorybookIcon className="h-5 w-5 shrink-0" />
            <span>
              World of Final Fantasy: Maxima · Grymoire Illustrated Storybook &amp; Mirage Stack
              Codex
            </span>
          </p>
          <p className="woff-badge-prism inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs font-medium">
            <ChampionMedallionIcon className="h-4 w-4 shrink-0" />
            <span>
              {summary.overallDone} / {summary.overallTotal} Milestones ({summary.overallPercent}%)
            </span>
          </p>
        </div>
      </footer>

      {/* <lg Focus-Trapped Chapters Slide-Over Drawer */}
      {effectiveOverlay === 'drawer' && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[var(--scrim)] lg:hidden"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeOverlay();
          }}
        >
          <div
            ref={drawerRef}
            id="woff-chapters-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Chapters and Storybook Navigation"
            tabIndex={-1}
            className="flex h-full w-full max-w-xs flex-col border-l-2 border-[var(--book-outline)] bg-[var(--bg-folio)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b-2 border-dashed border-[var(--border-gilt)] bg-[var(--bg-elevated)] px-4 py-3.5">
              <div className="flex items-center gap-2">
                <PrismStackCrest size={30} />
                <span className="font-storybook text-base font-bold text-[var(--text-primary)]">
                  Grymoire Chapters
                </span>
              </div>
              <button
                type="button"
                onClick={() => closeOverlay()}
                aria-label="Close chapters drawer"
                className="woff-btn-ghost woff-touch inline-flex h-11 w-11 items-center justify-center"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-4">
              <nav aria-label="Primary sections" className="space-y-1.5">
                {NAV_TABS.map((tab) => {
                  const Icon = tab.icon;
                  const current = activeView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-current={current ? 'page' : undefined}
                      onClick={() => {
                        closeOverlay({ skipFocusRestore: true });
                        navigateTo(tab.id);
                        focusMainContent();
                      }}
                      className="woff-ribbon-tab woff-touch px-3 py-2.5 text-left text-sm"
                    >
                      {current && (
                        <StarRibbonPointerIcon className="woff-star-pointer h-4 w-5 shrink-0" />
                      )}
                      <Icon className="h-5 w-5 shrink-0" />
                      <span className="min-w-0 truncate">{tab.label}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="woff-stitch-t pt-4">
                <p className="woff-chapter-ribbon mb-2.5">Playstyle Mode</p>
                <PlaystyleModeSelector
                  value={playstyle}
                  onChange={setPlaystyle}
                  variant="rail"
                  ariaLabel="Mobile drawer playstyle mode selector"
                />
              </div>

              <div className="woff-stitch-t pt-4">
                <p className="woff-chapter-ribbon mb-2.5">Jump to Volume</p>
                <div className="space-y-1.5">
                  {WALKTHROUGH_VOLUME_META.map((vol) => (
                    <button
                      key={vol.volume}
                      type="button"
                      onClick={() => {
                        closeOverlay({ skipFocusRestore: true });
                        navigateTo('walkthrough', vol.volume);
                        focusMainContent();
                      }}
                      className="woff-btn-ghost woff-touch block w-full px-3 py-2 text-left text-xs font-semibold"
                    >
                      <span className="font-bold text-[var(--text-primary)]">{vol.shortLabel}</span>
                      <span className="block text-[11px] text-[var(--text-muted)]">
                        {vol.chapterSpan}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lazy Modals — Strict Single Active Overlay */}
      {effectiveOverlay === 'search' && (
        <ModalErrorBoundary title="Search Grymoire Codex" onClose={() => closeOverlay()}>
          <Suspense
            fallback={
              <ModalLoadingFallback title="Search Grymoire Codex" onClose={() => closeOverlay()} />
            }
          >
            <CommandPalette open={true} onClose={closeOverlay} onSelect={handleSearchSelect} />
          </Suspense>
        </ModalErrorBoundary>
      )}

      {effectiveOverlay === 'auth' && (
        <ModalErrorBoundary title="Save & Cloud Sync" onClose={() => closeOverlay()}>
          <Suspense
            fallback={
              <ModalLoadingFallback title="Save & Cloud Sync" onClose={() => closeOverlay()} />
            }
          >
            <AuthSyncModal open={true} onClose={() => closeOverlay()} />
          </Suspense>
        </ModalErrorBoundary>
      )}

      {effectiveOverlay === 'backup' && (
        <ModalErrorBoundary title="Backup & Restore Progress" onClose={() => closeOverlay()}>
          <Suspense
            fallback={
              <ModalLoadingFallback
                title="Backup & Restore Progress"
                onClose={() => closeOverlay()}
              />
            }
          >
            <BackupModal open={true} onClose={() => closeOverlay()} />
          </Suspense>
        </ModalErrorBoundary>
      )}

      {effectiveOverlay === 'conflict' && (
        <ModalErrorBoundary
          title="Choose How to Combine Your Progress"
          onClose={() => {}}
          closeDisabled={true}
          onEmergencySignOut={() => void signOut()}
        >
          <Suspense
            fallback={
              <ModalLoadingFallback
                title="Choose How to Combine Your Progress"
                onClose={() => {}}
                closeDisabled={true}
              />
            }
          >
            <SyncConflictModal />
          </Suspense>
        </ModalErrorBoundary>
      )}
    </div>
  );
}

export default App;
