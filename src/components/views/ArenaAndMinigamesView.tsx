import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  Eye,
  EyeOff,
  Gamepad2,
  Search,
  Sparkles,
  Swords,
  X,
} from 'lucide-react';
import {
  CHAMPIONS,
  COLISEUM_BOUTS,
  DLC_MEDAL_NOTES,
  MINIGAMES,
} from '../../data/arenaAndAchievements';
import { ALL_CHAMPION_IDS, ALL_COLISEUM_IDS } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';
import type { ColiseumBoutEntry } from '../../types/guide';
import { StarlightPrismProgress } from '../svg/StarlightPrismProgress';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerText } from '../ui/SpoilerText';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import { WoffCheckbox } from '../ui/WoffCheckbox';
import { ChampionDossierBody } from './entryBodies';

interface ArenaAndMinigamesViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

type ArenaTab = 'champions' | 'coliseum' | 'minigames';
const ARENA_TABS: readonly ArenaTab[] = ['champions', 'coliseum', 'minigames'];
const COLISEUM_PAGE_SIZE = 40;

function fold(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .toLowerCase();
}

export function ArenaAndMinigamesView({
  pendingNav,
  onConsumeNav,
}: ArenaAndMinigamesViewProps) {
  const { state, isChecked, toggleChecked, setHideCompleted } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;

  const [activeTab, setActiveTab] = useState<ArenaTab>('champions');
  const [query, setQuery] = useState('');
  const [champFilter, setChampFilter] = useState<'All' | 'Base' | 'Maxima'>('All');
  const [twinFilter, setTwinFilter] = useState<'All' | 'Lann' | 'Reynn'>('All');
  const [colReleaseFilter, setColReleaseFilter] = useState<
    'All' | ColiseumBoutEntry['release']
  >('All');
  const [colVisibleCount, setColVisibleCount] = useState(COLISEUM_PAGE_SIZE);

  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'arena') return;
    const anchor = pendingNav.anchorId;

    if (anchor) {
      if (anchor.startsWith('champ-') || anchor.startsWith('dlc-medal-')) {
        setActiveTab('champions');
        setChampFilter('All');
        setTwinFilter('All');
      } else if (anchor === 'arena-tab-coliseum') {
        setActiveTab('coliseum');
        setColReleaseFilter('All');
      } else if (anchor.startsWith('col-')) {
        setActiveTab('coliseum');
        setColReleaseFilter('All');
        const idx = COLISEUM_BOUTS.findIndex((b) => b.id === anchor);
        if (idx >= 0) {
          const needed = Math.ceil((idx + 1) / COLISEUM_PAGE_SIZE) * COLISEUM_PAGE_SIZE;
          setColVisibleCount((prev) => Math.max(prev, needed));
        }
      } else if (anchor.startsWith('mg-')) {
        setActiveTab('minigames');
      }
      setQuery('');
      if (hideCompleted) setHideCompleted(false);
      return scheduleAnchorFocus(anchor, onConsumeNav);
    }

    onConsumeNav();
  }, [pendingNav, hideCompleted, setHideCompleted, onConsumeNav]);

  const championsDone = useMemo(
    () => ALL_CHAMPION_IDS.filter((id) => isChecked(id)).length,
    [isChecked],
  );

  const coliseumDone = useMemo(
    () => ALL_COLISEUM_IDS.filter((id) => isChecked(id)).length,
    [isChecked],
  );

  const tokens = useMemo(() => {
    const f = fold(query.trim());
    return f ? f.split(/\s+/) : [];
  }, [query]);

  const indexedChampions = useMemo(
    () =>
      CHAMPIONS.map((c) => ({
        champ: c,
        foldedHaystack: fold(
          cleanSpoilerText(
            `${c.name} ${c.gameOrigin} ${c.release} ${c.jewelTwin} ${c.medalAbility ?? ''} ${c.medalUnlock ?? ''} ${c.jewelActiveAbility ?? ''} ${c.jewelPassiveAbility ?? ''} ${c.jewelUnlock ?? ''} ${c.notes ?? ''}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const indexedColiseum = useMemo(
    () =>
      COLISEUM_BOUTS.map((b) => ({
        bout: b,
        foldedHaystack: fold(
          cleanSpoilerText(
            `#${b.number} ${b.boutName} ${b.release} ${b.opponents} ${b.unlockCondition} ${b.prismtunity ?? ''} ${b.rewards} ${b.tactics ?? ''}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const indexedMinigames = useMemo(
    () =>
      MINIGAMES.map((mg) => ({
        mg,
        foldedHaystack: fold(
          cleanSpoilerText(
            `${mg.name} ${mg.championTheme} ${mg.unlockQuest} ${mg.replayLocation} ${mg.rules} ${mg.trophyRequirement} ${mg.mementoOrJewelRequirement ?? ''} ${mg.baseVsMaximaNote ?? ''} ${mg.strategyTips.join(' ')}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const filteredChampions = useMemo(() => {
    if (activeTab !== 'champions') return [];
    return indexedChampions
      .filter(({ champ, foldedHaystack }) => {
        if (hideCompleted && isChecked(champ.id)) return false;
        if (champFilter === 'Base' && !champ.hasBaseMedal) return false;
        if (champFilter === 'Maxima' && champ.hasBaseMedal) return false;
        if (twinFilter !== 'All' && champ.jewelTwin !== twinFilter) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ champ }) => champ);
  }, [activeTab, indexedChampions, hideCompleted, isChecked, champFilter, twinFilter, tokens]);

  const filteredColiseum = useMemo(() => {
    if (activeTab !== 'coliseum') return [];
    return indexedColiseum
      .filter(({ bout, foldedHaystack }) => {
        if (hideCompleted && isChecked(bout.id)) return false;
        if (colReleaseFilter !== 'All' && bout.release !== colReleaseFilter) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ bout }) => bout);
  }, [activeTab, indexedColiseum, hideCompleted, isChecked, colReleaseFilter, tokens]);

  const displayedColiseum = useMemo(
    () => filteredColiseum.slice(0, colVisibleCount),
    [filteredColiseum, colVisibleCount],
  );

  const filteredMinigames = useMemo(() => {
    if (activeTab !== 'minigames') return [];
    if (tokens.length === 0) return MINIGAMES;
    return indexedMinigames
      .filter(({ foldedHaystack }) => tokens.every((t) => foldedHaystack.includes(t)))
      .map(({ mg }) => mg);
  }, [activeTab, indexedMinigames, tokens]);

  return (
    <div className="space-y-6">
      {/* Header & Tabs */}
      <section className="woff-folio woff-gilt-rule p-5">
        <span className="woff-chapter-ribbon mb-1.5">Champion Summons &amp; Arena</span>
        <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
          Champions, Coliseum &amp; Minigames
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          All 20 Champions (14 Base Medals + 20 Maxima Avatar Change Jewels + 3 DLC Medal notes),
          110 Coliseum &amp; Time Attack bouts, and all 5 trophy minigames.
        </p>

        <div
          role="tablist"
          aria-label="Arena and Minigames tabs"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, ARENA_TABS, activeTab, setActiveTab, 'arena')
          }
          className="mt-4 grid grid-cols-1 gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5 sm:grid-cols-3"
        >
          {[
            { id: 'champions' as const, label: `Champions (${championsDone}/20)` },
            { id: 'coliseum' as const, label: `Coliseum & Time Attacks (${coliseumDone}/110)` },
            { id: 'minigames' as const, label: `Minigames (5)` },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`arena-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`arena-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`woff-touch rounded-md px-3 py-2 text-xs font-bold sm:text-sm ${
                  selected
                    ? 'woff-btn-active'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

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
              onChange={(e) => {
                setQuery(e.target.value);
                setColVisibleCount(COLISEUM_PAGE_SIZE);
              }}
              placeholder={
                activeTab === 'champions'
                  ? 'Search Champion, game, Lann/Reynn Jewel, Old Journalist Notes, white cats…'
                  : activeTab === 'coliseum'
                    ? 'Search bout name, opponent, level cap, time goal, weakness…'
                    : 'Search Sandstalker, Noctis Fishing, Cactuar, Nebula Storm, Einhänder…'
              }
              aria-label="Filter Champions, Coliseum, and Minigames"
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
        </div>
      </section>

      {/* CHAMPIONS TAB */}
      {activeTab === 'champions' && (
        <section
          id="arena-panel-champions"
          role="tabpanel"
          aria-labelledby="arena-tab-champions"
          className="space-y-4"
        >
          {/* Firion 5-Note & Y'shtola 5-Cat Callouts */}
          <div className="grid gap-3 md:grid-cols-2">
            <div className="woff-callout-prism p-4 text-xs text-[var(--text-primary)]">
              <h3 className="font-storybook text-sm font-bold text-[var(--accent-prism-strong)]">
                Firion’s Jewel — 5 Old Journalist Notes (Maxima)
              </h3>
              <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                Collect all 5 notes across <strong>Cornelia</strong> (top floor by Cactuar Express),{' '}
                <strong>Saronia Harbor</strong>, <strong>Agarthir</strong>,{' '}
                <strong>Nibelheim</strong>, and <strong>The Coliseum</strong> (wall right of the
                Administration Desk), then purchase from the Girl’s Tearoom for 2 Arma Gems.
              </p>
            </div>
            <div className="woff-callout-royal p-4 text-xs text-[var(--text-primary)]">
              <h3 className="font-storybook text-sm font-bold text-[var(--accent-royal-strong)]">
                Y’shtola’s Jewel — 5 White Cat Old Personal Postings (Maxima)
              </h3>
              <p className="mt-1 leading-relaxed text-[var(--text-secondary)]">
                Inspect all 5 white cats in <strong>Sherlotta’s Solace</strong>,{' '}
                <strong>Figaro Castle</strong>, <strong>Tometown of the Ancients</strong>,{' '}
                <strong>Port Besaid</strong>, and <strong>Balamb Garden</strong>, then purchase for
                2 Arma Gems.
              </p>
            </div>
          </div>

          <div className="woff-folio flex flex-wrap items-center gap-2 p-3.5">
            {(['All', 'Base', 'Maxima'] as const).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={champFilter === f}
                onClick={() => setChampFilter(f)}
                className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                  champFilter === f ? 'woff-btn-active' : 'woff-btn-ghost'
                }`}
              >
                {f === 'All'
                  ? 'All Champions (20)'
                  : f === 'Base'
                    ? 'Base Medals + Jewels (14)'
                    : 'Maxima-Only Jewels (6)'}
              </button>
            ))}

            {(['All', 'Lann', 'Reynn'] as const).map((tw) => (
              <button
                key={tw}
                type="button"
                aria-pressed={twinFilter === tw}
                onClick={() => setTwinFilter(tw)}
                className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                  twinFilter === tw ? 'woff-btn-active' : 'woff-btn-ghost'
                }`}
              >
                {tw === 'All' ? 'Either Twin' : `${tw} Jewel`}
              </button>
            ))}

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
              <span>{hideCompleted ? 'Hiding Obtained' : 'Hide Obtained'}</span>
            </button>
          </div>

          {filteredChampions.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No Champions match your current filter.
            </div>
          ) : (
            <div className="grid gap-3.5 md:grid-cols-2">
              {filteredChampions.map((champ) => {
                const done = isChecked(champ.id);
                return (
                  <article
                    key={champ.id}
                    id={champ.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(champ.id)}
                        ariaLabel={cleanSpoilerText(
                          `Mark Champion obtained: ${champ.name}`,
                          spoilerSafe,
                        )}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                          #{champ.number} · {champ.name}
                        </h3>
                        <ChampionDossierBody champion={champ} />
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* 3 Bonus DLC Champion Medal Notes */}
          <div className="woff-folio space-y-3 p-5">
            <div className="flex items-center gap-2">
              <Award
                className="h-4 w-4 text-[var(--accent-prism-strong)]"
                aria-hidden="true"
              />
              <h3 className="font-storybook text-lg font-bold text-[var(--text-primary)]">
                Bonus DLC Champion Medals (Not Required for Trophies)
              </h3>
            </div>
            <div className="grid gap-3 md:grid-cols-3">
              {DLC_MEDAL_NOTES.map((dlc) => (
                <article key={dlc.id} id={dlc.id} className="woff-inset space-y-1.5 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-storybook text-sm font-bold text-[var(--text-primary)]">
                      {dlc.name}
                    </h4>
                    <span className="woff-badge-muted rounded px-1.5 py-0.5 text-[10px] font-bold">
                      {dlc.gameOrigin}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-[var(--accent-royal-strong)]">
                    {dlc.ability}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">{dlc.availability}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* COLISEUM TAB */}
      {activeTab === 'coliseum' && (
        <section
          id="arena-panel-coliseum"
          role="tabpanel"
          aria-labelledby="arena-tab-coliseum"
          className="space-y-4"
        >
          <div className="woff-folio space-y-2.5 p-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Filter Coliseum bouts"
              >
                {(['All', 'Base', 'Pre-Maxima DLC', 'Maxima'] as const).map((rel) => (
                  <button
                    key={rel}
                    type="button"
                    aria-pressed={colReleaseFilter === rel}
                    onClick={() => {
                      setColReleaseFilter(rel);
                      setColVisibleCount(COLISEUM_PAGE_SIZE);
                    }}
                    className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                      colReleaseFilter === rel ? 'woff-btn-active' : 'woff-btn-ghost'
                    }`}
                  >
                    {rel === 'All' ? 'All Bouts (110)' : rel}
                  </button>
                ))}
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
                  <span>{hideCompleted ? 'Hiding Cleared' : 'Hide Cleared'}</span>
                </button>
              </div>
              <span className="woff-badge-royal rounded-full px-3 py-1 font-mono text-xs font-medium tabular-nums">
                Cleared {coliseumDone}/{COLISEUM_BOUTS.length}
              </span>
            </div>
            <div className="woff-stitch-t flex flex-wrap items-center justify-between gap-2 pt-2.5">
              <StarlightPrismProgress
                value={coliseumDone}
                max={COLISEUM_BOUTS.length}
                ariaLabel="Coliseum bouts cleared"
                tone="sky"
                size="sm"
                className="max-w-xs"
              />
              <span className="text-xs text-[var(--text-muted)]">
                Showing{' '}
                <strong className="text-[var(--text-primary)]">{displayedColiseum.length}</strong>{' '}
                of <strong className="text-[var(--text-primary)]">{filteredColiseum.length}</strong>{' '}
                bouts
              </span>
            </div>
          </div>

          {displayedColiseum.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No Coliseum bouts match your filter.
            </div>
          ) : (
            <div className="grid gap-3 md:grid-cols-2">
              {displayedColiseum.map((bout) => {
                const done = isChecked(bout.id);
                return (
                  <article
                    key={bout.id}
                    id={bout.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(bout.id)}
                        ariaLabel={cleanSpoilerText(
                          `Mark Coliseum bout #${bout.number} cleared: ${bout.boutName}`,
                          spoilerSafe,
                        )}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                            #{bout.number} · <SpoilerText text={bout.boutName} />
                          </h3>
                          <span className="woff-badge-prism rounded-md px-2 py-0.5 text-[11px] font-bold">
                            {bout.release}
                          </span>
                        </div>
                        <dl className="space-y-1 text-xs text-[var(--text-secondary)]">
                          <div>
                            <dt className="inline font-semibold text-[var(--text-primary)]">
                              Opponents:{' '}
                            </dt>
                            <dd className="inline">
                              <SpoilerText text={bout.opponents} />
                            </dd>
                          </div>
                          <div>
                            <dt className="inline font-semibold text-[var(--text-primary)]">
                              Unlock:{' '}
                            </dt>
                            <dd className="inline">
                              <SpoilerText text={bout.unlockCondition} />
                            </dd>
                          </div>
                          {bout.prismtunity && (
                            <div>
                              <dt className="inline font-semibold text-[var(--text-primary)]">
                                Prismtunity:{' '}
                              </dt>
                              <dd className="inline font-medium text-[var(--accent-royal-strong)]">
                                <SpoilerText text={bout.prismtunity} />
                              </dd>
                            </div>
                          )}
                          <div>
                            <dt className="inline font-semibold text-[var(--text-primary)]">
                              Rewards:{' '}
                            </dt>
                            <dd className="inline">
                              <SpoilerText text={bout.rewards} />
                            </dd>
                          </div>
                        </dl>
                        {bout.tactics && (
                          <div className="woff-inset flex items-start gap-2 p-2.5 text-xs text-[var(--text-primary)]">
                            <Swords
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-royal-strong)]"
                              aria-hidden="true"
                            />
                            <p>
                              <SpoilerText text={bout.tactics} />
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {displayedColiseum.length < filteredColiseum.length && (
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setColVisibleCount((prev) => prev + COLISEUM_PAGE_SIZE)}
                className="woff-btn-primary woff-touch px-5 py-2.5 text-sm"
              >
                Load{' '}
                {Math.min(
                  COLISEUM_PAGE_SIZE,
                  filteredColiseum.length - displayedColiseum.length,
                )}{' '}
                More Bouts
              </button>
              <button
                type="button"
                onClick={() => setColVisibleCount(filteredColiseum.length)}
                className="woff-btn-ghost woff-touch px-4 py-2.5 text-sm font-semibold"
              >
                Show All ({filteredColiseum.length})
              </button>
            </div>
          )}
        </section>
      )}

      {/* MINIGAMES TAB */}
      {activeTab === 'minigames' && (
        <section
          id="arena-panel-minigames"
          role="tabpanel"
          aria-labelledby="arena-tab-minigames"
          className="space-y-4"
        >
          {filteredMinigames.length === 0 ? (
            <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
              No minigames match your current filter.
            </div>
          ) : (
            filteredMinigames.map((mg) => (
              <article key={mg.id} id={mg.id} className="woff-folio woff-gilt-rule space-y-3 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Gamepad2
                    className="h-5 w-5 text-[var(--accent-royal-strong)]"
                    aria-hidden="true"
                  />
                  <h3 className="font-storybook text-xl font-bold text-[var(--text-primary)]">
                    {mg.name}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <span className="woff-badge-prism rounded-md px-2 py-0.5 text-xs font-bold">
                    {mg.release}
                  </span>
                  <span className="woff-badge-royal rounded-md px-2 py-0.5 text-xs font-semibold">
                    {mg.championTheme}
                  </span>
                </div>
              </div>

              <dl className="grid gap-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2 sm:text-sm">
                <div>
                  <dt className="font-bold text-[var(--text-primary)]">Unlock</dt>
                  <dd>
                    <SpoilerText text={mg.unlockQuest} />
                  </dd>
                </div>
                <div>
                  <dt className="font-bold text-[var(--text-primary)]">Best Replay Spot</dt>
                  <dd>
                    <SpoilerText text={mg.replayLocation} />
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-bold text-[var(--text-primary)]">Rules</dt>
                  <dd>
                    <SpoilerText text={mg.rules} />
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-bold text-[var(--text-primary)]">Trophy Goal</dt>
                  <dd className="font-semibold text-[var(--accent-royal-strong)]">
                    <SpoilerText text={mg.trophyRequirement} />
                  </dd>
                </div>
              </dl>

              {mg.mementoOrJewelRequirement && (
                <div className="woff-callout-prism flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)] sm:text-sm">
                  <Sparkles
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                    aria-hidden="true"
                  />
                  <p className="font-medium">
                    <SpoilerText text={mg.mementoOrJewelRequirement} />
                  </p>
                </div>
              )}

              {mg.baseVsMaximaNote && (
                <div className="woff-callout-rose flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)] sm:text-sm">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
                    aria-hidden="true"
                  />
                  <p className="font-semibold">
                    <SpoilerText text={mg.baseVsMaximaNote} />
                  </p>
                </div>
              )}

              <div className="woff-inset space-y-1.5 p-3.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald-strong)]">
                  Winning Strategy
                </p>
                <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] sm:text-sm">
                  {mg.strategyTips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-emerald)]"
                      />
                      <span>
                        <SpoilerText text={tip} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
            ))
          )}
        </section>
      )}

      <ScratchpadBox
        noteKey="arena-notes"
        label="Champions, Coliseum & Minigames Notes"
        placeholder="Track Sandstalker wins, Time Attack personal bests, or remaining Journalist Notes / White Cats…"
      />
    </div>
  );
}

export default ArenaAndMinigamesView;
