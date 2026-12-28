import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ChevronDown,
  RotateCcw,
  Search,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import { LEGENDARY_CARETAKER_TIPS, MIRAGE_MANUAL } from '../../data/mirageManual';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';
import type { MirageRelease, MirageSize, SupportAbilityName } from '../../types/guide';
import { PrismariumLineageSvg } from '../svg/PrismariumLineageSvg';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import { MirageDossierBody } from './entryBodies';

interface MirageManualViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

type MirageTab = 'directory' | 'planner';
const MIRAGE_TABS: readonly MirageTab[] = ['directory', 'planner'];
const PAGE_SIZE = 40;

const SIZES: readonly ('All' | MirageSize)[] = ['All', 'S', 'M', 'L', 'XL'];
const RELEASES: readonly ('All' | MirageRelease)[] = [
  'All',
  'Base',
  'Pre-Maxima DLC',
  'Maxima',
];
const SUPPORT_OPTIONS: readonly ('All' | SupportAbilityName)[] = [
  'All',
  'Chill',
  'Flutter',
  'Sizzle',
  'Smash',
  'Zap',
  'Joyride',
  'Stroll',
];

function foldText(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .toLowerCase();
}

export function MirageManualView({ pendingNav, onConsumeNav }: MirageManualViewProps) {
  const { state } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;

  const [activeTab, setActiveTab] = useState<MirageTab>('directory');
  const [query, setQuery] = useState('');
  const [sizeFilter, setSizeFilter] = useState<'All' | MirageSize>('All');
  const [releaseFilter, setReleaseFilter] = useState<'All' | MirageRelease>('All');
  const [supportFilter, setSupportFilter] = useState<'All' | SupportAbilityName>('All');
  const [suiGenerisOnly, setSuiGenerisOnly] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // Handle incoming jumps to mir-* entries or caretaker-planner
  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'mirages') return;
    const anchor = pendingNav.anchorId;

    if (anchor === 'caretaker-planner') {
      setActiveTab('planner');
      return scheduleAnchorFocus('caretaker-planner', onConsumeNav);
    }

    if (anchor && anchor.startsWith('mir-')) {
      setActiveTab('directory');
      setQuery('');
      setSizeFilter('All');
      setReleaseFilter('All');
      setSupportFilter('All');
      setSuiGenerisOnly(false);

      const targetIdx = MIRAGE_MANUAL.findIndex((m) => m.id === anchor);
      if (targetIdx >= 0) {
        const needed = Math.ceil((targetIdx + 1) / PAGE_SIZE) * PAGE_SIZE;
        setVisibleCount((prev) => Math.max(prev, needed));
      }
      return scheduleAnchorFocus(anchor, onConsumeNav);
    }

    onConsumeNav();
  }, [pendingNav, onConsumeNav]);

  const resetFilters = () => {
    setQuery('');
    setSizeFilter('All');
    setReleaseFilter('All');
    setSupportFilter('All');
    setSuiGenerisOnly(false);
    setVisibleCount(PAGE_SIZE);
  };

  const indexedMirages = useMemo(
    () =>
      MIRAGE_MANUAL.map((mir) => {
        const displayName =
          spoilerSafe && mir.spoilerSafeName ? mir.spoilerSafeName : mir.name;
        return {
          mir,
          foldedHaystack: foldText(
            cleanSpoilerText(
              `${displayName} #${mir.manualNumber} ${mir.family} ${mir.boardLine} ${mir.location} ${mir.prismtunity} ${mir.mementoRequired ?? ''} ${mir.weaknesses ?? ''} ${mir.supportAbilities?.join(' ') ?? ''} ${mir.notes}`,
              spoilerSafe,
            ),
          ),
        };
      }),
    [spoilerSafe],
  );

  const filteredMirages = useMemo(() => {
    if (activeTab !== 'directory') return [];
    const foldedQuery = foldText(query.trim());
    const tokens = foldedQuery ? foldedQuery.split(/\s+/) : [];

    return indexedMirages
      .filter(({ mir, foldedHaystack }) => {
        if (sizeFilter !== 'All' && mir.size !== sizeFilter) return false;
        if (releaseFilter !== 'All' && mir.release !== releaseFilter) return false;
        if (suiGenerisOnly && !mir.isSuiGeneris) return false;
        if (supportFilter !== 'All' && !mir.supportAbilities?.includes(supportFilter)) {
          return false;
        }
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ mir }) => mir);
  }, [activeTab, indexedMirages, query, sizeFilter, releaseFilter, suiGenerisOnly, supportFilter]);

  const displayedMirages = useMemo(
    () => filteredMirages.slice(0, visibleCount),
    [filteredMirages, visibleCount],
  );

  const hasActiveFilter =
    query.trim().length > 0 ||
    sizeFilter !== 'All' ||
    releaseFilter !== 'All' ||
    supportFilter !== 'All' ||
    suiGenerisOnly;

  return (
    <div className="space-y-6">
      {/* Header + Tabs */}
      <section className="woff-folio woff-gilt-rule p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
              Mirage Manual &amp; Prismarium Mastery
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              All 247 Mirages (210 Base + 19 Pre-Maxima DLC + 18 Maxima) with exact Prismtunities,
              field support abilities, and the 100-Board Legendary Caretaker planner.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5 text-xs font-bold">
            <span className="woff-badge-royal rounded-md px-2.5 py-1">210 Base</span>
            <span className="woff-badge-prism rounded-md px-2.5 py-1">19 DLC</span>
            <span className="woff-badge-emerald rounded-md px-2.5 py-1">18 Maxima</span>
          </div>
        </div>

        {/* Collapsible Lineage Diagram */}
        <details className="woff-details group mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 font-storybook text-sm font-bold text-[var(--text-primary)] sm:text-base">
            <span className="inline-flex items-center gap-2">
              <Sparkles
                className="h-4 w-4 text-[var(--accent-prism-strong)]"
                aria-hidden="true"
              />
              <span>Starter Trio Prismarium Lineages &amp; EX Dungeon Z Mastery Diagram</span>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-3">
            <PrismariumLineageSvg />
          </div>
        </details>

        {/* WAI-ARIA Tabs */}
        <div
          role="tablist"
          aria-label="Mirage Manual sections"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, MIRAGE_TABS, activeTab, setActiveTab, 'mirages')
          }
          className="mt-4 flex flex-wrap gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5"
        >
          <button
            id="mirages-tab-directory"
            type="button"
            role="tab"
            aria-selected={activeTab === 'directory'}
            aria-controls="mirages-panel-directory"
            tabIndex={activeTab === 'directory' ? 0 : -1}
            onClick={() => setActiveTab('directory')}
            className={`woff-touch flex-1 rounded-md px-4 py-2 text-xs font-bold sm:text-sm ${
              activeTab === 'directory'
                ? 'woff-btn-active'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
            }`}
          >
            Mirage Manual (247)
          </button>
          <button
            id="mirages-tab-planner"
            type="button"
            role="tab"
            aria-selected={activeTab === 'planner'}
            aria-controls="mirages-panel-planner"
            tabIndex={activeTab === 'planner' ? 0 : -1}
            onClick={() => setActiveTab('planner')}
            className={`woff-touch flex-1 rounded-md px-4 py-2 text-xs font-bold sm:text-sm ${
              activeTab === 'planner'
                ? 'woff-btn-active'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
            }`}
          >
            100-Board Mastery Planner
          </button>
        </div>
      </section>

      {activeTab === 'directory' ? (
        <section
          id="mirages-panel-directory"
          role="tabpanel"
          aria-labelledby="mirages-tab-directory"
          className="space-y-4"
        >
          {/* Search & Filter Panel */}
          <div className="woff-folio space-y-3 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  maxLength={100}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  placeholder="Search Mirage name, #number, Prismtunity, Memento, location, weakness…"
                  aria-label="Filter Mirage Manual entries"
                  className="woff-control w-full py-2.5 pl-9 pr-3 text-sm"
                />
              </div>
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset Filters</span>
                </button>
              )}
            </div>

            <div className="grid gap-3 md:grid-cols-4">
              {/* Size Filter */}
              <div>
                <p className="mb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Size
                </p>
                <div className="flex flex-wrap gap-1" role="group" aria-label="Filter by size">
                  {SIZES.map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      aria-pressed={sizeFilter === sz}
                      onClick={() => {
                        setSizeFilter(sz);
                        setVisibleCount(PAGE_SIZE);
                      }}
                      className={`woff-touch rounded-md border px-2.5 py-1 text-xs font-bold ${
                        sizeFilter === sz ? 'woff-btn-active' : 'woff-btn-ghost'
                      }`}
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Release Filter */}
              <div>
                <label
                  htmlFor="mirage-release-select"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Release Edition
                </label>
                <select
                  id="mirage-release-select"
                  value={releaseFilter}
                  onChange={(e) => {
                    setReleaseFilter(e.target.value as 'All' | MirageRelease);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="woff-control woff-touch w-full px-3 py-2 text-xs font-semibold"
                >
                  {RELEASES.map((rel) => (
                    <option key={rel} value={rel}>
                      {rel === 'All' ? 'All Editions (247)' : rel}
                    </option>
                  ))}
                </select>
              </div>

              {/* Support Ability Filter */}
              <div>
                <label
                  htmlFor="mirage-support-select"
                  className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]"
                >
                  Field Support Ability
                </label>
                <select
                  id="mirage-support-select"
                  value={supportFilter}
                  onChange={(e) => {
                    setSupportFilter(e.target.value as 'All' | SupportAbilityName);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className="woff-control woff-touch w-full px-3 py-2 text-xs font-semibold"
                >
                  {SUPPORT_OPTIONS.map((ab) => (
                    <option key={ab} value={ab}>
                      {ab === 'All' ? 'Any Support Ability' : ab}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sui Generis Toggle */}
              <div className="flex flex-col justify-end">
                <button
                  type="button"
                  aria-pressed={suiGenerisOnly}
                  onClick={() => {
                    setSuiGenerisOnly((prev) => !prev);
                    setVisibleCount(PAGE_SIZE);
                  }}
                  className={`woff-touch inline-flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold ${
                    suiGenerisOnly ? 'woff-btn-active' : 'woff-btn-ghost'
                  }`}
                >
                  <Star className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>★ Sui Generis Only</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-muted)]">
              <span>
                Showing <strong className="text-[var(--text-primary)]">{displayedMirages.length}</strong>{' '}
                of <strong className="text-[var(--text-primary)]">{filteredMirages.length}</strong>{' '}
                matching Mirages (out of {MIRAGE_MANUAL.length})
              </span>
              {query.length > 0 && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="woff-btn-ghost woff-touch inline-flex items-center gap-1 px-2.5 py-1.5 font-semibold text-[var(--accent-royal-strong)]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Clear search</span>
                </button>
              )}
            </div>
          </div>

          {/* Mirage Cards */}
          {displayedMirages.length === 0 ? (
            <div className="woff-folio p-8 text-center text-sm text-[var(--text-secondary)]">
              No Mirages match your active filters.
            </div>
          ) : (
            <div className="grid gap-3.5 md:grid-cols-2">
              {displayedMirages.map((mir) => (
                <article key={mir.id} id={mir.id} className="woff-folio p-4">
                  <h3 className="mb-2 font-storybook text-lg font-bold text-[var(--text-primary)]">
                    <SpoilerRevealTitle
                      safeText={mir.spoilerSafeName ?? mir.name}
                      realText={mir.name}
                      itemLabel={`Mirage #${mir.manualNumber}`}
                    />
                  </h3>
                  <MirageDossierBody mirage={mir} />
                </article>
              ))}
            </div>
          )}

          {/* 40-Item Pagination */}
          {displayedMirages.length < filteredMirages.length && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                className="woff-btn-primary woff-touch px-5 py-2.5 text-sm"
              >
                Load {Math.min(PAGE_SIZE, filteredMirages.length - displayedMirages.length)} More
                Mirages
              </button>
              <button
                type="button"
                onClick={() => setVisibleCount(filteredMirages.length)}
                className="woff-btn-ghost woff-touch px-4 py-2.5 text-sm font-semibold"
              >
                Show All ({filteredMirages.length})
              </button>
            </div>
          )}
        </section>
      ) : (
        <section
          id="mirages-panel-planner"
          role="tabpanel"
          aria-labelledby="mirages-tab-planner"
          className="space-y-5"
        >
          <article id="caretaker-planner" className="woff-folio woff-gilt-rule space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="font-storybook text-xl font-bold text-[var(--text-primary)]">
                  Legendary Caretaker — {LEGENDARY_CARETAKER_TIPS.targetCount}-Board Mastery Planner
                </h3>
                <p className="text-xs text-[var(--text-secondary)]">
                  Fastest path to mastering 100 Mirage Boards with zero wasted grind
                </p>
              </div>
              <span className="woff-badge-prism rounded-full px-3 py-1 text-xs font-bold">
                Target: 100 Mastered Boards
              </span>
            </div>

            <div className="grid gap-3.5 md:grid-cols-2">
              <div className="woff-callout-emerald p-4">
                <h4 className="font-storybook text-sm font-bold text-[var(--accent-emerald-strong)]">
                  Silver Star Rule (Counts +1!)
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  <SpoilerText text={LEGENDARY_CARETAKER_TIPS.silverStarRule} />
                </p>
              </div>

              <div className="woff-callout-royal p-4">
                <h4 className="font-storybook text-sm font-bold text-[var(--accent-royal-strong)]">
                  Gold Star Sync (Optional)
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-primary)] sm:text-sm">
                  <SpoilerText text={LEGENDARY_CARETAKER_TIPS.goldStarRule} />
                </p>
              </div>
            </div>

            <div className="woff-inset space-y-1.5 p-4">
              <h4 className="font-storybook text-sm font-bold text-[var(--accent-prism-strong)]">
                Best Postgame XP Spot — EX Dungeon Z Area 6
              </h4>
              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                <SpoilerText text={LEGENDARY_CARETAKER_TIPS.bestGrindSpot} />
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-storybook text-sm font-bold text-[var(--text-primary)]">
                Fastest Boards to Prioritize First
              </h4>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {LEGENDARY_CARETAKER_TIPS.fastBoardPriorities.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-prism)]"
                    />
                    <span>
                      <SpoilerText text={tip} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="woff-callout-rose flex items-start gap-2.5 p-3.5 text-xs text-[var(--text-primary)] sm:text-sm">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
                aria-hidden="true"
              />
              <p className="font-semibold">
                <SpoilerText text={LEGENDARY_CARETAKER_TIPS.inventoryWarning} />
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setSuiGenerisOnly(true);
                  setActiveTab('directory');
                }}
                className="woff-btn-primary woff-touch px-4 py-2 text-xs"
              >
                Browse Standalone ★ Sui Generis Boards
              </button>
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setReleaseFilter('Maxima');
                  setActiveTab('directory');
                }}
                className="woff-btn-ghost woff-touch px-4 py-2 text-xs font-bold"
              >
                Browse Maxima Boards (18)
              </button>
              <button
                type="button"
                onClick={() => {
                  resetFilters();
                  setReleaseFilter('Pre-Maxima DLC');
                  setActiveTab('directory');
                }}
                className="woff-btn-ghost woff-touch px-4 py-2 text-xs font-bold"
              >
                Browse Pre-Maxima DLC Boards (19)
              </button>
            </div>
          </article>
        </section>
      )}

      <ScratchpadBox
        noteKey="mirages-notes"
        label="Mirage Manual & 100-Board Notes"
        placeholder="Track mastered Silver Star board counts, remaining Prismtunities, or needed Mementos…"
      />
    </div>
  );
}

export default MirageManualView;
