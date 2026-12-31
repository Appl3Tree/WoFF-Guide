import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Eye,
  EyeOff,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {
  ALL_INTERVENTION_IDS,
  ALL_MINIVENTURE_IDS,
  ALL_MURKRIFT_IDS,
  ALL_SECRET_AREA_IDS,
  BASE_INTERVENTION_IDS,
} from '../../data/progressIds';
import {
  INTERVENTION_QUESTS,
  MINIVENTURES,
  MURKRIFTS,
  SECRET_AREAS,
} from '../../data/questsAndExploration';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText, safeTitle } from '../../lib/spoiler';
import { StarlightPrismProgress } from '../svg/StarlightPrismProgress';
import { SerafieScrollIcon } from '../ui/GameIcons';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import {
  handleTabListKeyDown,
  scheduleAnchorFocus,
  type NavigationRequest,
} from '../ui/tabListNav';
import { WoffCheckbox } from '../ui/WoffCheckbox';
import {
  InterventionDossierBody,
  MiniventureDossierBody,
  MurkriftDossierBody,
  SecretAreaDossierBody,
} from './entryBodies';

interface QuestsAndExplorationViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

type QuestsTab = 'interventions' | 'miniventures' | 'murkrifts' | 'secrets';
const QUEST_TABS: readonly QuestsTab[] = [
  'interventions',
  'miniventures',
  'murkrifts',
  'secrets',
];

function fold(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .toLowerCase();
}

export function QuestsAndExplorationView({
  pendingNav,
  onConsumeNav,
}: QuestsAndExplorationViewProps) {
  const { state, isChecked, toggleChecked, setHideCompleted } = useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;

  const [activeTab, setActiveTab] = useState<QuestsTab>('interventions');
  const [query, setQuery] = useState('');
  const [intReleaseFilter, setIntReleaseFilter] = useState<'All' | 'Base' | 'Free DLC' | 'Maxima'>(
    'All',
  );
  const [townFilter, setTownFilter] = useState('All');
  const [murkScopeFilter, setMurkScopeFilter] = useState<'All' | 'Dungeon' | 'Airship World Map'>(
    'All',
  );

  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'quests') return;
    const anchor = pendingNav.anchorId;

    if (anchor) {
      if (anchor === 'quests-tab-interventions') {
        setActiveTab('interventions');
        window.scrollTo({ top: 0, behavior: 'auto' });
        onConsumeNav();
        return;
      }
      if (anchor === 'quests-tab-miniventures') {
        setActiveTab('miniventures');
        window.scrollTo({ top: 0, behavior: 'auto' });
        onConsumeNav();
        return;
      }
      if (anchor === 'quests-tab-murkrifts') {
        setActiveTab('murkrifts');
        window.scrollTo({ top: 0, behavior: 'auto' });
        onConsumeNav();
        return;
      }
      if (anchor === 'quests-tab-secrets') {
        setActiveTab('secrets');
        window.scrollTo({ top: 0, behavior: 'auto' });
        onConsumeNav();
        return;
      }

      if (anchor.startsWith('int-')) {
        setActiveTab('interventions');
        setIntReleaseFilter('All');
      } else if (anchor.startsWith('mini-')) {
        setActiveTab('miniventures');
        setTownFilter('All');
      } else if (anchor.startsWith('murk-')) {
        setActiveTab('murkrifts');
        setMurkScopeFilter('All');
      } else if (anchor.startsWith('sec-')) {
        setActiveTab('secrets');
      }
      setQuery('');
      if (hideCompleted) setHideCompleted(false);
      return scheduleAnchorFocus(anchor, onConsumeNav);
    }

    onConsumeNav();
  }, [pendingNav, hideCompleted, setHideCompleted, onConsumeNav]);

  const counts = useMemo(() => {
    const countIds = (ids: string[]) => ids.filter((id) => isChecked(id)).length;
    return {
      interventions: countIds(ALL_INTERVENTION_IDS),
      baseInterventions: countIds(BASE_INTERVENTION_IDS),
      miniventures: countIds(ALL_MINIVENTURE_IDS),
      murkrifts: countIds(ALL_MURKRIFT_IDS),
      secrets: countIds(ALL_SECRET_AREA_IDS),
    };
  }, [isChecked]);

  const uniqueTowns = useMemo(
    () => ['All', ...Array.from(new Set(MINIVENTURES.map((m) => m.town)))],
    [],
  );

  const tokens = useMemo(() => {
    const f = fold(query.trim());
    return f ? f.split(/\s+/) : [];
  }, [query]);

  const indexedInterventions = useMemo(
    () =>
      INTERVENTION_QUESTS.map((q) => ({
        quest: q,
        foldedHaystack: fold(
          cleanSpoilerText(
            `#${q.number} ${q.title} ${q.release} ${q.unlockCondition} ${q.bossOrEnemies} ${q.rewards} ${q.trophyNote ?? ''} ${q.warningNote ?? ''}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const indexedMiniventures = useMemo(
    () =>
      MINIVENTURES.map((m) => ({
        mini: m,
        foldedHaystack: fold(
          cleanSpoilerText(
            `#${m.number} ${m.title} ${m.town} ${m.giver} ${m.unlockCondition} ${m.objective} ${m.rewards} ${m.notes ?? ''}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const indexedMurkrifts = useMemo(
    () =>
      MURKRIFTS.map((m) => {
        const displayName = spoilerSafe && m.spoilerSafeName ? m.spoilerSafeName : m.name;
        return {
          murk: m,
          foldedHaystack: fold(
            cleanSpoilerText(
              `#${m.number} ${displayName} ${m.scope} ${m.location} ${m.mirages} ${m.prismtunity} ${m.unlockNote ?? ''}`,
              spoilerSafe,
            ),
          ),
        };
      }),
    [spoilerSafe],
  );

  const indexedSecrets = useMemo(
    () =>
      SECRET_AREAS.map((s) => ({
        sec: s,
        foldedHaystack: fold(
          cleanSpoilerText(
            `#${s.number} ${s.dungeon} ${s.secretAreaName} ${s.unlockMethod} ${s.requiredSupportOrSwitch} ${s.notableRewards}`,
            spoilerSafe,
          ),
        ),
      })),
    [spoilerSafe],
  );

  const filteredInterventions = useMemo(() => {
    if (activeTab !== 'interventions') return [];
    return indexedInterventions
      .filter(({ quest, foldedHaystack }) => {
        if (hideCompleted && isChecked(quest.id)) return false;
        if (intReleaseFilter !== 'All' && quest.release !== intReleaseFilter) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ quest }) => quest);
  }, [activeTab, indexedInterventions, hideCompleted, isChecked, intReleaseFilter, tokens]);

  const filteredMiniventures = useMemo(() => {
    if (activeTab !== 'miniventures') return [];
    return indexedMiniventures
      .filter(({ mini, foldedHaystack }) => {
        if (hideCompleted && isChecked(mini.id)) return false;
        if (townFilter !== 'All' && mini.town !== townFilter) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ mini }) => mini);
  }, [activeTab, indexedMiniventures, hideCompleted, isChecked, townFilter, tokens]);

  const filteredMurkrifts = useMemo(() => {
    if (activeTab !== 'murkrifts') return [];
    return indexedMurkrifts
      .filter(({ murk, foldedHaystack }) => {
        if (hideCompleted && isChecked(murk.id)) return false;
        if (murkScopeFilter !== 'All' && murk.scope !== murkScopeFilter) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ murk }) => murk);
  }, [activeTab, indexedMurkrifts, hideCompleted, isChecked, murkScopeFilter, tokens]);

  const filteredSecrets = useMemo(() => {
    if (activeTab !== 'secrets') return [];
    return indexedSecrets
      .filter(({ sec, foldedHaystack }) => {
        if (hideCompleted && isChecked(sec.id)) return false;
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ sec }) => sec);
  }, [activeTab, indexedSecrets, hideCompleted, isChecked, tokens]);

  return (
    <div className="space-y-6">
      {/* Section Header & WAI-ARIA Tabs */}
      <section className="woff-folio p-5 sm:p-6">
        <span className="woff-chapter-ribbon mb-1.5">
          <SerafieScrollIcon className="h-4 w-4 shrink-0" />
          <span>Tearoom &amp; Rift Atlas</span>
        </span>
        <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
          Quests, Murkrifts &amp; Secret Exploration
        </h2>
        <p className="mt-1 text-sm text-[var(--text-secondary)]">
          Complete checklists for all 45 Intervention Quests, 35 Miniventures, 19 Murkrifts, and 17
          Secret Areas across Grymoire.
        </p>

        <div
          role="tablist"
          aria-label="Quests and Exploration tabs"
          onKeyDown={(e) =>
            handleTabListKeyDown(e, QUEST_TABS, activeTab, setActiveTab, 'quests')
          }
          className="mt-4 grid grid-cols-2 gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5 sm:grid-cols-4"
        >
          {[
            {
              id: 'interventions' as const,
              label: `Interventions (${counts.interventions}/45)`,
            },
            {
              id: 'miniventures' as const,
              label: `Miniventures (${counts.miniventures}/35)`,
            },
            {
              id: 'murkrifts' as const,
              label: `Murkrifts (${counts.murkrifts}/19)`,
            },
            {
              id: 'secrets' as const,
              label: `Secret Areas (${counts.secrets}/17)`,
            },
          ].map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`quests-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`quests-panel-${tab.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`woff-touch rounded-md px-3 py-2 text-xs font-bold transition-colors ${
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

        {/* Shared Search & Hide Completed Bar */}
        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              maxLength={100}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter current tab by title, location, boss, reward, or requirement…"
              aria-label="Filter quests and exploration entries"
              className="woff-control w-full py-2.5 pl-9 pr-3 text-sm"
            />
          </div>
          {query.length > 0 && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1 px-3 py-2 text-xs font-semibold"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
          <button
            type="button"
            aria-pressed={hideCompleted}
            onClick={() => setHideCompleted(!hideCompleted)}
            className={`woff-touch inline-flex items-center justify-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-bold ${
              hideCompleted ? 'woff-btn-active' : 'woff-btn-ghost'
            }`}
          >
            {hideCompleted ? (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{hideCompleted ? 'Hiding Completed' : 'Hide Completed'}</span>
          </button>
        </div>
      </section>

      {/* INTERVENTIONS TAB */}
      {activeTab === 'interventions' && (
        <section
          id="quests-panel-interventions"
          role="tabpanel"
          aria-labelledby="quests-tab-interventions"
          className="space-y-4"
        >
          <div className="grid gap-3 md:grid-cols-2">
            <div className="woff-callout-royal p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-storybook text-sm font-bold text-[var(--accent-royal-strong)]">
                  41 Base Interventions Pre-Boss Gate
                </h3>
                <span className="woff-badge-royal rounded-full px-2.5 py-0.5 font-mono text-xs font-medium tabular-nums">
                  {counts.baseInterventions}/41 Base
                </span>
              </div>
              <p className="mt-1 text-xs text-[var(--text-primary)]">
                Finish all 41 Base Intervention Quests BEFORE telling Serafie “Yes” for Operation
                Salvation so EX Dungeons A, B, and C open immediately after the True Ending.
              </p>
              <StarlightPrismProgress
                value={counts.baseInterventions}
                max={41}
                ariaLabel="Base Intervention Quests cleared"
                tone={counts.baseInterventions >= 41 ? 'mint' : 'sky'}
                size="sm"
                className="mt-2.5"
              />
            </div>

            <div className="woff-callout-rose woff-cutoff-active flex items-start gap-2.5 p-4">
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-rose-strong)]"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-storybook text-sm font-bold text-[var(--accent-rose-strong)]">
                  Non-Repeatable Watchpoint: #27 The Sunken Temple’s Secret
                </h3>
                <p className="mt-1 text-xs text-[var(--text-primary)]">
                  Intervention #27 cannot be replayed once cleared. It permanently opens Secret
                  Quacheon 7 with 3 trophy-counting chests — loot all 3 right away!
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by release">
            {(['All', 'Base', 'Free DLC', 'Maxima'] as const).map((rel) => (
              <button
                key={rel}
                type="button"
                aria-pressed={intReleaseFilter === rel}
                onClick={() => setIntReleaseFilter(rel)}
                className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                  intReleaseFilter === rel ? 'woff-btn-active' : 'woff-btn-ghost'
                }`}
              >
                {rel === 'All' ? 'All (45)' : rel}
              </button>
            ))}
          </div>

          <div className="space-y-3">
            {filteredInterventions.length === 0 ? (
              <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)]">
                No Intervention Quests match your filter.
              </div>
            ) : (
              filteredInterventions.map((quest) => {
                const done = isChecked(quest.id);
                return (
                  <article
                    key={quest.id}
                    id={quest.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(quest.id)}
                        ariaLabel={cleanSpoilerText(
                          `Mark Intervention #${quest.number} complete: ${quest.title}`,
                          spoilerSafe,
                        )}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <h3 className="font-storybook text-base font-bold text-[var(--text-primary)] sm:text-lg">
                          #{quest.number} · <SpoilerText text={quest.title} />
                        </h3>
                        <InterventionDossierBody quest={quest} />
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* MINIVENTURES TAB */}
      {activeTab === 'miniventures' && (
        <section
          id="quests-panel-miniventures"
          role="tabpanel"
          aria-labelledby="quests-tab-miniventures"
          className="space-y-4"
        >
          <div className="woff-callout-prism flex items-start gap-2.5 p-4 text-xs text-[var(--text-primary)] sm:text-sm">
            <Sparkles
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
              aria-hidden="true"
            />
            <p>
              <strong>People Pleaser Tips:</strong> Keep a <strong>Flan</strong> in your active
              party when visiting Caravan so “Her Jiggly Highness” spawns, and remember Fire &amp;
              Wind Spellstones are always farmable if you ever run short.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label
              htmlFor="miniventure-town-select"
              className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]"
            >
              Town:
            </label>
            <select
              id="miniventure-town-select"
              value={townFilter}
              onChange={(e) => setTownFilter(e.target.value)}
              className="woff-control woff-touch px-3 py-2 text-xs font-semibold"
            >
              {uniqueTowns.map((town) => (
                <option key={town} value={town}>
                  {town === 'All' ? 'All Towns (35)' : town}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredMiniventures.length === 0 ? (
              <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)] md:col-span-2">
                No Miniventures match your filter.
              </div>
            ) : (
              filteredMiniventures.map((mini) => {
                const done = isChecked(mini.id);
                return (
                  <article
                    key={mini.id}
                    id={mini.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(mini.id)}
                        ariaLabel={cleanSpoilerText(
                          `Mark Miniventure #${mini.number} complete: ${mini.title}`,
                          spoilerSafe,
                        )}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                          #{mini.number} · <SpoilerText text={mini.title} />
                        </h3>
                        <MiniventureDossierBody mini={mini} />
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* MURKRIFTS TAB */}
      {activeTab === 'murkrifts' && (
        <section
          id="quests-panel-murkrifts"
          role="tabpanel"
          aria-labelledby="quests-tab-murkrifts"
          className="space-y-4"
        >
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter Murkrift scope">
            {(['All', 'Dungeon', 'Airship World Map'] as const).map((sc) => (
              <button
                key={sc}
                type="button"
                aria-pressed={murkScopeFilter === sc}
                onClick={() => setMurkScopeFilter(sc)}
                className={`woff-touch rounded-lg border px-3 py-1.5 text-xs font-bold ${
                  murkScopeFilter === sc ? 'woff-btn-active' : 'woff-btn-ghost'
                }`}
              >
                {sc === 'All'
                  ? 'All Murkrifts (19)'
                  : sc === 'Dungeon'
                    ? 'Dungeon (13)'
                    : 'Airship World Map (6)'}
              </button>
            ))}
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredMurkrifts.length === 0 ? (
              <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)] md:col-span-2">
                No Murkrifts match your filter.
              </div>
            ) : (
              filteredMurkrifts.map((murk) => {
                const done = isChecked(murk.id);
                return (
                  <article
                    key={murk.id}
                    id={murk.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(murk.id)}
                        ariaLabel={`Mark Murkrift #${murk.number} cleared: ${safeTitle(murk.name, murk.spoilerSafeName, spoilerSafe)}`}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                          <SpoilerRevealTitle
                            safeText={murk.spoilerSafeName ?? murk.name}
                            realText={murk.name}
                            itemLabel={`Murkrift #${murk.number}`}
                          />
                        </h3>
                        <MurkriftDossierBody murk={murk} />
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </section>
      )}

      {/* SECRET AREAS TAB */}
      {activeTab === 'secrets' && (
        <section
          id="quests-panel-secrets"
          role="tabpanel"
          aria-labelledby="quests-tab-secrets"
          className="space-y-4"
        >
          <div className="woff-callout-emerald flex items-start gap-2.5 p-3.5 text-xs text-[var(--text-primary)] sm:text-sm">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
              aria-hidden="true"
            />
            <p>
              Discover all 17 hidden dungeon alcoves for <strong>Thirst for the Undiscovered</strong>
              . Secret Areas also house critical Mirage families (unchosen starters, Black
              Chocochick, Holy Dragon, Phoenix, Flan Princess) and trophy chests.
            </p>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {filteredSecrets.length === 0 ? (
              <div className="woff-folio p-6 text-center text-sm text-[var(--text-secondary)] md:col-span-2">
                No Secret Areas match your filter.
              </div>
            ) : (
              filteredSecrets.map((sec) => {
                const done = isChecked(sec.id);
                return (
                  <article
                    key={sec.id}
                    id={sec.id}
                    className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
                  >
                    <div className="flex items-start gap-2.5">
                      <WoffCheckbox
                        checked={done}
                        onChange={() => toggleChecked(sec.id)}
                        ariaLabel={cleanSpoilerText(
                          `Mark Secret Area discovered: ${sec.dungeon} — ${sec.secretAreaName}`,
                          spoilerSafe,
                        )}
                      />
                      <div className="min-w-0 flex-1 space-y-2">
                        <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                          {sec.dungeon} — <SpoilerText text={sec.secretAreaName} />
                        </h3>
                        <SecretAreaDossierBody secret={sec} />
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
        noteKey="quests-notes"
        label="Quests, Murkrifts & Secret Areas Notes"
        placeholder="Track remaining Arma Gem totals, Spellstone drops, or revisit Murkrift levels…"
      />
    </div>
  );
}

export default QuestsAndExplorationView;
