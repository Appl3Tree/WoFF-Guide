// EAGER Storybook Hub — ZERO heavy catalog imports (uses volumeMeta & progressIds only).
import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  MapPin,
  ShieldAlert,
} from 'lucide-react';
import {
  getPlaystyleStepIds,
  getProgressSummary,
} from '../../data/progressIds';
import {
  getNextUncheckedCutoff,
  PLAYSTYLE_OPTIONS,
  RECOVERY_BADGE_META,
} from '../../lib/companion';
import {
  BASE_INTERVENTION_COUNT,
  CRITICAL_WATCHPOINTS,
  GRYMOIRE_PRIMER_GUIDE,
  MIRAGE_TOTAL_COUNT,
  WALKTHROUGH_VOLUME_META,
} from '../../data/volumeMeta';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { parseRouteBookmark } from '../../lib/storage';
import type { ActiveView, GuidePlatform } from '../../types/guide';
import {
  StarlightPrismProgress,
  type PrismProgressTone,
} from '../svg/StarlightPrismProgress';
import { TrueEndingAndExFlowSvg } from '../svg/TrueEndingAndExFlowSvg';
import { GameEmblem } from '../ui/GameEmblem';
import {
  ChampionMedallionIcon,
  ColiseumArenaIcon,
  GrymoireStorybookIcon,
  MiragePrismIcon,
  MirageTotemIcon,
  MirajewelEmporiumIcon,
  SerafieScrollIcon,
  TreasureChestIcon,
} from '../ui/GameIcons';
import { MirageSizePin } from '../ui/MirageSizePin';
import { PlaystyleModeSelector } from '../ui/PlaystyleModeSelector';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import { handleTabListKeyDown } from '../ui/tabListNav';
import { WoffCheckbox } from '../ui/WoffCheckbox';

interface StorybookHubViewProps {
  onNavigateView: (view: ActiveView, volume?: number, anchorId?: string) => void;
}

type PrimerTabId = keyof typeof GRYMOIRE_PRIMER_GUIDE;
const PRIMER_TABS: readonly PrimerTabId[] = [
  'stacking',
  'prismtunities',
  'mastery',
  'maximaPostgame',
];

const PLATFORM_OPTIONS: readonly {
  id: GuidePlatform;
  label: string;
  detail: string;
}[] = [
  { id: 'ps4', label: 'PS4 / Vita', detail: '49 Trophies (48 + Platinum)' },
  { id: 'steam', label: 'Steam PC', detail: '49 Achievements' },
  { id: 'xbox', label: 'Xbox One Maxima', detail: '58 Achievements · 1,000G' },
  { id: 'switch', label: 'Nintendo Switch', detail: '58-Item Checklist' },
];

export function StorybookHubView({ onNavigateView }: StorybookHubViewProps) {
  const { state, playstyle, setPlatform, setPlaystyle, toggleReviewedWatchpoint } =
    useGuideProgress();
  const [primerTab, setPrimerTab] = useState<PrimerTabId>('stacking');

  const summary = useMemo(
    () => getProgressSummary(state.checked, state.preferences.platform, playstyle),
    [state.checked, state.preferences.platform, playstyle],
  );

  const activePlaystyleMeta = useMemo(
    () => PLAYSTYLE_OPTIONS.find((opt) => opt.id === playstyle) ?? PLAYSTYLE_OPTIONS[2]!,
    [playstyle],
  );

  const nextCutoff = useMemo(
    () => getNextUncheckedCutoff(state.checked, playstyle, state.preferences.platform),
    [state.checked, playstyle, state.preferences.platform],
  );

  const continueTarget = useMemo(() => {
    const manual = parseRouteBookmark(state.preferences.routeBookmark);
    if (manual) {
      const volMeta = WALKTHROUGH_VOLUME_META.find((v) => v.volume === manual.volume);
      return {
        volume: manual.volume,
        stepId: manual.stepId,
        isManual: true,
        ctaLabel: 'Continue Your Adventure',
        caption: `Pinned bookmark · ${volMeta?.shortLabel ?? `Vol. ${manual.volume}`} (${manual.stepId})`,
      };
    }

    const activeStepIds = getPlaystyleStepIds(playstyle, state.preferences.platform);
    const firstUnchecked = activeStepIds.find(
      (id) => !Object.prototype.hasOwnProperty.call(state.checked, id),
    );
    if (firstUnchecked) {
      const volMeta =
        WALKTHROUGH_VOLUME_META.find((v) => v.stepIds.includes(firstUnchecked)) ??
        WALKTHROUGH_VOLUME_META[0]!;
      const started = summary.storyDone > 0;
      return {
        volume: volMeta.volume,
        stepId: firstUnchecked,
        isManual: false,
        ctaLabel: started ? 'Continue Your Adventure' : 'Begin Walkthrough',
        caption: started
          ? `Next unchecked milestone · ${volMeta.shortLabel} (${volMeta.chapterSpan})`
          : `Start at ${volMeta.shortLabel} · Nine Wood Hills & Wellspring Woods`,
      };
    }

    const finalStepId = activeStepIds[activeStepIds.length - 1] ?? 'vol5-08';
    const finalVol =
      WALKTHROUGH_VOLUME_META.find((v) => v.stepIds.includes(finalStepId)) ??
      WALKTHROUGH_VOLUME_META[WALKTHROUGH_VOLUME_META.length - 1]!;
    return {
      volume: finalVol.volume,
      stepId: finalStepId,
      isManual: false,
      ctaLabel: 'Continue Your Adventure',
      caption:
        playstyle === 'story'
          ? 'All 28 main-story steps cleared — switch to Platinum or True 100% for EX Dungeons & Maxima!'
          : `All ${activeStepIds.length} walkthrough milestones cleared — review Postgame & Maxima Endgame`,
    };
  }, [
    state.checked,
    state.preferences.routeBookmark,
    state.preferences.platform,
    playstyle,
    summary.storyDone,
  ]);

  const reviewedSet = useMemo(
    () => new Set(state.preferences.reviewedWatchpoints),
    [state.preferences.reviewedWatchpoints],
  );

  const gateCleared = summary.baseInterventionsDone >= BASE_INTERVENTION_COUNT;
  const activePrimer = GRYMOIRE_PRIMER_GUIDE[primerTab];

  const ledgerRows: {
    label: string;
    detail: string;
    value: number;
    max: number;
    view: ActiveView;
    anchorId?: string;
    tone?: PrismProgressTone;
  }[] = [
    {
      label: 'Story Walkthrough',
      detail: `${summary.storyDone} / ${summary.storyTotal} steps`,
      value: summary.storyDone,
      max: summary.storyTotal,
      view: 'walkthrough',
      tone: 'sky',
    },
    {
      label: 'Mirage Manual',
      detail: `${summary.baseMiragesDone}/${summary.baseMiragesTotal} Base · ${summary.miragesDone}/${summary.miragesTotal}`,
      value: summary.miragesDone,
      max: summary.miragesTotal,
      view: 'mirages',
      tone: 'mint',
    },
    {
      label: 'Mastered Boards',
      detail: `${summary.boardsMasteredDone} / ${summary.boardsGoalTarget} Goal (${summary.boardsTotal} total)`,
      value: Math.min(summary.boardsMasteredDone, summary.boardsGoalTarget),
      max: summary.boardsGoalTarget,
      view: 'mirages',
      anchorId: 'caretaker-planner',
      tone: 'gold',
    },
    {
      label: 'Treasure Chests',
      detail: `${summary.chestsOpened} / ${summary.chestsTotal} chests (${summary.chestAreasDone}/${summary.chestAreasTotal} areas)`,
      value: summary.chestsOpened,
      max: summary.chestsTotal,
      view: 'chests',
      tone: 'gold',
    },
    {
      label: 'Puzzle Switches & Seals',
      detail: `${summary.switchesDone} / ${summary.switchesTotal} (${summary.sealsDone}/${summary.sealsTotal} Seals)`,
      value: summary.switchesDone,
      max: summary.switchesTotal,
      view: 'chests',
      anchorId: 'chests-tab-switches',
      tone: 'mint',
    },
    {
      label: 'Intervention Quests',
      detail: `${summary.interventionsDone} / ${summary.interventionsTotal} (${summary.baseInterventionsDone}/41 Base)`,
      value: summary.interventionsDone,
      max: summary.interventionsTotal,
      view: 'quests',
      anchorId: 'quests-tab-interventions',
      tone: 'sky',
    },
    {
      label: 'Miniventures',
      detail: `${summary.miniventuresDone} / ${summary.miniventuresTotal} requests`,
      value: summary.miniventuresDone,
      max: summary.miniventuresTotal,
      view: 'quests',
      anchorId: 'quests-tab-miniventures',
      tone: 'sky',
    },
    {
      label: 'Murkrifts',
      detail: `${summary.murkriftsDone} / ${summary.murkriftsTotal} rifts`,
      value: summary.murkriftsDone,
      max: summary.murkriftsTotal,
      view: 'quests',
      anchorId: 'quests-tab-murkrifts',
      tone: 'rose',
    },
    {
      label: 'Secret Areas',
      detail: `${summary.secretAreasDone} / ${summary.secretAreasTotal} hidden zones`,
      value: summary.secretAreasDone,
      max: summary.secretAreasTotal,
      view: 'quests',
      anchorId: 'quests-tab-secrets',
      tone: 'mint',
    },
    {
      label: 'Champions',
      detail: `${summary.championsDone} / ${summary.championsTotal} (${summary.baseChampionsDone}/14 Base Medals)`,
      value: summary.championsDone,
      max: summary.championsTotal,
      view: 'arena',
      tone: 'gold',
    },
    {
      label: 'Coliseum Bouts',
      detail: `${summary.coliseumDone} / ${summary.coliseumTotal} bouts`,
      value: summary.coliseumDone,
      max: summary.coliseumTotal,
      view: 'arena',
      anchorId: 'arena-tab-coliseum',
      tone: 'sky',
    },
    {
      label:
        state.preferences.platform === 'ps4'
          ? 'Trophies (PS4 / Vita)'
          : state.preferences.platform === 'xbox'
            ? 'Xbox Achievements (1,000G)'
            : state.preferences.platform === 'switch'
              ? 'Switch Completion Checklist'
              : 'Steam Achievements',
      detail: `${summary.achievementsDone} / ${summary.achievementsTotal}${
        state.preferences.platform !== 'switch'
          ? summary.platinumDone
            ? ' · Platinum ★'
            : ' core'
          : ''
      }`,
      value: summary.achievementsDone,
      max: summary.achievementsTotal,
      view: 'trophies',
      tone: 'gold',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Illustrated Two-Column Storybook Cover Spread */}
      <section className="woff-storybook-plaque woff-cover-spread p-5 sm:p-6">
        <div className="grid gap-5 xl:grid-cols-12 xl:items-center">
          {/* Left Page of Cover Spread — Main-Menu Title Emblem (WORLD OF FINAL FANTASY overlaps the Crystal-Key & Mirage Totem) */}
          <div className="woff-cover-emblem-stage flex flex-col items-center justify-center p-3 sm:p-4 xl:col-span-6">
            <GameEmblem />
          </div>

          {/* Right Page of Cover Spread — Adventure Summary & Live Progress Bookplate */}
          <div className="woff-bookplate flex flex-col justify-between gap-4 p-4 sm:p-5 xl:col-span-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="woff-chapter-ribbon">
                  <GrymoireStorybookIcon className="h-4 w-4 shrink-0" />
                  <span>Illustrated Storybook</span>
                </span>
                <span className="woff-badge-emerald rounded-full px-2.5 py-0.5 text-xs font-bold">
                  Zero Permanent Missables
                </span>
                <span
                  className="inline-flex items-center gap-1"
                  aria-label="Mirage Stack tiers S, M, L"
                >
                  <MirageSizePin size="S" />
                  <MirageSizePin size="M" />
                  <MirageSizePin size="L" />
                </span>
              </div>

              <h2 className="font-storybook text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                Your 100% Play-Along Guide for Base &amp; Maxima
              </h2>

              <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                Track all 36 chronological walkthrough milestones, 253 exact treasure chests across
                38 areas, {MIRAGE_TOTAL_COUNT} Mirage Manual entries, 100-board Legendary Caretaker
                mastery, 45 Interventions, 35 Miniventures, 20 Champions, and platform-specific
                trophies with inline zero-redirect dossiers.
              </p>
            </div>

            {/* Live Adventure Bookplate Stamps */}
            <div className="space-y-2.5 rounded-xl border-2 border-dashed border-[var(--border-gilt-soft)] bg-[var(--bg-folio)] p-3">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="woff-codex-flourish">
                  {activePlaystyleMeta.shortLabel} Bookplate
                </span>
                <span className="whitespace-nowrap font-mono text-sm font-bold tabular-nums text-[var(--accent-royal-strong)]">
                  {summary.overallPercent}% ({summary.overallDone}/{summary.overallTotal})
                </span>
              </div>

              <StarlightPrismProgress
                value={summary.overallDone}
                max={summary.overallTotal}
                ariaLabel="Overall Grymoire storybook completion"
                tone="gold"
              />

              <div className="grid grid-cols-3 gap-2 pt-0.5 text-center">
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5">
                  <p className="font-mono text-xs font-bold tabular-nums text-[var(--accent-royal-strong)]">
                    {summary.storyDone}/{summary.storyTotal}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                    Story
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5">
                  <p className="font-mono text-xs font-bold tabular-nums text-[var(--accent-emerald-strong)]">
                    {summary.miragesDone}/{summary.miragesTotal}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                    Mirages
                  </p>
                </div>
                <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-1.5">
                  <p className="font-mono text-xs font-bold tabular-nums text-[var(--accent-prism-strong)]">
                    {summary.chestsOpened}/{summary.chestsTotal}
                  </p>
                  <p className="text-[10px] font-bold uppercase tracking-wide text-[var(--text-muted)]">
                    Chests
                  </p>
                </div>
              </div>
            </div>

            {/* Primary Walkthrough Ribbon CTA */}
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() =>
                  onNavigateView('walkthrough', continueTarget.volume, continueTarget.stepId)
                }
                className="woff-btn-gold woff-touch inline-flex w-full items-center justify-center gap-2.5 px-5 py-3 text-sm sm:text-base"
              >
                {continueTarget.isManual ? (
                  <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <MirageTotemIcon className="h-5 w-5 shrink-0" />
                )}
                <span>{continueTarget.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <p className="text-center text-xs text-[var(--text-muted)]">
                {continueTarget.caption}
              </p>
            </div>
          </div>
        </div>

        {/* Postscript 41-Intervention Pre-Boss Gate Banner */}
        <div
          className={`mt-5 flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between ${
            gateCleared ? 'woff-callout-emerald' : 'woff-callout-rose'
          }`}
        >
          <div className="flex items-start gap-3">
            {gateCleared ? (
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-emerald-strong)]"
                aria-hidden="true"
              />
            ) : (
              <ShieldAlert
                className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-rose-strong)]"
                aria-hidden="true"
              />
            )}
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                  Postscript 41-Intervention Pre-Boss Gate
                </h3>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-medium tabular-nums ${
                    gateCleared ? 'woff-badge-emerald' : 'woff-badge-rose'
                  }`}
                >
                  {summary.baseInterventionsDone} / {BASE_INTERVENTION_COUNT} Base Interventions
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] sm:text-sm">
                {gateCleared
                  ? 'All 41 Base Intervention Quests are cleared — EX Dungeons A, B, and C unlock immediately upon completing Operation Salvation!'
                  : 'Complete all 41 Base Intervention Quests (82 Arma Gems) BEFORE telling Serafie “Yes” for Operation Salvation so EX Dungeons A, B, and C open immediately without re-fighting the final boss.'}
              </p>
              <StarlightPrismProgress
                value={summary.baseInterventionsDone}
                max={BASE_INTERVENTION_COUNT}
                ariaLabel="Base Intervention Quests cleared toward the 41-quest gate"
                tone={gateCleared ? 'mint' : 'rose'}
                className="mt-2 max-w-md"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateView('quests')}
            className="woff-btn-ghost woff-touch inline-flex shrink-0 items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold"
          >
            <SerafieScrollIcon className="h-4 w-4 shrink-0" />
            <span>Open Interventions</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        {/* 3-Way Playstyle Mode Selector + Live Next Watchpoint Cutoff */}
        <div className="woff-stitch-t mt-5 space-y-3 pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                Playstyle Mode
              </h3>
              <p className="text-xs text-[var(--text-secondary)]">
                Recalculates completion totals and tailors your walkthrough while NEVER hiding
                one-time watchpoints or pre-cutoff gates.
              </p>
            </div>
            {nextCutoff ? (
              <button
                type="button"
                onClick={() =>
                  onNavigateView('walkthrough', nextCutoff.gate.volume, nextCutoff.gate.stepId)
                }
                className="woff-badge-prism woff-touch inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              >
                <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Next Cutoff: Vol. {nextCutoff.gate.volume} ({nextCutoff.remainingIds.length} open)
                </span>
              </button>
            ) : (
              <span className="woff-badge-emerald inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>All Pre-Cutoff Gates Safe to Advance</span>
              </span>
            )}
          </div>

          <PlaystyleModeSelector
            value={playstyle}
            onChange={setPlaystyle}
            variant="cards"
            ariaLabel="Hub playstyle mode selector"
          />
        </div>
      </section>

      {/* Two-Page Illustrated Spread */}
      <div className="grid gap-6 xl:grid-cols-12">
        {/* LEFT SPREAD — 5-Volume Storybook Index & Tabbed Primer */}
        <div className="space-y-6 xl:col-span-7">
          {/* 5-Volume Storybook Index */}
          <section className="woff-folio p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <MirageTotemIcon className="h-6 w-6 shrink-0" />
                <div>
                  <h2 className="font-storybook text-xl font-bold text-[var(--text-primary)]">
                    5-Volume Storybook Index
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Chronological play-along volumes from Nine Wood Hills to Maxima Endgame
                  </p>
                </div>
              </div>
              <span className="woff-badge-royal rounded-full px-3 py-1 font-mono text-xs font-medium tabular-nums">
                {summary.storyDone}/{summary.storyTotal} ({summary.storyPercent}%)
              </span>
            </div>

            <div className="space-y-3">
              {WALKTHROUGH_VOLUME_META.map((vol) => {
                let volDone = 0;
                for (const stepId of vol.stepIds) {
                  if (Object.prototype.hasOwnProperty.call(state.checked, stepId)) {
                    volDone += 1;
                  }
                }
                const isActive = state.preferences.activeVolume === vol.volume;
                const isComplete = volDone === vol.stepCount;
                return (
                  <article
                    key={vol.volume}
                    className={`rounded-2xl border-2 p-4 transition-colors ${
                      isActive
                        ? 'border-[var(--accent-royal)] bg-[var(--accent-royal-soft)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="woff-chapter-ribbon">{vol.volumeCode}</span>
                          <span className="text-xs font-bold text-[var(--text-muted)]">
                            {vol.chapterSpan}
                          </span>
                          {isComplete && (
                            <span className="woff-badge-emerald rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                              Cleared
                            </span>
                          )}
                        </div>
                        <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                          <SpoilerRevealTitle
                            safeText={vol.safeTitle}
                            realText={vol.realTitle}
                            itemLabel={vol.shortLabel}
                          />
                        </h3>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          <SpoilerText text={vol.summary} />
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-row items-center justify-between gap-3 sm:flex-col sm:items-end">
                        <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-primary)]">
                          {volDone}/{vol.stepCount} steps
                        </span>
                        <button
                          type="button"
                          onClick={() => onNavigateView('walkthrough', vol.volume)}
                          className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold"
                        >
                          <span>Open {vol.shortLabel}</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <StarlightPrismProgress
                      value={volDone}
                      max={vol.stepCount}
                      ariaLabel={`${vol.shortLabel} completion`}
                      tone={isComplete ? 'mint' : 'sky'}
                      size="sm"
                      className="mt-3"
                    />
                  </article>
                );
              })}
            </div>
          </section>

          {/* Tabbed Grymoire Field Primer */}
          <section className="woff-folio p-5">
            <div className="mb-3 flex items-center gap-2">
              <MiragePrismIcon className="h-5 w-5 shrink-0" />
              <h2 className="font-storybook text-xl font-bold text-[var(--text-primary)]">
                Grymoire Field Primer
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Grymoire Field Primer topics"
              onKeyDown={(e) =>
                handleTabListKeyDown(e, PRIMER_TABS, primerTab, setPrimerTab, 'primer')
              }
              className="mb-4 flex flex-wrap gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1.5"
            >
              {PRIMER_TABS.map((tabId) => {
                const section = GRYMOIRE_PRIMER_GUIDE[tabId];
                const selected = primerTab === tabId;
                return (
                  <button
                    key={tabId}
                    id={`primer-tab-${tabId}`}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    aria-controls={`primer-panel-${tabId}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setPrimerTab(tabId)}
                    className={`woff-touch flex-1 rounded-lg px-3 py-2 text-xs font-bold transition-colors ${
                      selected
                        ? 'woff-btn-active'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {section.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`primer-panel-${activePrimer.id}`}
              role="tabpanel"
              aria-labelledby={`primer-tab-${activePrimer.id}`}
              className="space-y-3"
            >
              <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
                {activePrimer.headline}
              </h3>
              <p className="text-sm text-[var(--text-secondary)]">
                <SpoilerText text={activePrimer.summary} />
              </p>
              <ul className="space-y-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                {activePrimer.bullets.map((bullet, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--border-gilt)]"
                    />
                    <span>
                      <SpoilerText text={bullet} />
                    </span>
                  </li>
                ))}
              </ul>
              {activePrimer.warning && (
                <div className="woff-callout-prism flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)] sm:text-sm">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                    aria-hidden="true"
                  />
                  <p className="font-medium">
                    <SpoilerText text={activePrimer.warning} />
                  </p>
                </div>
              )}
            </div>
          </section>
        </div>

        {/* RIGHT SPREAD — Completion Ledger, Platform Edition, Watchpoints & Hub Notes */}
        <div className="space-y-6 xl:col-span-5">
          {/* Grymoire Completion Ledger */}
          <section className="woff-folio p-5">
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <div className="flex items-center gap-2">
                <GrymoireStorybookIcon className="h-5 w-5 shrink-0" />
                <div>
                  <h2 className="font-storybook text-xl font-bold text-[var(--text-primary)]">
                    {activePlaystyleMeta.shortLabel} Ledger
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {playstyle === 'story'
                      ? 'Story mode tracks all 28 main-story steps + Secret Quacheon 7 (30 core); extra rows stay open below'
                      : 'Click any ledger row to open its tracker'}
                  </p>
                </div>
              </div>
              <span className="font-mono text-2xl font-medium tabular-nums text-[var(--accent-royal-strong)]">
                {summary.overallPercent}%
              </span>
            </div>

            <StarlightPrismProgress
              value={summary.overallDone}
              max={summary.overallTotal}
              ariaLabel="Overall Grymoire completion percentage"
              tone="gold"
              className="mb-4"
            />

            <div className="space-y-2.5">
              {ledgerRows.map((row) => (
                <button
                  key={row.label}
                  type="button"
                  onClick={() => onNavigateView(row.view, undefined, row.anchorId)}
                  className="woff-btn-ghost woff-touch block w-full p-3 text-left"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[var(--text-primary)]">{row.label}</span>
                    <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--text-secondary)]">
                      {row.detail}
                    </span>
                  </div>
                  <StarlightPrismProgress
                    value={row.value}
                    max={row.max}
                    ariaLabel={`${row.label} progress`}
                    tone={row.tone ?? 'sky'}
                    size="sm"
                    className="mt-2"
                  />
                </button>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onNavigateView('mirages')}
                className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
              >
                <MiragePrismIcon className="h-4 w-4 shrink-0" />
                <span>Mirages ({MIRAGE_TOTAL_COUNT})</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('items')}
                className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
              >
                <MirajewelEmporiumIcon className="h-4 w-4 shrink-0" />
                <span>Mirajewels &amp; Shops</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('chests')}
                className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
              >
                <TreasureChestIcon className="h-4 w-4 shrink-0" />
                <span>253 Chests &amp; Seals</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigateView('arena')}
                className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold"
              >
                <ColiseumArenaIcon className="h-4 w-4 shrink-0" />
                <span>Coliseum &amp; Arena</span>
              </button>
            </div>
          </section>

          {/* Platform Edition Selector */}
          <section className="woff-folio p-5">
            <div className="mb-3 flex items-center gap-2">
              <ChampionMedallionIcon className="h-5 w-5 shrink-0" />
              <h2 className="font-storybook text-lg font-bold text-[var(--text-primary)]">
                Platform Edition
              </h2>
            </div>
            <p className="mb-3 text-xs text-[var(--text-secondary)]">
              Adjusts achievement totals and trophy/Gamerscore rules across your ledger and
              Trophies tab.
            </p>
            <div
              role="group"
              aria-label="Platform edition selector"
              className="grid grid-cols-1 gap-2 sm:grid-cols-2"
            >
              {PLATFORM_OPTIONS.map((opt) => {
                const active = state.preferences.platform === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlatform(opt.id)}
                    className={`woff-touch rounded-xl border px-3 py-2.5 text-left transition-colors ${
                      active
                        ? 'woff-btn-active'
                        : 'border-[var(--border-control)] bg-[var(--bg-elevated)] hover:border-[var(--border-gilt)]'
                    }`}
                  >
                    <p className="text-xs font-bold text-[var(--text-primary)]">{opt.label}</p>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{opt.detail}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* 8-Item Critical Watchpoints Checklist */}
          <section className="woff-folio p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle
                  className="h-4 w-4 text-[var(--accent-rose-strong)]"
                  aria-hidden="true"
                />
                <h2 className="font-storybook text-lg font-bold text-[var(--text-primary)]">
                  8 Critical Watchpoints
                </h2>
              </div>
              <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-mono text-xs font-medium tabular-nums">
                {reviewedSet.size}/{CRITICAL_WATCHPOINTS.length} reviewed
              </span>
            </div>

            <div className="space-y-2.5">
              {CRITICAL_WATCHPOINTS.map((wp) => {
                const reviewed = reviewedSet.has(wp.id);
                const severityBadge =
                  wp.severity === 'high'
                    ? 'woff-badge-rose'
                    : wp.severity === 'medium'
                      ? 'woff-badge-prism'
                      : 'woff-badge-royal';
                return (
                  <div
                    key={wp.id}
                    className={`rounded-xl border p-3 transition-colors ${
                      reviewed
                        ? 'border-[var(--border-subtle)] bg-[var(--bg-inset)] opacity-85'
                        : 'border-[var(--border-control)] bg-[var(--bg-elevated)]'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      <WoffCheckbox
                        checked={reviewed}
                        onChange={() => toggleReviewedWatchpoint(wp.id)}
                        ariaLabel={`Mark watchpoint reviewed: ${wp.title}`}
                      />
                      <div className="min-w-0 flex-1 space-y-1.5 pt-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={`${severityBadge} rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider`}
                          >
                            {wp.severity === 'high'
                              ? 'Priority'
                              : wp.severity === 'medium'
                                ? 'Watchpoint'
                                : 'Reassurance'}
                          </span>
                          <span
                            className={`${RECOVERY_BADGE_META[wp.recoveryStatus].badgeClass} rounded-md px-1.5 py-0.5 text-[10px] font-bold`}
                          >
                            {wp.recoveryLabel}
                          </span>
                          <span className="text-[11px] font-semibold text-[var(--text-muted)]">
                            Vol. {wp.volume}
                          </span>
                        </div>
                        <h3 className="text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                          {wp.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                          <SpoilerText text={wp.summary} />
                        </p>
                        <button
                          type="button"
                          onClick={() => onNavigateView('walkthrough', wp.volume, wp.stepId)}
                          className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-[var(--accent-royal-strong)]"
                        >
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Jump to Vol. {wp.volume}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <ScratchpadBox
            noteKey="hub-notes"
            label="Storybook Hub Notes"
            placeholder="Track your current party stack, missing Jiant town chests, Arma Gem reserves, or next postgame target…"
          />
        </div>
      </div>

      {/* Full-Width Collapsible True Ending & EX Dungeon Flowchart */}
      <section className="woff-storybook-plaque p-5 sm:p-6">
        <details open className="woff-details group">
          <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 font-storybook text-lg font-bold text-[var(--text-primary)]">
            <span className="inline-flex items-center gap-2">
              <SerafieScrollIcon className="h-5 w-5 shrink-0" />
              <span>True Ending, EX Dungeons &amp; Maxima Flowchart</span>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="mt-3">
            <TrueEndingAndExFlowSvg />
          </div>
        </details>
      </section>
    </div>
  );
}
