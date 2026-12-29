import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Eye,
  EyeOff,
  Search,
  X,
} from 'lucide-react';
import { ChampionMedallionIcon } from '../ui/GameIcons';
import { WOFF_ACHIEVEMENTS } from '../../data/arenaAndAchievements';
import { getProgressSummary } from '../../data/progressIds';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';
import type { AchievementEntry, ActiveView, GuidePlatform } from '../../types/guide';
import { StarlightPrismProgress } from '../svg/StarlightPrismProgress';
import { SpoilerText } from '../ui/SpoilerText';
import { scheduleAnchorFocus, type NavigationRequest } from '../ui/tabListNav';
import { WoffCheckbox } from '../ui/WoffCheckbox';
import { AchievementDossierBody } from './entryBodies';

interface TrophiesViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
  onNavigateView: (view: ActiveView, volume?: number, anchorId?: string) => void;
}

interface GuideTargetLink {
  view: ActiveView;
  volume?: number;
  anchorId?: string;
  label: string;
}

const ACHIEVEMENT_GUIDE_TARGET: Readonly<Record<string, GuideTargetLink>> = {
  'ach-01': { view: 'walkthrough', volume: 5, anchorId: 'vol5-08', label: 'Vol. V Finale Checklist' },
  'ach-02': { view: 'walkthrough', volume: 4, anchorId: 'vol4-05', label: 'Vol. IV Castle Exnine' },
  'ach-03': { view: 'walkthrough', volume: 4, anchorId: 'vol4-08', label: 'Vol. IV True Ending' },
  'ach-04': { view: 'walkthrough', volume: 1, anchorId: 'vol1-01', label: 'Vol. I Prologue' },
  'ach-05': { view: 'walkthrough', volume: 1, anchorId: 'vol1-04', label: 'Vol. I Watchplains' },
  'ach-06': { view: 'walkthrough', volume: 2, anchorId: 'vol2-01', label: 'Vol. II Dragon Scars' },
  'ach-07': { view: 'walkthrough', volume: 3, anchorId: 'vol3-04', label: 'Vol. III Sunken Temple' },
  'ach-08': { view: 'walkthrough', volume: 4, anchorId: 'vol4-02', label: 'Vol. IV Five Cogna Lords' },
  'ach-09': { view: 'mirages', label: 'Open Mirage Manual' },
  'ach-10': { view: 'mirages', label: 'Open Mirage Manual' },
  'ach-11': { view: 'mirages', label: 'Open Mirage Manual' },
  'ach-12': { view: 'mirages', label: 'Open Mirage Manual' },
  'ach-13': { view: 'mirages', label: 'Open Mirage Manual (247)' },
  'ach-14': { view: 'mirages', anchorId: 'caretaker-planner', label: '100-Board Mastery Planner' },
  'ach-15': { view: 'mirages', anchorId: 'caretaker-planner', label: '100-Board Mastery Planner' },
  'ach-16': { view: 'arena', anchorId: 'champ-01', label: 'Champions Tracker' },
  'ach-17': { view: 'arena', anchorId: 'champ-01', label: 'All 14 Base Medals' },
  'ach-18': { view: 'walkthrough', volume: 1, anchorId: 'vol1-06', label: 'Vol. I Walkthrough' },
  'ach-19': { view: 'mirages', anchorId: 'caretaker-planner', label: 'EX Dungeon Z XP Farm' },
  'ach-20': { view: 'chests', label: '253 Chest Checklist' },
  'ach-21': { view: 'chests', label: 'All 253 Chests (38 Areas)' },
  'ach-22': { view: 'quests', anchorId: 'quests-tab-murkrifts', label: '19 Murkrifts Tracker' },
  'ach-23': { view: 'quests', anchorId: 'quests-tab-murkrifts', label: 'All 19 Murkrifts' },
  'ach-24': { view: 'quests', anchorId: 'quests-tab-secrets', label: 'All 17 Secret Areas' },
  'ach-25': { view: 'quests', anchorId: 'int-01', label: 'Intervention #1' },
  'ach-26': { view: 'quests', anchorId: 'quests-tab-interventions', label: 'Interventions Tracker' },
  'ach-27': { view: 'quests', anchorId: 'quests-tab-interventions', label: 'Interventions Tracker' },
  'ach-28': { view: 'quests', anchorId: 'quests-tab-interventions', label: '41 Base Interventions Gate' },
  'ach-29': { view: 'quests', anchorId: 'mini-01', label: 'Miniventure #1' },
  'ach-30': { view: 'quests', anchorId: 'quests-tab-miniventures', label: 'All 35 Miniventures' },
  'ach-31': { view: 'quests', anchorId: 'int-41', label: 'Intervention #41' },
  'ach-32': { view: 'quests', anchorId: 'int-29', label: 'Intervention #29' },
  'ach-33': { view: 'quests', anchorId: 'int-07', label: 'Intervention #7' },
  'ach-34': { view: 'quests', anchorId: 'int-34', label: 'Intervention #34' },
  'ach-35': { view: 'quests', anchorId: 'int-15', label: 'Intervention #15' },
  'ach-36': { view: 'walkthrough', volume: 4, anchorId: 'vol4-06', label: 'Vol. IV Seven Pleiades' },
  'ach-37': { view: 'walkthrough', volume: 4, anchorId: 'vol4-07', label: 'Vol. IV Vestiges of Life' },
  'ach-38': { view: 'walkthrough', volume: 3, anchorId: 'vol3-04', label: 'Vol. III Quacho Queen' },
  'ach-39': { view: 'quests', anchorId: 'int-04', label: 'Intervention #4' },
  'ach-40': { view: 'quests', anchorId: 'int-02', label: 'Intervention #2' },
  'ach-41': { view: 'arena', anchorId: 'col-001', label: 'Coliseum Roster' },
  'ach-42': { view: 'arena', anchorId: 'col-001', label: 'Coliseum Roster' },
  'ach-43': { view: 'arena', anchorId: 'col-001', label: 'All Coliseum Bouts' },
  'ach-44': { view: 'walkthrough', volume: 5, anchorId: 'vol5-01', label: 'Vol. V EX Dungeons' },
  'ach-45': { view: 'mirages', anchorId: 'mir-197', label: 'XG Mirage Entry' },
  'ach-46': { view: 'arena', anchorId: 'mg-01', label: 'Sandstalker Guide' },
  'ach-47': { view: 'arena', anchorId: 'mg-04', label: 'Einhänder Guide' },
  'ach-48': { view: 'arena', anchorId: 'mg-02', label: 'Nebula Storm Guide' },
  'ach-49': { view: 'arena', anchorId: 'mg-03', label: 'Whack-a-Cactuar Guide' },
  'ach-50': { view: 'arena', anchorId: 'mg-05', label: 'Noctis Fishing Guide' },
  'ach-51': { view: 'walkthrough', volume: 5, anchorId: 'vol5-04', label: 'Vol. V Hidden Dungeon' },
  'ach-52': { view: 'walkthrough', volume: 5, anchorId: 'vol5-06', label: 'Vol. V Nine Bean Coffee' },
  'ach-53': { view: 'arena', anchorId: 'champ-01', label: 'Champion Jewels' },
  'ach-54': { view: 'arena', anchorId: 'champ-15', label: 'All 20 Champion Jewels' },
  'ach-55': { view: 'walkthrough', volume: 5, anchorId: 'vol5-05', label: 'Vol. V Six Airship Seals' },
  'ach-56': { view: 'walkthrough', volume: 5, anchorId: 'vol5-07', label: 'Vol. V Maxima Finale' },
  'ach-57': { view: 'arena', anchorId: 'col-001', label: 'Coliseum Time Attacks' },
  'ach-58': { view: 'arena', anchorId: 'col-001', label: 'All Time Attacks (109)' },
};

function foldText(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .toLowerCase();
}

const PLATFORMS: readonly { id: GuidePlatform; label: string; countLabel: string }[] = [
  { id: 'ps4', label: 'PS4 / Vita', countLabel: '49 Trophies' },
  { id: 'steam', label: 'Steam PC', countLabel: '49 Achievements' },
  { id: 'xbox', label: 'Xbox One Maxima', countLabel: '58 · 1,000G' },
  { id: 'switch', label: 'Nintendo Switch', countLabel: '58 Checklist' },
];

export function TrophiesView({
  pendingNav,
  onConsumeNav,
  onNavigateView,
}: TrophiesViewProps) {
  const { state, playstyle, isChecked, toggleChecked, setPlatform, setHideCompleted } =
    useGuideProgress();
  const spoilerSafe = state.preferences.spoilerSafe;
  const hideCompleted = state.preferences.hideCompleted;
  const platform = state.preferences.platform;

  const [query, setQuery] = useState('');
  const [showAllEditions, setShowAllEditions] = useState(false);
  const [releaseFilter, setReleaseFilter] = useState<'All' | 'Base' | 'Maxima'>('All');
  const [gradeFilter, setGradeFilter] = useState<
    'All' | 'Platinum' | 'Gold' | 'Silver' | 'Bronze' | 'Maxima'
  >('All');

  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'trophies') return;
    const anchor = pendingNav.anchorId;

    if (anchor && anchor.startsWith('ach-')) {
      setQuery('');
      setReleaseFilter('All');
      setGradeFilter('All');
      if (hideCompleted) setHideCompleted(false);
      // Show Maxima-exclusive achievements locally without mutating global platform preference
      const targetAch = WOFF_ACHIEVEMENTS.find((a) => a.id === anchor);
      if (
        targetAch &&
        targetAch.release === 'Maxima' &&
        (platform === 'ps4' || platform === 'steam')
      ) {
        setShowAllEditions(true);
      }
      return scheduleAnchorFocus(anchor, onConsumeNav);
    }

    onConsumeNav();
  }, [pendingNav, hideCompleted, setHideCompleted, platform, onConsumeNav]);

  const summary = useMemo(
    () => getProgressSummary(state.checked, platform, playstyle),
    [state.checked, platform, playstyle],
  );

  const hasMaximaList = platform === 'xbox' || platform === 'switch' || showAllEditions;
  const effectiveReleaseFilter = hasMaximaList ? releaseFilter : 'All';
  const effectiveGradeFilter =
    !hasMaximaList && gradeFilter === 'Maxima' ? 'All' : gradeFilter;

  useEffect(() => {
    if (!hasMaximaList) {
      setReleaseFilter('All');
      setGradeFilter((prev) => (prev === 'Maxima' ? 'All' : prev));
    }
  }, [hasMaximaList]);

  const indexedAchievements = useMemo(
    () =>
      WOFF_ACHIEVEMENTS.map((ach: AchievementEntry) => {
        const cond = spoilerSafe ? ach.conditionSafe : (ach.conditionReal ?? ach.conditionSafe);
        return {
          ach,
          foldedHaystack: foldText(
            cleanSpoilerText(
              `#${ach.number} ${ach.name} ${ach.psGrade ?? 'Maxima'} ${ach.xboxGamerscore}g ${cond} ${ach.guideTip}`,
              spoilerSafe,
            ),
          ),
        };
      }),
    [spoilerSafe],
  );

  const platformAchievements = useMemo(() => {
    if (!hasMaximaList) {
      return indexedAchievements.filter(({ ach }) => ach.release === 'Base');
    }
    return indexedAchievements;
  }, [indexedAchievements, hasMaximaList]);

  const earnedGamerscore = useMemo(() => {
    let total = 0;
    for (const ach of WOFF_ACHIEVEMENTS) {
      if (isChecked(ach.id)) total += ach.xboxGamerscore;
    }
    return total;
  }, [isChecked]);

  const filteredAchievements = useMemo(() => {
    const foldedQuery = foldText(query.trim());
    const tokens = foldedQuery ? foldedQuery.split(/\s+/) : [];

    return platformAchievements
      .filter(({ ach, foldedHaystack }) => {
        if (hideCompleted && isChecked(ach.id)) return false;
        if (effectiveReleaseFilter !== 'All' && ach.release !== effectiveReleaseFilter) return false;
        if (effectiveGradeFilter !== 'All') {
          if (effectiveGradeFilter === 'Maxima') {
            if (ach.release !== 'Maxima') return false;
          } else if (ach.psGrade !== effectiveGradeFilter) {
            return false;
          }
        }
        if (tokens.length === 0) return true;
        return tokens.every((t) => foldedHaystack.includes(t));
      })
      .map(({ ach }) => ach);
  }, [
    platformAchievements,
    hideCompleted,
    isChecked,
    effectiveReleaseFilter,
    effectiveGradeFilter,
    query,
  ]);

  return (
    <div className="space-y-6">
      <section className="woff-storybook-plaque space-y-4 p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <span className="woff-chapter-ribbon">
              <ChampionMedallionIcon className="h-4 w-4 shrink-0" />
              <span>Grymoire Hall of Honors</span>
            </span>
            <div className="flex items-center gap-2">
              <ChampionMedallionIcon className="h-6 w-6 shrink-0" />
              <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
                Achievements &amp; Trophies
              </h2>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              Platform-aware tracker: 49 Base on PS4/Vita &amp; Steam, 58 (1,000G) on Xbox One
              Maxima, and a 58-item completion checklist on Nintendo Switch.
            </p>
          </div>

          <div className="woff-inset shrink-0 px-4 py-2.5 text-right">
            <p className="font-mono text-xl font-medium tabular-nums text-[var(--accent-prism-strong)]">
              {summary.allAchievementsDone}/{summary.allAchievementsTotal}
            </p>
            <p className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
              {platform === 'xbox'
                ? `${earnedGamerscore.toLocaleString()} / 1,000G`
                : platform === 'switch'
                  ? `${summary.achievementsPercent}% Switch Checklist`
                  : `${summary.achievementsDone}/${summary.achievementsTotal} Core${
                      summary.platinumDone ? ' · Platinum ★' : ''
                    }`}
            </p>
          </div>
        </div>

        <StarlightPrismProgress
          value={summary.achievementsDone}
          max={summary.achievementsTotal}
          ariaLabel="Platform trophy and achievement completion"
          tone="gold"
        />

        {/* Platform Switcher */}
        <div
          role="group"
          aria-label="Select trophy platform"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={platform === p.id}
              onClick={() => {
                setShowAllEditions(false);
                setPlatform(p.id);
              }}
              className={`woff-touch rounded-lg border px-3 py-2 text-left transition-colors ${
                platform === p.id ? 'woff-btn-active' : 'woff-btn-ghost'
              }`}
            >
              <p className="text-xs font-bold text-[var(--text-primary)]">{p.label}</p>
              <p className="text-[11px] text-[var(--text-secondary)]">{p.countLabel}</p>
            </button>
          ))}
        </div>

        {/* Xbox One Transcender of Time Bug Tip */}
        <div className="woff-callout-rose flex items-start gap-2.5 p-3.5 text-xs text-[var(--text-primary)] sm:text-sm">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
            aria-hidden="true"
          />
          <p>
            <strong>Xbox One Workaround (Transcender of Time):</strong> If{' '}
            <em>Transcender of Time</em> does not unlock right after finishing all 41 Base
            Intervention Quests, replay 1–2 early Intervention Quests in the Girl’s Tearoom (0 Arma
            Gems on replay) to trigger the unlock cleanly.
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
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
              placeholder="Search trophy name, condition, tip, Speedster, Legendary Caretaker…"
              aria-label="Filter achievements and trophies"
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

          {hasMaximaList && (
            <select
              aria-label="Filter achievements by release"
              value={effectiveReleaseFilter}
              onChange={(e) => setReleaseFilter(e.target.value as 'All' | 'Base' | 'Maxima')}
              className="woff-control woff-touch px-3 py-2 text-xs font-semibold"
            >
              <option value="All">Base + Maxima (58)</option>
              <option value="Base">Base Only (49)</option>
              <option value="Maxima">Maxima Additions (9)</option>
            </select>
          )}

          <select
            aria-label="Filter achievements by trophy grade"
            value={effectiveGradeFilter}
            onChange={(e) =>
              setGradeFilter(
                e.target.value as 'All' | 'Platinum' | 'Gold' | 'Silver' | 'Bronze' | 'Maxima',
              )
            }
            className="woff-control woff-touch px-3 py-2 text-xs font-semibold"
          >
            <option value="All">All Grades</option>
            <option value="Platinum">Platinum (1)</option>
            <option value="Gold">Gold (2)</option>
            <option value="Silver">Silver (12)</option>
            <option value="Bronze">Bronze (34)</option>
            {hasMaximaList && <option value="Maxima">Maxima Exclusive (9)</option>}
          </select>

          <button
            type="button"
            aria-pressed={hideCompleted}
            onClick={() => setHideCompleted(!hideCompleted)}
            className={`woff-touch inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-bold ${
              hideCompleted ? 'woff-btn-active' : 'woff-btn-ghost'
            }`}
          >
            {hideCompleted ? (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{hideCompleted ? 'Hiding Earned' : 'Hide Earned'}</span>
          </button>
        </div>
      </section>

      {filteredAchievements.length === 0 ? (
        <div className="woff-folio p-8 text-center text-sm text-[var(--text-secondary)]">
          No trophies or achievements match your current filter.
        </div>
      ) : (
        <div className="grid gap-3.5 md:grid-cols-2">
          {filteredAchievements.map((ach) => {
            const done = isChecked(ach.id);
            return (
              <article
                key={ach.id}
                id={ach.id}
                className={`woff-folio p-4 ${done ? 'opacity-85' : ''}`}
              >
                <div className="flex items-start gap-2.5">
                  <WoffCheckbox
                    checked={done}
                    onChange={() => toggleChecked(ach.id)}
                    ariaLabel={cleanSpoilerText(`Mark achievement earned: ${ach.name}`, spoilerSafe)}
                  />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <Award
                        className="h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                        aria-hidden="true"
                      />
                      <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                        #{ach.number} · <SpoilerText text={ach.name} />
                      </h3>
                    </div>
                    <AchievementDossierBody achievement={ach} />
                    {ACHIEVEMENT_GUIDE_TARGET[ach.id] && (
                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            const target = ACHIEVEMENT_GUIDE_TARGET[ach.id]!;
                            onNavigateView(target.view, target.volume, target.anchorId);
                          }}
                          className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-[var(--accent-royal-strong)]"
                        >
                          <span>{ACHIEVEMENT_GUIDE_TARGET[ach.id]!.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default TrophiesView;
