import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Eye,
  EyeOff,
  PackageOpen,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { SerafieScrollIcon, TreasureChestIcon } from '../ui/GameIcons';
import { getProgressSummary } from '../../data/progressIds';
import { CHEST_AREAS, PUZZLE_SWITCHES } from '../../data/questsAndExploration';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';
import type { ActiveView, PuzzleSwitchEntry } from '../../types/guide';
import { FieldActionsAndSwitchesSvg } from '../svg/FieldActionsAndSwitchesSvg';
import { StarlightPrismProgress } from '../svg/StarlightPrismProgress';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import { WoffCheckbox } from '../ui/WoffCheckbox';
import { ChestAreaDossierBody } from './entryBodies';

interface ChestsAndPuzzlesViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
  onNavigateToTarget: (view: ActiveView, anchorId?: string) => void;
}

type ChestsTab = 'chests' | 'switches';
const CHESTS_TABS: readonly ChestsTab[] = ['chests', 'switches'];
const ELEMENTS: readonly ('All' | PuzzleSwitchEntry['element'])[] = [
  'All',
  'Fire',
  'Ice',
  'Thunder',
  'Water',
  'Wind',
  'Earth',
];

function fold(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .toLowerCase();
}

export function ChestsAndPuzzlesView({
  pendingNav,
  onConsumeNav,
  onNavigateToTarget,
}: ChestsAndPuzzlesViewProps) {
  const { state, playstyle, isChecked, toggleChecked, setHideCompleted } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;

  const [activeTab, setActiveTab] = useState<ChestsTab>('chests');
  const [query, setQuery] = useState('');
  const [jiantOnly, setJiantOnly] = useState(false);
  const [mimicsOnly, setMimicsOnly] = useState(false);
  const [puzzlesOnly, setPuzzlesOnly] = useState(false);
  const [volumeFilter, setVolumeFilter] = useState<'All' | number>('All');

  const [switchScope, setSwitchScope] = useState<'All' | 'Base' | 'Maxima Airship Seal'>('All');
  const [elementFilter, setElementFilter] = useState<'All' | PuzzleSwitchEntry['element']>('All');
  const [minWeightFilter, setMinWeightFilter] = useState<'All' | '10+' | '14+'>('All');

  const summary = useMemo(
    () => getProgressSummary(state.checked, state.preferences.platform, playstyle),
    [state.checked, state.preferences.platform, playstyle],
  );

  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'chests') return;
    const anchor = pendingNav.anchorId;

    if (anchor) {
      if (anchor === 'chests-tab-switches' || anchor.startsWith('sw-')) {
        setActiveTab('switches');
        setSwitchScope('All');
        setElementFilter('All');
        setMinWeightFilter('All');
      } else if (anchor.startsWith('chest-')) {
        setActiveTab('chests');
        setJiantOnly(false);
        setMimicsOnly(false);
        setPuzzlesOnly(false);
        setVolumeFilter('All');
      }
      setQuery('');
      if (hideCompleted) setHideCompleted(false);
      return scheduleAnchorFocus(anchor, onConsumeNav);
    }

    onConsumeNav();
  }, [pendingNav, hideCompleted, setHideCompleted, onConsumeNav]);

  const tokens = useMemo(() => {
    const f = fold(query.trim());
    return f ? f.split(/\s+/) : [];
  }, [query]);

  const indexedChestAreas = useMemo(
    () =>
      CHEST_AREAS.map((area) => {
        const puzzleText =
          area.puzzleSolution
            ?.map((sec) => `${sec.heading} ${sec.warning ?? ''} ${sec.steps.join(' ')}`)
            .join(' ') ?? '';
        return {
          area,
          foldedHaystack: fold(
            cleanSpoilerText(
              `${area.area} ${area.chapterRange} ${area.subAreaBreakdown} ${area.chestItems.join(' ')} ${puzzleText} ${area.notoriousChests ?? ''} ${area.revisitNote} ${area.supportRequired?.join(' ') ?? ''}`,
              spoilerSafe,
            ),
          ),
        };
      }),
    [spoilerSafe],
  );

  const indexedSwitches = useMemo(
    () =>
      PUZZLE_SWITCHES.map((sw) => ({
        sw,
        foldedHaystack: fold(
          cleanSpoilerText(
            `${sw.location} ${sw.scope} ${sw.element} ${sw.unlocks} ${sw.recommendedMirages ?? ''} ${sw.routeNote ?? ''} weight ${sw.minWeight} ${sw.minResistance}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const filteredChestAreas = useMemo(() => {
    if (activeTab !== 'chests') return [];
    return indexedChestAreas
      .filter(({ area, foldedHaystack }) => {
        if (hideCompleted && isChecked(area.id)) return false;
        if (jiantOnly && !area.jiantRequired) return false;
        if (mimicsOnly && area.mimicCount === 0) return false;
        if (puzzlesOnly && !(area.puzzleSolution && area.puzzleSolution.length > 0)) return false;
        if (volumeFilter !== 'All' && area.volume !== volumeFilter) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ area }) => area);
  }, [
    activeTab,
    indexedChestAreas,
    hideCompleted,
    isChecked,
    jiantOnly,
    mimicsOnly,
    puzzlesOnly,
    volumeFilter,
    tokens,
  ]);

  const filteredSwitches = useMemo(() => {
    if (activeTab !== 'switches') return [];
    return indexedSwitches
      .filter(({ sw, foldedHaystack }) => {
        if (hideCompleted && isChecked(sw.id)) return false;
        if (switchScope !== 'All' && sw.scope !== switchScope) return false;
        if (elementFilter !== 'All' && sw.element !== elementFilter) return false;
        if (minWeightFilter === '10+' && sw.minWeight < 10) return false;
        if (minWeightFilter === '14+' && sw.minWeight < 14) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ sw }) => sw);
  }, [
    activeTab,
    indexedSwitches,
    hideCompleted,
    isChecked,
    switchScope,
    elementFilter,
    minWeightFilter,
    tokens,
  ]);

  return (
    <div className="space-y-6">
      {/* Header + Live 253 Chest Meter + Collapsible Field Actions SVG */}
      <section className="woff-storybook-plaque p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <span className="woff-chapter-ribbon">
              <TreasureChestIcon className="h-4 w-4 shrink-0" />
              <span>Treasure Tracker &amp; Elemental Seals</span>
            </span>
            <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
              Treasure Chests &amp; Puzzle Switches
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              All 253 trophy-counting chests across 38 areas (with inline step-by-step puzzle
              routes for all 12 puzzle dungeons, Mimics &amp; Jiant town ledges) plus all 20 Weight
              &amp; Elemental Resistance switches.
            </p>
          </div>
          <div className="woff-inset shrink-0 px-4 py-2.5 text-right">
            <p className="font-mono text-xl font-medium tabular-nums text-[var(--accent-prism-strong)]">
              {summary.chestsOpened}/{summary.chestsTotal} Chests
            </p>
            <p className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
              {summary.chestAreasDone}/{summary.chestAreasTotal} Areas ({summary.chestsPercent}%)
            </p>
          </div>
        </div>

        <StarlightPrismProgress
          value={summary.chestsOpened}
          max={summary.chestsTotal}
          ariaLabel="Treasure chests opened out of 253"
          tone="gold"
          className="mt-3.5"
        />

        <details className="woff-details group mt-4 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
          <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 font-storybook text-sm font-bold text-[var(--text-primary)] sm:text-base">
            <span className="inline-flex items-center gap-2">
              <Sparkles
                className="h-4 w-4 text-[var(--accent-emerald-strong)]"
                aria-hidden="true"
              />
              <span>7 Field Support Abilities &amp; All 6 Maxima Airship Elemental Seals</span>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-3">
            <FieldActionsAndSwitchesSvg />
          </div>
        </details>

        <div
          role="tablist"
          aria-label="Chests and puzzle switches tabs"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, CHESTS_TABS, activeTab, setActiveTab, 'chests')
          }
          className="mt-4 grid grid-cols-2 gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5"
        >
          <button
            id="chests-tab-chests"
            type="button"
            role="tab"
            aria-selected={activeTab === 'chests'}
            aria-controls="chests-panel-chests"
            tabIndex={activeTab === 'chests' ? 0 : -1}
            onClick={() => setActiveTab('chests')}
            className={`woff-touch rounded-md px-3 py-2 text-xs font-bold sm:text-sm ${
              activeTab === 'chests'
                ? 'woff-btn-active'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
            }`}
          >
            Treasure Chests ({summary.chestsOpened}/253)
          </button>
          <button
            id="chests-tab-switches"
            type="button"
            role="tab"
            aria-selected={activeTab === 'switches'}
            aria-controls="chests-panel-switches"
            tabIndex={activeTab === 'switches' ? 0 : -1}
            onClick={() => setActiveTab('switches')}
            className={`woff-touch rounded-md px-3 py-2 text-xs font-bold sm:text-sm ${
              activeTab === 'switches'
                ? 'woff-btn-active'
                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
            }`}
          >
            Puzzle Switches &amp; Seals ({summary.switchesDone}/{summary.switchesTotal})
          </button>
        </div>

        {/* Search input */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <div className="relative min-w-[220px] flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              maxLength={100}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                activeTab === 'chests'
                  ? 'Search area, Pyrefly, Slip 3, Clearcryst, Dazzledisk, Carbuncle, Jiant, Mimic…'
                  : 'Search dungeon, Fire, Earth, Weight 14, Airship Seal, recommended Mirage…'
              }
              aria-label="Filter chests and switches"
              className="woff-control w-full py-2.5 pl-9 pr-3 text-sm"
            />
          </div>
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="woff-btn-ghost woff-touch inline-flex items-center gap-1 px-3 py-2 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigateToTarget('quests', 'murk-01')}
            className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[var(--accent-royal-strong)]"
          >
            <SerafieScrollIcon className="h-4 w-4 shrink-0" />
            <span>Murkrifts &amp; Secret Areas</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </section>

      {activeTab === 'chests' ? (
        <section
          id="chests-panel-chests"
          role="tabpanel"
          aria-labelledby="chests-tab-chests"
          className="space-y-4"
        >
          <div className="woff-folio flex flex-wrap items-center gap-2 p-3.5">
            <button
              type="button"
              aria-pressed={jiantOnly}
              onClick={() => setJiantOnly((prev) => !prev)}
              className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                jiantOnly ? 'woff-btn-active' : 'woff-btn-ghost'
              }`}
            >
              Jiant-Only Town Chests (9 / 8 Towns)
            </button>
            <button
              type="button"
              aria-pressed={puzzlesOnly}
              onClick={() => setPuzzlesOnly((prev) => !prev)}
              className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                puzzlesOnly ? 'woff-btn-active' : 'woff-btn-ghost'
              }`}
            >
              Puzzle Dungeons (12)
            </button>
            <button
              type="button"
              aria-pressed={mimicsOnly}
              onClick={() => setMimicsOnly((prev) => !prev)}
              className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                mimicsOnly ? 'woff-btn-active' : 'woff-btn-ghost'
              }`}
            >
              Areas with Mimics
            </button>
            <button
              type="button"
              aria-pressed={hideCompleted}
              onClick={() => setHideCompleted(!hideCompleted)}
              className={`woff-touch inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold ${
                hideCompleted ? 'woff-btn-active' : 'woff-btn-ghost'
              }`}
            >
              {hideCompleted ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{hideCompleted ? 'Hiding Cleared Areas' : 'Hide Cleared Areas'}</span>
            </button>

            <select
              aria-label="Filter chest areas by Volume"
              value={volumeFilter}
              onChange={(e) =>
                setVolumeFilter(e.target.value === 'All' ? 'All' : Number(e.target.value))
              }
              className="woff-control woff-touch px-3 py-1.5 text-xs font-semibold"
            >
              <option value="All">All Volumes (38 Areas)</option>
              <option value="1">Volume I</option>
              <option value="2">Volume II</option>
              <option value="3">Volume III</option>
              <option value="4">Volume IV</option>
              <option value="5">Volume V (EX Dungeons)</option>
            </select>
          </div>

          {filteredChestAreas.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No treasure chest areas match your filter.
            </div>
          ) : (
            <div className="grid gap-3.5 md:grid-cols-2">
              {filteredChestAreas.map((area) => {
                const done = isChecked(area.id);
                return (
                  <article
                    key={area.id}
                    id={area.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(area.id)}
                        ariaLabel={cleanSpoilerText(
                          `Mark all ${area.chestCount} chests cleared in ${area.area}`,
                          spoilerSafe,
                        )}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <PackageOpen
                            className="h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                            aria-hidden="true"
                          />
                          <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                            #{area.number} · {area.area}
                          </h3>
                        </div>
                        <ChestAreaDossierBody area={area} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      ) : (
        <section
          id="chests-panel-switches"
          role="tabpanel"
          aria-labelledby="chests-tab-switches"
          className="space-y-4"
        >
          <div className="woff-folio space-y-2.5 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {(['All', 'Base', 'Maxima Airship Seal'] as const).map((sc) => (
                  <button
                    key={sc}
                    type="button"
                    aria-pressed={switchScope === sc}
                    onClick={() => setSwitchScope(sc)}
                    className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                      switchScope === sc ? 'woff-btn-active' : 'woff-btn-ghost'
                    }`}
                  >
                    {sc === 'All' ? 'All Switches (20)' : sc}
                  </button>
                ))}

                <select
                  aria-label="Filter puzzle switches by Element"
                  value={elementFilter}
                  onChange={(e) =>
                    setElementFilter(e.target.value as 'All' | PuzzleSwitchEntry['element'])
                  }
                  className="woff-control woff-touch px-3 py-1.5 text-xs font-semibold"
                >
                  {ELEMENTS.map((el) => (
                    <option key={el} value={el}>
                      {el === 'All' ? 'Any Element' : `${el} Resistance`}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter puzzle switches by minimum Weight"
                  value={minWeightFilter}
                  onChange={(e) => setMinWeightFilter(e.target.value as 'All' | '10+' | '14+')}
                  className="woff-control woff-touch px-3 py-1.5 text-xs font-semibold"
                >
                  <option value="All">Any Weight</option>
                  <option value="10+">Weight 10+</option>
                  <option value="14+">Heavy Weight 14+</option>
                </select>

                <button
                  type="button"
                  aria-pressed={hideCompleted}
                  onClick={() => setHideCompleted(!hideCompleted)}
                  className={`woff-touch inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-bold ${
                    hideCompleted ? 'woff-btn-active' : 'woff-btn-ghost'
                  }`}
                >
                  {hideCompleted ? (
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{hideCompleted ? 'Hiding Solved' : 'Hide Solved'}</span>
                </button>
              </div>

              <span className="woff-badge-emerald rounded-full px-3 py-1 font-mono text-xs font-medium tabular-nums">
                Solved {summary.switchesDone}/{summary.switchesTotal} · Seals {summary.sealsDone}/
                {summary.sealsTotal}
              </span>
            </div>
            <StarlightPrismProgress
              value={summary.switchesDone}
              max={summary.switchesTotal}
              ariaLabel="Puzzle switches and Airship seals solved"
              tone="mint"
            />
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredSwitches.length === 0 ? (
              <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)] md:col-span-2">
                No puzzle switches match your filter.
              </div>
            ) : (
              filteredSwitches.map((sw) => {
                const done = isChecked(sw.id);
                return (
                  <article
                    key={sw.id}
                    id={sw.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(sw.id)}
                        ariaLabel={cleanSpoilerText(
                          `Mark ${sw.scope} #${sw.number} solved: ${sw.location}`,
                          spoilerSafe,
                        )}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-bold ${
                              sw.scope === 'Maxima Airship Seal'
                                ? 'woff-badge-royal'
                                : 'woff-badge-prism'
                            }`}
                          >
                            {sw.scope}
                          </span>
                          <span className="woff-badge-rose rounded-md px-2 py-0.5 text-[11px] font-bold">
                            Weight {sw.minWeight}+
                          </span>
                          <span className="woff-badge-emerald rounded-md px-2 py-0.5 text-[11px] font-bold">
                            {sw.element} {sw.minResistance}+
                          </span>
                        </div>
                        <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                          #{sw.number} · <SpoilerText text={sw.location} />
                        </h3>
                        <p className="text-xs text-[var(--text-secondary)]">
                          <strong className="text-[var(--text-primary)]">Unlocks: </strong>
                          <SpoilerText text={sw.unlocks} />
                        </p>
                        {sw.recommendedMirages && (
                          <p className="text-xs text-[var(--accent-royal-strong)]">
                            <strong className="text-[var(--text-primary)]">
                              Suggested Stack:{' '}
                            </strong>
                            <SpoilerText text={sw.recommendedMirages} />
                          </p>
                        )}
                        {sw.routeNote && (
                          <p className="text-xs text-[var(--text-secondary)]">
                            <strong className="text-[var(--text-primary)]">
                              Exact Location:{' '}
                            </strong>
                            <SpoilerText text={sw.routeNote} />
                          </p>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      )}

      <ScratchpadBox
        noteKey="chests-notes"
        label="Treasure Chests & Puzzle Switches Notes"
        placeholder="Track Treasure Tracker hits, Mimic rooms cleared, or your heavy Airship Seal Mirage stack…"
      />
    </div>
  );
}

export default ChestsAndPuzzlesView;
