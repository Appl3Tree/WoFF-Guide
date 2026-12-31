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
  STORY_STEP_BRIEF_META,
  WALKTHROUGH_VOLUME_META,
} from '../../data/volumeMeta';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { parseRouteBookmark } from '../../lib/storage';
import type { ActiveView, GuidePlatform } from '../../types/guide';
import { StarlightPrismProgress } from '../svg/StarlightPrismProgress';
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
      const stepBrief = STORY_STEP_BRIEF_META.find((s) => s.id === manual.stepId);
      return {
        volume: manual.volume,
        stepId: manual.stepId,
        isManual: true,
        ctaLabel: 'Continue Your Adventure',
        caption: stepBrief
          ? `Pinned bookmark · ${volMeta?.shortLabel ?? `Vol. ${manual.volume}`} (${stepBrief.chapterLabel})`
          : `Pinned bookmark · ${volMeta?.shortLabel ?? `Vol. ${manual.volume}`}`,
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
    view: ActiveView;
    anchorId?: string;
  }[] = [
    {
      label: 'Story Walkthrough',
      detail: `${summary.storyDone}/${summary.storyTotal} steps`,
      view: 'walkthrough',
    },
    {
      label: 'Mirage Manual',
      detail: `${summary.baseMiragesDone}/${summary.baseMiragesTotal} Base · ${summary.miragesDone}/${summary.miragesTotal}`,
      view: 'mirages',
    },
    {
      label: 'Mastered Boards',
      detail: `${summary.boardsMasteredDone}/${summary.boardsGoalTarget} goal (${summary.boardsTotal} total)`,
      view: 'mirages',
      anchorId: 'caretaker-planner',
    },
    {
      label: 'Treasure Chests',
      detail: `${summary.chestsOpened}/${summary.chestsTotal} (${summary.chestAreasDone}/${summary.chestAreasTotal} areas)`,
      view: 'chests',
    },
    {
      label: 'Puzzle Switches & Seals',
      detail: `${summary.switchesDone}/${summary.switchesTotal} (${summary.sealsDone}/${summary.sealsTotal} Seals)`,
      view: 'chests',
      anchorId: 'chests-tab-switches',
    },
    {
      label: 'Intervention Quests',
      detail: `${summary.interventionsDone}/${summary.interventionsTotal} (${summary.baseInterventionsDone}/41 Base)`,
      view: 'quests',
      anchorId: 'quests-tab-interventions',
    },
    {
      label: 'Miniventures',
      detail: `${summary.miniventuresDone}/${summary.miniventuresTotal} requests`,
      view: 'quests',
      anchorId: 'quests-tab-miniventures',
    },
    {
      label: 'Murkrifts',
      detail: `${summary.murkriftsDone}/${summary.murkriftsTotal} rifts`,
      view: 'quests',
      anchorId: 'quests-tab-murkrifts',
    },
    {
      label: 'Secret Areas',
      detail: `${summary.secretAreasDone}/${summary.secretAreasTotal} hidden zones`,
      view: 'quests',
      anchorId: 'quests-tab-secrets',
    },
    {
      label: 'Champions',
      detail: `${summary.championsDone}/${summary.championsTotal} (${summary.baseChampionsDone}/14 Base)`,
      view: 'arena',
    },
    {
      label: 'Coliseum Bouts',
      detail: `${summary.coliseumDone}/${summary.coliseumTotal} bouts`,
      view: 'arena',
      anchorId: 'arena-tab-coliseum',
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
      detail: `${summary.achievementsDone}/${summary.achievementsTotal}${
        state.preferences.platform !== 'switch'
          ? summary.platinumDone
            ? ' · Platinum ★'
            : ' core'
          : ''
      }`,
      view: 'trophies',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Storybook Hub cover spread — the only stitched hero surface */}
      <section className="woff-folio woff-cover-spread p-6 sm:p-8">
        <div className="grid gap-6 md:grid-cols-12 md:items-center">
          <div className="flex items-center justify-center md:col-span-5">
            <GameEmblem className="max-w-[360px]" />
          </div>

          <div className="space-y-4 md:col-span-7">
            <div className="space-y-2">
              <p className="font-storybook text-xs font-semibold uppercase tracking-wider text-[var(--accent-prism-strong)]">
                Base Game &amp; Maxima
              </p>
              <h2 className="font-storybook text-2xl font-bold tracking-tight text-[var(--text-primary)] sm:text-3xl">
                Your Play-Along Guide to Grymoire
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                Follow the story step by step with zero permanent missables — open all 253 treasure
                chests and track {MIRAGE_TOTAL_COUNT} Mirages, 100-board mastery, Interventions,
                Champions, and trophies in one place.
              </p>
            </div>

            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() =>
                  onNavigateView('walkthrough', continueTarget.volume, continueTarget.stepId)
                }
                className="woff-btn-primary woff-touch inline-flex w-full items-center justify-center gap-2 px-5 py-3 text-sm sm:w-auto sm:text-base"
              >
                {continueTarget.isManual ? (
                  <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <MirageTotemIcon className="h-5 w-5 shrink-0" />
                )}
                <span>{continueTarget.ctaLabel}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <p className="text-xs text-[var(--text-muted)]">{continueTarget.caption}</p>
            </div>

            <div className="woff-rule-t space-y-1.5 pt-3">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-[var(--text-secondary)]">
                  {activePlaystyleMeta.shortLabel} Progress
                </span>
                <span className="font-mono font-medium tabular-nums text-[var(--accent-royal-strong)]">
                  {summary.overallPercent}% ({summary.overallDone}/{summary.overallTotal})
                </span>
              </div>
              <StarlightPrismProgress
                value={summary.overallDone}
                max={summary.overallTotal}
                ariaLabel="Overall Grymoire completion percentage"
                tone="gold"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Playstyle mode selector */}
      <section className="woff-folio space-y-3 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-storybook text-base font-bold text-[var(--text-primary)]">
              How Do You Want to Play?
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              Tailors your walkthrough and completion totals while keeping every one-time watchpoint
              visible.
            </p>
          </div>
          {nextCutoff ? (
            <button
              type="button"
              onClick={() =>
                onNavigateView('walkthrough', nextCutoff.gate.volume, nextCutoff.gate.stepId)
              }
              className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--accent-prism-strong)]"
            >
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Next Watchpoint: Vol. {nextCutoff.gate.volume} ({nextCutoff.remainingIds.length}{' '}
                open)
              </span>
            </button>
          ) : (
            <span className="woff-badge-emerald inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>All Pre-Cutoff Gates Clear</span>
            </span>
          )}
        </div>

        <PlaystyleModeSelector
          value={playstyle}
          onChange={setPlaystyle}
          variant="cards"
          ariaLabel="Hub playstyle mode selector"
        />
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
              <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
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
                    className={`rounded-xl border p-4 transition-colors ${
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
              <span className="font-mono text-sm font-medium tabular-nums text-[var(--text-muted)]">
                {summary.overallDone}/{summary.overallTotal}
              </span>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              {ledgerRows.map((row) => (
                <button
                  key={row.label}
                  type="button"
                  onClick={() => onNavigateView(row.view, undefined, row.anchorId)}
                  className="woff-touch flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs transition-colors first:rounded-t-xl last:rounded-b-xl hover:bg-[var(--bg-folio)]"
                >
                  <span className="font-semibold text-[var(--text-primary)]">{row.label}</span>
                  <span className="font-mono text-[11px] font-medium tabular-nums text-[var(--text-secondary)]">
                    {row.detail}
                  </span>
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
                  className="h-4 w-4 text-[var(--accent-prism-strong)]"
                  aria-hidden="true"
                />
                <h2 className="font-storybook text-lg font-bold text-[var(--text-primary)]">
                  8 Key Watchpoints
                </h2>
              </div>
              <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-muted)]">
                {reviewedSet.size}/{CRITICAL_WATCHPOINTS.length} reviewed
              </span>
            </div>

            {/* Postscript 41-Intervention Pre-Boss Gate summary */}
            <div
              className={`mb-3.5 flex flex-col gap-2.5 p-3.5 ${
                gateCleared ? 'woff-callout-emerald' : 'woff-callout-prism woff-cutoff-active'
              }`}
            >
              <div className="flex items-start gap-2.5">
                {gateCleared ? (
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
                    aria-hidden="true"
                  />
                ) : (
                  <ShieldAlert
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                    aria-hidden="true"
                  />
                )}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h3 className="font-storybook text-sm font-bold text-[var(--text-primary)]">
                      41-Intervention Pre-Boss Gate
                    </h3>
                    <span className="font-mono text-xs font-medium tabular-nums text-[var(--text-secondary)]">
                      {summary.baseInterventionsDone}/{BASE_INTERVENTION_COUNT} Base
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
                    {gateCleared
                      ? 'All 41 Base Intervention Quests are cleared — EX Dungeons A, B, and C open immediately after Operation Salvation.'
                      : 'Finish all 41 Base Interventions (82 Arma Gems) before telling Serafie “Yes” for Operation Salvation so EX Dungeons A, B, and C open without re-fighting the final boss.'}
                  </p>
                  <StarlightPrismProgress
                    value={summary.baseInterventionsDone}
                    max={BASE_INTERVENTION_COUNT}
                    ariaLabel="Base Intervention Quests cleared toward the 41-quest gate"
                    tone={gateCleared ? 'mint' : 'gold'}
                    size="sm"
                    className="mt-1.5"
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigateView('quests')}
                className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1.5 self-start px-3 py-1.5 text-xs font-semibold"
              >
                <SerafieScrollIcon className="h-4 w-4 shrink-0" />
                <span>Open Interventions</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2.5">
              {CRITICAL_WATCHPOINTS.map((wp) => {
                const reviewed = reviewedSet.has(wp.id);
                const severityBadge =
                  wp.recoveryStatus === 'permanent'
                    ? 'woff-badge-rose'
                    : wp.severity === 'high' || wp.severity === 'medium'
                      ? 'woff-badge-prism'
                      : 'woff-badge-muted';
                return (
                  <div
                    key={wp.id}
                    className={`rounded-xl border border-[var(--border-subtle)] p-3 transition-colors ${
                      reviewed ? 'bg-[var(--bg-inset)] opacity-85' : 'bg-[var(--bg-elevated)]'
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
                            className={`${severityBadge} rounded-md px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider`}
                          >
                            {wp.severity === 'high'
                              ? 'Priority'
                              : wp.severity === 'medium'
                                ? 'Watchpoint'
                                : 'Reassurance'}
                          </span>
                          <span
                            className={`${RECOVERY_BADGE_META[wp.recoveryStatus].badgeClass} rounded-md px-1.5 py-0.5 text-[11px] font-medium`}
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
      <section className="woff-folio p-5 sm:p-6">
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
