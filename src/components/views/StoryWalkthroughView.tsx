import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  Compass,
  Eye,
  EyeOff,
  Focus,
  Gamepad2,
  Smartphone,
  Sparkles,
  Swords,
} from 'lucide-react';
import {
  GrymoireStorybookIcon,
  MirageTotemIcon,
  TreasureChestIcon,
} from '../ui/GameIcons';
import {
  getPlaystyleStepIds,
  getPlaystyleTrackableSet,
  isStepInPlaystyle,
  STORY_WATCHPOINT_IDS,
} from '../../data/progressIds';
import { getProgressLabel } from '../../data/progressLabels';
import { STORY_WALKTHROUGH } from '../../data/storyWalkthrough';
import { PRE_CUTOFF_GATES } from '../../data/volumeMeta';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { useWakeLock } from '../../hooks/useWakeLock';
import {
  evaluatePreCutoffGate,
  getNextUncheckedCutoff,
  RECOVERY_BADGE_META,
  resolveCurrentStepId,
  type EvaluatedPreCutoffGate,
} from '../../lib/companion';
import { cleanSpoilerText, safeTitle } from '../../lib/spoiler';
import { ALL_SCOPES, parseRouteBookmark } from '../../lib/storage';
import type {
  GuidePlatform,
  PlaystyleMode,
  ScopeTag,
  WalkthroughStep,
} from '../../types/guide';
import { StarlightPrismProgress } from '../svg/StarlightPrismProgress';
import { BossQuickCard } from '../ui/BossQuickCard';
import { PlaystyleModeSelector } from '../ui/PlaystyleModeSelector';
import { PreCutoffGateCard } from '../ui/PreCutoffGateCard';
import { ScopeFilterBar } from '../ui/scopeFilter';
import { matchesScope } from '../ui/scopeUtils';
import { ScratchpadBox } from '../ui/ScratchpadBox';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';
import { scheduleAnchorFocus, type NavigationRequest } from '../ui/tabListNav';
import { WoffCheckbox } from '../ui/WoffCheckbox';
import {
  ACHIEVEMENT_BY_ID,
  CHAMPION_BY_ID,
  CHEST_AREA_BY_ID,
  COLISEUM_BY_ID,
  INTERVENTION_BY_ID,
  MINIGAME_BY_ID,
  MINIVENTURE_BY_ID,
  MIRAGE_BY_ID,
  MURKRIFT_BY_ID,
  SECRET_AREA_BY_ID,
  SWITCH_BY_ID,
} from './catalogMaps';
import {
  AchievementDossierBody,
  ChampionDossierBody,
  ChestAreaDossierBody,
  ColiseumBoutDossierBody,
  DungeonPuzzleGuideBody,
  InterventionDossierBody,
  MinigameDossierBody,
  MiniventureDossierBody,
  MirageDossierBody,
  MurkriftDossierBody,
  PuzzleSwitchDossierBody,
  SecretAreaDossierBody,
  WalkthroughFieldNotesBody,
  WalkthroughShopUnlockDossier,
} from './entryBodies';

interface StoryWalkthroughViewProps {
  pendingNav: NavigationRequest | null;
  onConsumeNav: () => void;
}

const STEP_KIND_LABEL: Record<WalkthroughStep['kind'], { text: string; badge: string }> = {
  story: { text: 'Story', badge: 'woff-badge-royal' },
  boss: { text: 'Boss Battle', badge: 'woff-badge-prism' },
  watchpoint: { text: 'Watchpoint', badge: 'woff-badge-rose' },
  postscript: { text: 'Postscript', badge: 'woff-badge-prism' },
  'ex-dungeon': { text: 'EX Dungeon', badge: 'woff-badge-emerald' },
  maxima: { text: 'Maxima Endgame', badge: 'woff-badge-royal' },
};

const PERMANENT_WATCHPOINT_SET: Readonly<Record<string, true>> = Object.fromEntries(
  STORY_WATCHPOINT_IDS.map((id) => [id, true as const]),
);

const ALL_STEPS_FLAT: readonly WalkthroughStep[] = STORY_WALKTHROUGH.flatMap((v) => v.steps);
const STEP_BY_ID: ReadonlyMap<string, WalkthroughStep> = new Map(
  ALL_STEPS_FLAT.map((s) => [s.id, s]),
);

function getLinkedTrackableIds(
  step: WalkthroughStep,
  platform: GuidePlatform,
  playstyle: PlaystyleMode,
): string[] {
  const playstyleSet = getPlaystyleTrackableSet(playstyle, platform);
  const platformAchievementIds = (step.linkedAchievementIds ?? []).filter((id) =>
    ACHIEVEMENT_BY_ID.get(id)?.platforms.includes(platform),
  );
  const raw = [
    ...(step.linkedChestAreaIds ?? []),
    ...(step.linkedInterventionIds ?? []),
    ...(step.linkedMiniventureIds ?? []),
    ...(step.linkedMurkriftIds ?? []),
    ...(step.linkedSecretAreaIds ?? []),
    ...(step.linkedSwitchIds ?? []),
    ...(step.linkedChampionIds ?? []),
    ...(step.linkedColiseumIds ?? []),
    ...platformAchievementIds,
  ];
  if (playstyle === '100%') return raw;
  return raw.filter(
    (id) =>
      Object.prototype.hasOwnProperty.call(playstyleSet, id) ||
      Object.prototype.hasOwnProperty.call(PERMANENT_WATCHPOINT_SET, id),
  );
}

export function StoryWalkthroughView({
  pendingNav,
  onConsumeNav,
}: StoryWalkthroughViewProps) {
  const {
    state,
    playstyle,
    focusMode,
    isChecked,
    toggleChecked,
    setPlaystyle,
    setFocusMode,
    setActiveVolume,
    setRouteBookmark,
    setHideCompleted,
    toggleScope,
    updatePreferences,
  } = useGuideProgress();

  const wakeLock = useWakeLock();

  const [showFilteredSteps, setShowFilteredSteps] = useState(false);
  const [showOptionalPlaystyleSteps, setShowOptionalPlaystyleSteps] = useState(false);
  const [expandedStepFilteredItems, setExpandedStepFilteredItems] = useState<
    Record<string, boolean>
  >({});
  const [expandedStepOptionalItems, setExpandedStepOptionalItems] = useState<
    Record<string, boolean>
  >({});
  const [focusStepOverrideId, setFocusStepOverrideId] = useState<string | null>(null);
  const cancelJumpRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    return () => {
      cancelJumpRef.current?.();
      cancelJumpRef.current = null;
    };
  }, []);

  const activeVolumeNum = state.preferences.activeVolume;
  const activeVolume = useMemo(
    () =>
      STORY_WALKTHROUGH.find((v) => v.volume === activeVolumeNum) ?? STORY_WALKTHROUGH[0]!,
    [activeVolumeNum],
  );

  const manualBookmark = useMemo(
    () => parseRouteBookmark(state.preferences.routeBookmark),
    [state.preferences.routeBookmark],
  );

  // Sync incoming navigation requests (volume jumps, watchpoint jumps, CommandPalette step jumps)
  useEffect(() => {
    if (!pendingNav || pendingNav.view !== 'walkthrough') return;

    let targetVol = pendingNav.volume;
    if (!targetVol && pendingNav.anchorId) {
      if (pendingNav.anchorId.startsWith('vol-')) {
        const parsed = Number(pendingNav.anchorId.slice(4));
        if (parsed >= 1 && parsed <= STORY_WALKTHROUGH.length) targetVol = parsed;
      } else {
        const foundVol = STORY_WALKTHROUGH.find((v) =>
          v.steps.some((s) => s.id === pendingNav.anchorId),
        );
        if (foundVol) targetVol = foundVol.volume;
      }
    }

    if (targetVol && targetVol !== activeVolumeNum) {
      setActiveVolume(targetVol);
    }

    if (pendingNav.anchorId) {
      if (STEP_BY_ID.has(pendingNav.anchorId)) {
        setFocusStepOverrideId(pendingNav.anchorId);
      }
      if (state.preferences.hideCompleted) {
        setHideCompleted(false);
      }
      setShowFilteredSteps(true);
      setShowOptionalPlaystyleSteps(true);
      return scheduleAnchorFocus(pendingNav.anchorId, onConsumeNav, {
        fallbackId: `vol-${targetVol ?? activeVolumeNum}`,
      });
    }

    onConsumeNav();
  }, [
    pendingNav,
    activeVolumeNum,
    setActiveVolume,
    state.preferences.hideCompleted,
    setHideCompleted,
    onConsumeNav,
  ]);

  const activeScopes = state.preferences.activeScopes;
  const hideCompleted = state.preferences.hideCompleted;
  const platform = state.preferences.platform;
  const spoilerSafe = state.preferences.spoilerSafe;

  const playstyleTrackableSet = useMemo(
    () => getPlaystyleTrackableSet(playstyle, platform),
    [playstyle, platform],
  );

  const gatesByStepId = useMemo(() => {
    const map = new Map<
      string,
      {
        before: EvaluatedPreCutoffGate[];
        after: EvaluatedPreCutoffGate[];
      }
    >();
    for (const gate of PRE_CUTOFF_GATES) {
      const evaluated = evaluatePreCutoffGate(gate, state.checked, playstyle, platform);
      if (evaluated.totalCount === 0) continue;
      let bucket = map.get(gate.stepId);
      if (!bucket) {
        bucket = { before: [], after: [] };
        map.set(gate.stepId, bucket);
      }
      bucket[gate.position].push(evaluated);
    }
    return map;
  }, [state.checked, playstyle, platform]);

  const nextCutoff = useMemo(
    () => getNextUncheckedCutoff(state.checked, playstyle, platform),
    [state.checked, playstyle, platform],
  );

  const getGateItemLabel = useCallback(
    (id: string) => getProgressLabel(id, spoilerSafe),
    [spoilerSafe],
  );

  // Ordered steps for Focus / Current Step companion navigation
  const focusSequenceIds = useMemo(
    () => getPlaystyleStepIds(playstyle, platform),
    [playstyle, platform],
  );

  const defaultFocusStepId = useMemo(
    () => resolveCurrentStepId(state.checked, state.preferences.routeBookmark, playstyle, platform),
    [state.checked, state.preferences.routeBookmark, playstyle, platform],
  );

  const activeFocusStepId =
    focusStepOverrideId && STEP_BY_ID.has(focusStepOverrideId)
      ? focusStepOverrideId
      : defaultFocusStepId;

  const focusedStep = STEP_BY_ID.get(activeFocusStepId) ?? STORY_WALKTHROUGH[0]!.steps[0]!;
  const focusedSequenceIndex = focusSequenceIds.indexOf(focusedStep.id);
  const effectiveSequence =
    focusedSequenceIndex >= 0
      ? focusSequenceIds
      : ALL_STEPS_FLAT.map((s) => s.id);
  const effectiveFocusIndex =
    focusedSequenceIndex >= 0
      ? focusedSequenceIndex
      : effectiveSequence.indexOf(focusedStep.id);

  const navigateFocusToStep = useCallback(
    (targetStepId: string) => {
      const target = STEP_BY_ID.get(targetStepId);
      if (!target) return;
      setFocusStepOverrideId(target.id);
      if (target.volume !== activeVolumeNum) {
        setActiveVolume(target.volume);
      }
      cancelJumpRef.current?.();
      cancelJumpRef.current = scheduleAnchorFocus('woff-focus-companion-bar', () => {
        cancelJumpRef.current = null;
      });
    },
    [activeVolumeNum, setActiveVolume],
  );

  const handleSelectVolume = useCallback(
    (volNum: number) => {
      setActiveVolume(volNum);
      if (focusMode) {
        const targetVol = STORY_WALKTHROUGH.find((v) => v.volume === volNum);
        const firstInVol =
          targetVol?.steps.find((s) => !isChecked(s.id)) ?? targetVol?.steps[0];
        if (firstInVol) {
          setFocusStepOverrideId(firstInVol.id);
        }
      }
    },
    [setActiveVolume, focusMode, isChecked],
  );

  const handleCompleteAndAdvance = useCallback(() => {
    if (!isChecked(focusedStep.id)) {
      toggleChecked(focusedStep.id);
    }
    const nextId = effectiveSequence[effectiveFocusIndex + 1];
    if (nextId) {
      navigateFocusToStep(nextId);
    }
  }, [
    focusedStep.id,
    isChecked,
    toggleChecked,
    effectiveSequence,
    effectiveFocusIndex,
    navigateFocusToStep,
  ]);

  const {
    visibleSteps,
    playstyleOptionalSteps,
    scopeFoldedSteps,
    hiddenByCompletedCount,
  } = useMemo(() => {
    const shown: WalkthroughStep[] = [];
    const optionalForPlaystyle: WalkthroughStep[] = [];
    const foldedOutOfScope: WalkthroughStep[] = [];
    let completedHidden = 0;

    for (const step of activeVolume.steps) {
      const inPlaystyle = isStepInPlaystyle(step.id, playstyle, platform);
      const hasPermanentWatchpoint = step.recoveryStatus === 'permanent';

      // NEVER hide permanent watchpoints or Points of No Return even in Story / Casual mode.
      if (!inPlaystyle && !hasPermanentWatchpoint) {
        optionalForPlaystyle.push(step);
        continue;
      }

      const linkedTrackables = getLinkedTrackableIds(step, platform, playstyle);
      const stepDone = isChecked(step.id);
      const hasUncheckedLinked = linkedTrackables.some((id) => !isChecked(id));
      const fullyComplete = stepDone && !hasUncheckedLinked;

      // Filter Safety 1: hideCompleted NEVER hides a step if the step or ANY active linked trackable ID is unchecked.
      if (hideCompleted && fullyComplete) {
        completedHidden += 1;
        continue;
      }

      const inScope = matchesScope(step.tags, activeScopes);
      const hasInPlaceChestsOrMirages =
        (step.linkedChestAreaIds?.length ?? 0) > 0 || (step.linkedMirageIds?.length ?? 0) > 0;

      // Filter Safety 2: scope filter NEVER drops unchecked tasks or in-place chests/mirages.
      if (!inScope && fullyComplete && !hasInPlaceChestsOrMirages) {
        foldedOutOfScope.push(step);
      } else {
        shown.push(step);
      }
    }

    return {
      visibleSteps: shown,
      playstyleOptionalSteps: optionalForPlaystyle,
      scopeFoldedSteps: foldedOutOfScope,
      hiddenByCompletedCount: completedHidden,
    };
  }, [activeVolume.steps, activeScopes, hideCompleted, isChecked, platform, playstyle]);

  const handleJumpToStep = useCallback(
    (stepId: string) => {
      if (focusMode) {
        navigateFocusToStep(stepId);
        return;
      }
      const isVisible = visibleSteps.some((s) => s.id === stepId);
      const isOptional = playstyleOptionalSteps.some((s) => s.id === stepId);
      const isFolded = scopeFoldedSteps.some((s) => s.id === stepId);
      if (!isVisible && !isFolded && !isOptional && hideCompleted) {
        setHideCompleted(false);
      }
      if (isFolded && !showFilteredSteps) {
        setShowFilteredSteps(true);
      }
      if (isOptional && !showOptionalPlaystyleSteps) {
        setShowOptionalPlaystyleSteps(true);
      }
      cancelJumpRef.current?.();
      cancelJumpRef.current = scheduleAnchorFocus(stepId, () => {
        cancelJumpRef.current = null;
      });
    },
    [
      focusMode,
      navigateFocusToStep,
      visibleSteps,
      playstyleOptionalSteps,
      scopeFoldedSteps,
      hideCompleted,
      setHideCompleted,
      showFilteredSteps,
      showOptionalPlaystyleSteps,
    ],
  );

  const volumeDoneCount = useMemo(
    () => activeVolume.steps.filter((s) => isChecked(s.id)).length,
    [activeVolume.steps, isChecked],
  );

  const renderStepCard = (step: WalkthroughStep) => {
    const checked = isChecked(step.id);
    const isBookmarked =
      manualBookmark?.volume === activeVolume.volume && manualBookmark?.stepId === step.id;
    const kindMeta = STEP_KIND_LABEL[step.kind];

    const linkedChests = (step.linkedChestAreaIds ?? [])
      .map((id) => CHEST_AREA_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedInterventions = (step.linkedInterventionIds ?? [])
      .map((id) => INTERVENTION_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedMiniventures = (step.linkedMiniventureIds ?? [])
      .map((id) => MINIVENTURE_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedMurkrifts = (step.linkedMurkriftIds ?? [])
      .map((id) => MURKRIFT_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedSecrets = (step.linkedSecretAreaIds ?? [])
      .map((id) => SECRET_AREA_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedSwitches = (step.linkedSwitchIds ?? [])
      .map((id) => SWITCH_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedChampions = (step.linkedChampionIds ?? [])
      .map((id) => CHAMPION_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedColiseum = (step.linkedColiseumIds ?? [])
      .map((id) => COLISEUM_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedMinigames = (step.linkedMinigameIds ?? [])
      .map((id) => MINIGAME_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));
    const linkedPuzzleAreas = linkedChests.filter(
      (area) => area.puzzleSolution && area.puzzleSolution.length > 0,
    );
    const linkedAchievements = (step.linkedAchievementIds ?? [])
      .map((id) => ACHIEVEMENT_BY_ID.get(id))
      .filter(
        (x): x is NonNullable<typeof x> => x !== undefined && x.platforms.includes(platform),
      );
    const linkedMirages = (step.linkedMirageIds ?? [])
      .map((id) => MIRAGE_BY_ID.get(id))
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    // Partition linked dossiers by active Playstyle Mode + Scope Filter.
    // NEVER hide permanent watchpoints (int-27 / chest-28) even in Story / Casual mode!
    const partitionTrackables = <T extends { id: string; tags: ScopeTag[] }>(
      items: T[],
      keepInStoryIfWatchpoint = false,
    ) => {
      const keep: T[] = [];
      const optionalPlaystyle: T[] = [];
      const foldedScope: T[] = [];
      for (const item of items) {
        const isPermanent = Object.prototype.hasOwnProperty.call(
          PERMANENT_WATCHPOINT_SET,
          item.id,
        );
        const inPlaystyle =
          playstyle === '100%' ||
          isPermanent ||
          (keepInStoryIfWatchpoint && item.tags.includes('watchpoint')) ||
          Object.prototype.hasOwnProperty.call(playstyleTrackableSet, item.id);
        if (!inPlaystyle) {
          optionalPlaystyle.push(item);
          continue;
        }
        const done = isChecked(item.id);
        if (done && !matchesScope(item.tags, activeScopes)) {
          foldedScope.push(item);
        } else {
          keep.push(item);
        }
      }
      return { keep, optionalPlaystyle, foldedScope };
    };

    const chestsPart = partitionTrackables(linkedChests, true);
    const ints = partitionTrackables(linkedInterventions);
    const minis = partitionTrackables(linkedMiniventures);
    const murks = partitionTrackables(linkedMurkrifts);
    const secs = partitionTrackables(linkedSecrets);
    const sws = partitionTrackables(linkedSwitches, true);
    const champs = partitionTrackables(linkedChampions);
    const cols = partitionTrackables(linkedColiseum);
    const achs = partitionTrackables(linkedAchievements);

    const optionalPlaystyleCount =
      chestsPart.optionalPlaystyle.length +
      ints.optionalPlaystyle.length +
      minis.optionalPlaystyle.length +
      murks.optionalPlaystyle.length +
      secs.optionalPlaystyle.length +
      sws.optionalPlaystyle.length +
      champs.optionalPlaystyle.length +
      cols.optionalPlaystyle.length +
      achs.optionalPlaystyle.length;

    const foldedItemCount =
      chestsPart.foldedScope.length +
      ints.foldedScope.length +
      minis.foldedScope.length +
      murks.foldedScope.length +
      secs.foldedScope.length +
      sws.foldedScope.length +
      champs.foldedScope.length +
      cols.foldedScope.length +
      achs.foldedScope.length;

    const showFoldedForStep = Boolean(expandedStepFilteredItems[step.id]);
    const showOptionalForStep = Boolean(expandedStepOptionalItems[step.id]);

    const selectVisible = <T extends { id: string; tags: ScopeTag[] }>(
      part: { keep: T[]; optionalPlaystyle: T[]; foldedScope: T[] },
    ): T[] => [
      ...part.keep,
      ...(showFoldedForStep ? part.foldedScope : []),
      ...(showOptionalForStep ? part.optionalPlaystyle : []),
    ];

    const visibleChests = selectVisible(chestsPart);
    const visibleInts = selectVisible(ints);
    const visibleMinis = selectVisible(minis);
    const visibleMurks = selectVisible(murks);
    const visibleSecs = selectVisible(secs);
    const visibleSwitches = selectVisible(sws);
    const visibleChamps = selectVisible(champs);
    const visibleColiseum = selectVisible(cols);
    const visibleAchs = selectVisible(achs);

    const hasInlineDossiers =
      visibleChests.length > 0 ||
      visibleInts.length > 0 ||
      visibleMinis.length > 0 ||
      visibleMurks.length > 0 ||
      visibleSecs.length > 0 ||
      visibleSwitches.length > 0 ||
      visibleChamps.length > 0 ||
      visibleColiseum.length > 0 ||
      linkedMinigames.length > 0 ||
      visibleAchs.length > 0 ||
      linkedMirages.length > 0 ||
      foldedItemCount > 0 ||
      optionalPlaystyleCount > 0;

    return (
      <article
        key={step.id}
        id={step.id}
        className={`woff-folio p-4 sm:p-5 ${checked ? 'opacity-90' : ''}`}
      >
        <div className="flex items-start gap-2.5 sm:gap-3">
          {/* Step checkbox NEVER clobbers manual routeBookmark */}
          <WoffCheckbox
            checked={checked}
            onChange={() => toggleChecked(step.id)}
            ariaLabel={`Mark walkthrough step complete: ${safeTitle(step.title, step.safeTitle, spoilerSafe)}`}
          />

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span
                    className={`${kindMeta.badge} rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider`}
                  >
                    {kindMeta.text}
                  </span>
                  <span className="woff-badge-muted rounded-md px-2 py-0.5 text-[11px] font-semibold">
                    {step.chapterLabel}
                  </span>
                  <span className="text-xs font-medium text-[var(--text-muted)]">
                    {step.region}
                  </span>
                  {step.chestCount !== undefined && step.chestCount > 0 && (
                    <span className="woff-badge-prism rounded-md px-2 py-0.5 text-[11px] font-bold">
                      {step.chestCount} {step.chestCount === 1 ? 'Chest' : 'Chests'}
                    </span>
                  )}
                  {step.recoveryStatus && (
                    <span
                      className={`${RECOVERY_BADGE_META[step.recoveryStatus].badgeClass} rounded-md px-2 py-0.5 text-[11px] font-bold`}
                    >
                      {step.recoveryLabel ?? RECOVERY_BADGE_META[step.recoveryStatus].shortLabel}
                    </span>
                  )}
                </div>
                <h3 className="font-storybook text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  <SpoilerRevealTitle
                    safeText={step.safeTitle ?? step.title}
                    realText={step.title}
                    itemLabel={step.chapterLabel}
                  />
                </h3>
              </div>

              <button
                type="button"
                aria-pressed={isBookmarked}
                aria-label={`Bookmark step: ${safeTitle(step.title, step.safeTitle, spoilerSafe)}`}
                onClick={() =>
                  setRouteBookmark(
                    isBookmarked ? '' : `vol-${activeVolume.volume}:${step.id}`,
                  )
                }
                className={`woff-touch inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors ${
                  isBookmarked
                    ? 'woff-btn-active'
                    : 'woff-btn-ghost text-[var(--text-secondary)]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span aria-hidden="true">{isBookmarked ? 'Pinned' : 'Bookmark'}</span>
              </button>
            </div>

            {step.watchpointNote && (
              <div className="woff-callout-rose flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)] sm:text-sm">
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
                  aria-hidden="true"
                />
                <p className="font-medium">
                  <SpoilerText text={step.watchpointNote} />
                </p>
              </div>
            )}

            {/* Compact Mid-Combat Boss Quick-Cards (100% Spoiler-Safe) */}
            {step.bossQuickCards && step.bossQuickCards.length > 0 && (
              <div className="space-y-2.5">
                {step.bossQuickCards.map((card) => (
                  <BossQuickCard key={card.boss} card={card} />
                ))}
              </div>
            )}

            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              <SpoilerText text={step.details} />
            </p>

            {/* GameFAQs-Grade Inline Field / Encounter / Rule Notes */}
            {step.fieldNotes && step.fieldNotes.length > 0 && (
              <WalkthroughFieldNotesBody notes={step.fieldNotes} />
            )}

            {/* Inline New Shop Stock & Recommended Buys (Zero Tab Redirects!) */}
            {step.shopUnlocks && step.shopUnlocks.length > 0 && (
              <div className="space-y-2">
                {step.shopUnlocks.map((unlock) => (
                  <WalkthroughShopUnlockDossier
                    key={`${step.id}-${unlock.shopId}-${unlock.shopName}`}
                    unlock={unlock}
                  />
                ))}
              </div>
            )}

            {step.supportAbilities && step.supportAbilities.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  Field Support Abilities:
                </span>
                {step.supportAbilities.map((ab) => (
                  <span
                    key={ab}
                    className="woff-badge-emerald rounded-md px-2 py-0.5 text-xs font-semibold"
                  >
                    {ab}
                  </span>
                ))}
              </div>
            )}

            {linkedPuzzleAreas.map((puzzleArea) => (
              <details
                key={`puzzle-${puzzleArea.id}`}
                className="woff-details woff-callout-royal group p-3"
              >
                <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 font-storybook text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    <Compass
                      className="h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
                      aria-hidden="true"
                    />
                    <span>
                      Step-by-Step Dungeon &amp; Puzzle Route: {puzzleArea.area}
                    </span>
                    <span className="woff-badge-prism rounded px-1.5 py-0.5 font-sans text-[10px] font-bold">
                      {puzzleArea.puzzleSolution?.length ?? 0}{' '}
                      {(puzzleArea.puzzleSolution?.length ?? 0) === 1 ? 'Phase' : 'Phases'}
                    </span>
                  </span>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <div className="woff-stitch-t mt-2.5 pt-2.5">
                  <DungeonPuzzleGuideBody sections={puzzleArea.puzzleSolution ?? []} />
                </div>
              </details>
            ))}

            {step.tactics && step.tactics.length > 0 && (
              <div className="woff-inset space-y-1.5 p-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-prism-strong)]">
                  Route Tips &amp; Tactics
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                  {step.tactics.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-royal)]"
                      />
                      <span>
                        <SpoilerText text={tip} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* ZERO-REDIRECT INLINE COLLAPSIBLE DOSSIERS */}
            {hasInlineDossiers && (
              <div className="woff-stitch-t space-y-2.5 pt-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  In-Place Milestones &amp; Dossiers (Expand Inline — Zero Redirects)
                </p>

                {/* Chest Areas */}
                {visibleChests.map((area) => (
                  <div
                    key={area.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(area.id)}
                      onChange={() => toggleChecked(area.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark all ${area.chestCount} chests cleared in ${area.area}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <TreasureChestIcon className="h-4 w-4 shrink-0" />
                          <span>
                            Treasure Chests: {area.area} ({area.chestCount})
                          </span>
                          {area.jiantRequired && (
                            <span className="woff-badge-royal rounded px-1.5 py-0.5 text-[10px]">
                              Jiant
                            </span>
                          )}
                          {area.mimicCount > 0 && (
                            <span className="woff-badge-rose rounded px-1.5 py-0.5 text-[10px]">
                              {area.mimicCount} Mimic{area.mimicCount > 1 ? 's' : ''}
                            </span>
                          )}
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <ChestAreaDossierBody area={area} includePuzzleGuide={false} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Intervention Quests */}
                {visibleInts.map((quest) => (
                  <div
                    key={quest.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(quest.id)}
                      onChange={() => toggleChecked(quest.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark Intervention Quest #${quest.number} cleared: ${quest.title}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Compass
                            className="h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            Intervention #{quest.number}: <SpoilerText text={quest.title} />
                          </span>
                          {!quest.repeatable && (
                            <span className="woff-badge-rose rounded px-1.5 py-0.5 text-[10px]">
                              Non-Repeatable
                            </span>
                          )}
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <InterventionDossierBody quest={quest} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Miniventures */}
                {visibleMinis.map((mini) => (
                  <div
                    key={mini.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(mini.id)}
                      onChange={() => toggleChecked(mini.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark Miniventure #${mini.number} cleared: ${mini.title}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Sparkles
                            className="h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            Miniventure #{mini.number}: <SpoilerText text={mini.title} /> (
                            {mini.town})
                          </span>
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <MiniventureDossierBody mini={mini} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Murkrifts */}
                {visibleMurks.map((murk) => (
                  <div
                    key={murk.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(murk.id)}
                      onChange={() => toggleChecked(murk.id)}
                      ariaLabel={`Mark Murkrift #${murk.number} cleared: ${safeTitle(murk.name, murk.spoilerSafeName, spoilerSafe)}`}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Swords
                            className="h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            Murkrift:{' '}
                            <SpoilerText
                              safeText={murk.spoilerSafeName ?? murk.name}
                              realText={murk.name}
                            />{' '}
                            (Lv. {murk.recommendedLevel})
                          </span>
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <MurkriftDossierBody murk={murk} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Secret Areas */}
                {visibleSecs.map((sec) => (
                  <div
                    key={sec.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(sec.id)}
                      onChange={() => toggleChecked(sec.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark Secret Area discovered: ${sec.dungeon} — ${sec.secretAreaName}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Compass
                            className="h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            Secret Area: {sec.dungeon} — <SpoilerText text={sec.secretAreaName} />
                          </span>
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <SecretAreaDossierBody secret={sec} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Puzzle Switches & Airship Seals */}
                {visibleSwitches.map((sw) => (
                  <div
                    key={sw.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(sw.id)}
                      onChange={() => toggleChecked(sw.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark ${sw.scope} #${sw.number} solved: ${sw.location}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Compass
                            className="h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            {sw.scope === 'Maxima Airship Seal' ? 'Airship Seal' : 'Puzzle Switch'}:{' '}
                            <SpoilerText text={sw.location} />
                          </span>
                          <span className="woff-badge-rose rounded px-1.5 py-0.5 text-[10px]">
                            Wt {sw.minWeight}+ · {sw.element} {sw.minResistance}+
                          </span>
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <PuzzleSwitchDossierBody sw={sw} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Champions */}
                {visibleChamps.map((champ) => (
                  <div
                    key={champ.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(champ.id)}
                      onChange={() => toggleChecked(champ.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark Champion obtained: ${champ.name}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Award
                            className="h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            Champion: {champ.name} ({champ.gameOrigin})
                          </span>
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <ChampionDossierBody champion={champ} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Coliseum Checkpoints */}
                {visibleColiseum.map((bout) => (
                  <div
                    key={bout.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(bout.id)}
                      onChange={() => toggleChecked(bout.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark Coliseum bout #${bout.number} cleared: ${bout.boutName}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Swords
                            className="h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            Coliseum #{bout.number}: <SpoilerText text={bout.boutName} />
                          </span>
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <ColiseumBoutDossierBody bout={bout} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Trophy Minigame Strategies */}
                {linkedMinigames.map((mg) => (
                  <details
                    key={mg.id}
                    className="woff-details group rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5"
                  >
                    <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-1.5 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      <span className="inline-flex flex-wrap items-center gap-1.5">
                        <Gamepad2
                          className="h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
                          aria-hidden="true"
                        />
                        <span>Minigame Trophy Guide: {mg.name}</span>
                        <span className="woff-badge-prism rounded px-1.5 py-0.5 text-[10px] font-bold">
                          {mg.release}
                        </span>
                      </span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="mt-2 border-t border-[var(--border-subtle)] px-1.5 pb-1 pt-2.5">
                      <MinigameDossierBody minigame={mg} />
                    </div>
                  </details>
                ))}

                {/* Achievements */}
                {visibleAchs.map((ach) => (
                  <div
                    key={ach.id}
                    className="flex items-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2"
                  >
                    <WoffCheckbox
                      checked={isChecked(ach.id)}
                      onChange={() => toggleChecked(ach.id)}
                      ariaLabel={cleanSpoilerText(
                        `Mark achievement earned: ${ach.name}`,
                        spoilerSafe,
                      )}
                    />
                    <details className="woff-details group min-w-0 flex-1">
                      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1.5 py-2 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                          <Award
                            className="h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
                            aria-hidden="true"
                          />
                          <span>
                            Trophy: {ach.name} ({ach.psGrade ?? 'Maxima'} · {ach.xboxGamerscore}G)
                          </span>
                        </span>
                        <ChevronDown
                          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-[var(--border-subtle)] px-2 pb-2 pt-2.5">
                        <AchievementDossierBody achievement={ach} />
                      </div>
                    </details>
                  </div>
                ))}

                {/* Linked Mirage Encounters (Always kept in place — never dropped by scope filter) */}
                {linkedMirages.length > 0 && (
                  <details className="woff-details group rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-2.5">
                    <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles
                          className="h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
                          aria-hidden="true"
                        />
                        <span>
                          Notable Mirage Encounters &amp; Prismtunities ({linkedMirages.length})
                        </span>
                      </span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <div className="mt-2.5 grid gap-2.5 border-t border-[var(--border-subtle)] pt-2.5">
                      {linkedMirages.map((mir) => {
                        const mirDone = isChecked(mir.id);
                        return (
                          <div
                            key={mir.id}
                            className={`rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-3 ${
                              mirDone ? 'opacity-85' : ''
                            }`}
                          >
                            <div className="flex items-start gap-2">
                              <WoffCheckbox
                                checked={mirDone}
                                onChange={() => toggleChecked(mir.id)}
                                ariaLabel={`Mark Mirage imprismed / highlighted: #${mir.manualNumber} ${safeTitle(mir.name, mir.spoilerSafeName, spoilerSafe)}`}
                              />
                              <div className="min-w-0 flex-1">
                                <h4 className="mb-1.5 font-storybook text-sm font-bold text-[var(--text-primary)]">
                                  <SpoilerRevealTitle
                                    safeText={mir.spoilerSafeName ?? mir.name}
                                    realText={mir.name}
                                    itemLabel={`Mirage #${mir.manualNumber}`}
                                  />
                                </h4>
                                <MirageDossierBody mirage={mir} />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </details>
                )}

                <div className="flex flex-wrap items-center gap-2">
                  {optionalPlaystyleCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedStepOptionalItems((prev) => ({
                          ...prev,
                          [step.id]: !prev[step.id],
                        }))
                      }
                      className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {showOptionalForStep ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Hide {optionalPlaystyleCount} optional{' '}
                            {playstyle === 'story' ? 'Platinum / 100%' : 'Maxima / DLC'}{' '}
                            {optionalPlaystyleCount === 1 ? 'task' : 'tasks'}
                          </span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Show {optionalPlaystyleCount} optional{' '}
                            {playstyle === 'story' ? 'Platinum / 100%' : 'Maxima / DLC'}{' '}
                            {optionalPlaystyleCount === 1 ? 'task' : 'tasks'}
                          </span>
                        </>
                      )}
                    </button>
                  )}

                  {foldedItemCount > 0 && (
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedStepFilteredItems((prev) => ({
                          ...prev,
                          [step.id]: !prev[step.id],
                        }))
                      }
                      className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
                    >
                      {showFoldedForStep ? (
                        <>
                          <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Hide {foldedItemCount} scope-filtered items</span>
                        </>
                      ) : (
                        <>
                          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>
                            Show {foldedItemCount} scope-filtered{' '}
                            {foldedItemCount === 1 ? 'item' : 'items'}
                          </span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </article>
    );
  };

  const renderStepWithGates = (step: WalkthroughStep) => {
    const stepGates = gatesByStepId.get(step.id);
    return (
      <div key={step.id} className="space-y-4">
        {stepGates?.before.map((evaluated) => (
          <PreCutoffGateCard
            key={evaluated.gate.id}
            evaluated={evaluated}
            onToggleChecked={toggleChecked}
            getItemLabel={getGateItemLabel}
          />
        ))}
        {renderStepCard(step)}
        {stepGates?.after.map((evaluated) => (
          <PreCutoffGateCard
            key={evaluated.gate.id}
            evaluated={evaluated}
            onToggleChecked={toggleChecked}
            getItemLabel={getGateItemLabel}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-6 xl:flex-row xl:items-start">
      {/* Wide-Desktop Sticky Left Volume & Chapter Index */}
      <aside
        aria-label="Volume and chapter index"
        className="hidden xl:sticky xl:top-[calc(var(--woff-header-height)+14px)] xl:block xl:w-56 xl:shrink-0"
      >
        <div className="woff-storybook-plaque p-4">
          <div className="mb-3 flex items-center gap-2">
            <GrymoireStorybookIcon className="h-5 w-5 shrink-0" />
            <h2 className="font-storybook text-base font-bold text-[var(--text-primary)]">
              Storybook Volumes
            </h2>
          </div>

          <nav className="space-y-1.5" aria-label="Storybook volumes">
            {STORY_WALKTHROUGH.map((vol) => {
              const done = vol.steps.filter((s) => isChecked(s.id)).length;
              const selected = vol.volume === activeVolume.volume;
              return (
                <button
                  key={vol.volume}
                  type="button"
                  aria-current={selected ? 'true' : undefined}
                  onClick={() => handleSelectVolume(vol.volume)}
                  className={`woff-touch block w-full rounded-lg border px-3 py-2 text-left transition-colors ${
                    selected
                      ? 'woff-btn-active'
                      : 'border-transparent bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:border-[var(--border-control)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span>{vol.shortLabel}</span>
                    <span className="tabular-nums">
                      {done}/{vol.steps.length}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[11px] text-[var(--text-muted)]">
                    {vol.chapterSpan}
                  </p>
                </button>
              );
            })}
          </nav>

          <div className="woff-stitch-t mt-4 pt-3">
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Steps in {activeVolume.shortLabel}
            </p>
            <ul className="max-h-[38vh] space-y-1 overflow-y-auto pr-1 text-xs">
              {activeVolume.steps.map((step) => (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => handleJumpToStep(step.id)}
                    className={`woff-touch flex w-full items-center rounded-md px-2.5 py-1.5 text-left transition-colors hover:bg-[var(--bg-inset)] ${
                      isChecked(step.id)
                        ? 'text-[var(--text-muted)] line-through'
                        : 'font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span>
                      <span className="font-semibold">{step.chapterLabel}:</span>{' '}
                      <SpoilerText
                        safeText={step.safeTitle ?? step.title}
                        realText={step.title}
                      />
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>

      {/* Main Walkthrough Column */}
      <div className="min-w-0 flex-1 space-y-5">
        {/* Compact Volume <select> below xl */}
        <div className="woff-folio p-3.5 xl:hidden">
          <label
            htmlFor="woff-mobile-volume-select"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[var(--accent-prism-strong)]"
          >
            Select Storybook Volume
          </label>
          <select
            id="woff-mobile-volume-select"
            value={activeVolume.volume}
            onChange={(e) => handleSelectVolume(Number(e.target.value))}
            className="woff-control woff-touch w-full px-3 py-2 text-sm font-semibold"
          >
            {STORY_WALKTHROUGH.map((vol) => {
              const done = vol.steps.filter((s) => isChecked(s.id)).length;
              return (
                <option key={vol.volume} value={vol.volume}>
                  {vol.shortLabel} ({vol.chapterSpan}) — {done}/{vol.steps.length} done
                </option>
              );
            })}
          </select>
        </div>

        {/* Active Volume Folio Header */}
        <section id={`vol-${activeVolume.volume}`} className="woff-storybook-plaque p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="woff-chapter-ribbon">
                  <MirageTotemIcon className="h-4 w-4 shrink-0" />
                  <span>{activeVolume.volumeCode}</span>
                </span>
                <span className="text-xs font-bold text-[var(--text-muted)]">
                  {activeVolume.chapterSpan} · {activeVolume.regions}
                </span>
              </div>
              <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
                <SpoilerRevealTitle
                  safeText={activeVolume.safeTitle}
                  realText={activeVolume.realTitle}
                  itemLabel={activeVolume.shortLabel}
                />
              </h2>
              <p className="text-sm text-[var(--text-secondary)]">
                <SpoilerText text={activeVolume.summary} />
              </p>
            </div>

            <div className="woff-inset shrink-0 px-3.5 py-2 text-right">
              <p className="font-mono text-xl font-medium tabular-nums text-[var(--accent-royal-strong)]">
                {volumeDoneCount}/{activeVolume.steps.length}
              </p>
              <p className="text-xs font-semibold text-[var(--text-muted)]">steps done</p>
            </div>
          </div>

          <StarlightPrismProgress
            value={volumeDoneCount}
            max={activeVolume.steps.length}
            ariaLabel={`${activeVolume.shortLabel} walkthrough progress`}
            tone={volumeDoneCount === activeVolume.steps.length ? 'mint' : 'sky'}
            className="mt-3.5"
          />

          {activeVolume.watchpointBanner && (
            <div className="woff-callout-rose mt-4 flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)] sm:text-sm">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
                aria-hidden="true"
              />
              <p className="font-medium">
                <SpoilerText text={activeVolume.watchpointBanner} />
              </p>
            </div>
          )}

          {/* Playstyle Mode + Couch/Phone Side-by-Side Companion Toolbar */}
          <div className="woff-stitch-t mt-4 space-y-3 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <PlaystyleModeSelector
                value={playstyle}
                onChange={setPlaystyle}
                variant="toolbar"
                ariaLabel="Walkthrough playstyle mode selector"
              />

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  aria-pressed={focusMode}
                  onClick={() => {
                    if (!focusMode) {
                      setFocusStepOverrideId(null);
                    }
                    setFocusMode(!focusMode);
                  }}
                  className={`woff-touch inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold ${
                    focusMode ? 'woff-btn-gold' : 'woff-btn-ghost'
                  }`}
                >
                  <Focus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{focusMode ? 'Focus Mode: ON' : 'Focus / Current Step'}</span>
                </button>

                <button
                  type="button"
                  aria-pressed={wakeLock.enabled}
                  disabled={!wakeLock.supported}
                  title={
                    wakeLock.supported
                      ? 'Keep your phone or tablet screen awake while playing side-by-side'
                      : 'Screen Wake Lock is not supported in this browser'
                  }
                  onClick={wakeLock.toggle}
                  className={`woff-touch inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-60 ${
                    wakeLock.active
                      ? 'woff-btn-active'
                      : wakeLock.enabled
                        ? 'woff-badge-prism'
                        : 'woff-btn-ghost'
                  }`}
                >
                  <Smartphone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>
                    {!wakeLock.supported
                      ? 'Screen Awake Unavailable'
                      : wakeLock.active
                        ? 'Screen Awake: ON'
                        : wakeLock.enabled
                          ? 'Screen Awake: Standby'
                          : 'Keep Screen Awake'}
                  </span>
                </button>
              </div>
            </div>

            {!focusMode && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    aria-pressed={hideCompleted}
                    onClick={() => setHideCompleted(!hideCompleted)}
                    className={`woff-touch inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-bold ${
                      hideCompleted ? 'woff-btn-active' : 'woff-btn-ghost'
                    }`}
                  >
                    {hideCompleted ? (
                      <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {hideCompleted
                        ? `Hiding Fully Cleared (${hiddenByCompletedCount} hidden)`
                        : 'Hide Fully Cleared Steps'}
                    </span>
                  </button>
                  <span className="text-xs text-[var(--text-muted)]">
                    Unchecked steps &amp; permanent watchpoints stay visible even when filtering.
                  </span>
                </div>

                <ScopeFilterBar
                  compact
                  activeScopes={activeScopes}
                  onToggleScope={toggleScope}
                  onResetScopes={() => updatePreferences({ activeScopes: [...ALL_SCOPES] })}
                />
              </>
            )}
          </div>
        </section>

        {/* Couch / Phone Focus Companion View vs. Full Volume List */}
        {focusMode ? (
          <div className="space-y-4">
            <section
              id="woff-focus-companion-bar"
              aria-label="Focus mode current step companion bar"
              className="woff-storybook-plaque space-y-3 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="woff-chapter-ribbon woff-chapter-ribbon-sky">
                    <Focus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Side-by-Side Companion</span>
                  </span>
                  <span className="woff-badge-muted rounded-full px-2.5 py-0.5 font-mono text-xs font-semibold tabular-nums">
                    Step {Math.max(1, effectiveFocusIndex + 1)} / {effectiveSequence.length}
                  </span>
                  <span className="text-xs font-bold text-[var(--text-muted)]">
                    Vol. {focusedStep.volume} · {focusedStep.chapterLabel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setFocusMode(false)}
                  className="woff-btn-ghost woff-touch px-3 py-1.5 text-xs font-bold"
                >
                  Show Full Volume
                </button>
              </div>

              {/* Live Next Missable / Watchpoint Cutoff Callout */}
              {nextCutoff ? (
                <div className="woff-callout-prism flex flex-col gap-2 p-3 text-xs sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-2">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-[var(--text-primary)]">
                        Next Watchpoint Cutoff: Vol. {nextCutoff.gate.volume} ·{' '}
                        <SpoilerText text={nextCutoff.gate.title} />
                      </p>
                      <p className="text-[var(--text-secondary)]">
                        {nextCutoff.remainingIds.length} unchecked{' '}
                        {nextCutoff.remainingIds.length === 1 ? 'item' : 'items'} left ·{' '}
                        {nextCutoff.gate.recoveryLabel}
                      </p>
                    </div>
                  </div>
                  {nextCutoff.gate.stepId !== focusedStep.id && (
                    <button
                      type="button"
                      onClick={() => navigateFocusToStep(nextCutoff.gate.stepId)}
                      className="woff-btn-ghost woff-touch shrink-0 px-3 py-1.5 text-xs font-bold"
                    >
                      Jump to Cutoff
                    </button>
                  )}
                </div>
              ) : (
                <div className="woff-callout-emerald flex items-center gap-2 p-3 text-xs font-bold text-[var(--text-primary)]">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
                    aria-hidden="true"
                  />
                  <span>All Pre-Cutoff Gates Safe to Advance!</span>
                </div>
              )}

              {/* Thumb-Friendly Companion Step Controls */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                <button
                  type="button"
                  disabled={effectiveFocusIndex <= 0}
                  onClick={() => {
                    const prevId = effectiveSequence[effectiveFocusIndex - 1];
                    if (prevId) navigateFocusToStep(prevId);
                  }}
                  className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold disabled:opacity-45 sm:text-sm"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Prev</span>
                </button>

                <button
                  type="button"
                  onClick={handleCompleteAndAdvance}
                  className="woff-btn-gold woff-touch col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 text-xs font-bold sm:col-span-1 sm:text-sm"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {effectiveFocusIndex < effectiveSequence.length - 1
                      ? 'Complete Step & Advance →'
                      : isChecked(focusedStep.id)
                        ? 'Final Step Cleared!'
                        : 'Complete Final Step'}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={effectiveFocusIndex >= effectiveSequence.length - 1}
                  onClick={() => {
                    const nextId = effectiveSequence[effectiveFocusIndex + 1];
                    if (nextId) navigateFocusToStep(nextId);
                  }}
                  className="woff-btn-ghost woff-touch col-span-2 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-bold disabled:opacity-45 sm:col-span-1 sm:text-sm"
                >
                  <span>Peek Next</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Isolated Current Step + Its Live Pre-Cutoff Gate(s) */}
            {renderStepWithGates(focusedStep)}

            {/* Bottom Thumb-Friendly Companion Bar */}
            <div className="woff-folio flex flex-wrap items-center justify-between gap-2 p-3">
              <button
                type="button"
                disabled={effectiveFocusIndex <= 0}
                onClick={() => {
                  const prevId = effectiveSequence[effectiveFocusIndex - 1];
                  if (prevId) navigateFocusToStep(prevId);
                }}
                className="woff-btn-ghost woff-touch inline-flex flex-1 items-center justify-center gap-1.5 px-4 py-3 text-sm font-bold disabled:opacity-45 sm:flex-none"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>← Prev</span>
              </button>

              <button
                type="button"
                onClick={handleCompleteAndAdvance}
                className="woff-btn-gold woff-touch inline-flex flex-1 items-center justify-center gap-1.5 px-5 py-3 text-sm font-bold sm:flex-none"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {effectiveFocusIndex < effectiveSequence.length - 1
                    ? 'Complete Step & Advance →'
                    : isChecked(focusedStep.id)
                      ? 'Route Complete ★'
                      : 'Complete Final Step'}
                </span>
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Steps List */}
            {visibleSteps.length === 0 && playstyleOptionalSteps.length > 0 ? (
              <div className="woff-folio space-y-3 p-6 text-center">
                <p className="font-storybook text-lg font-bold text-[var(--text-primary)]">
                  {activeVolume.shortLabel} is Optional Postgame / Maxima Content
                </p>
                <p className="text-sm text-[var(--text-secondary)]">
                  You are currently in{' '}
                  <span className="font-bold text-[var(--text-primary)]">
                    {playstyle === 'story' ? 'Story / Casual · Zero Missables' : 'Platinum / Trophies'}
                  </span>{' '}
                  mode. Expand the {playstyleOptionalSteps.length} optional steps below or switch to{' '}
                  <span className="font-bold">True 100%</span> anytime.
                </p>
                <div className="flex flex-wrap justify-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowOptionalPlaystyleSteps((prev) => !prev)}
                    className="woff-btn-ghost woff-touch px-4 py-2 text-xs font-bold"
                  >
                    {showOptionalPlaystyleSteps
                      ? `Hide ${playstyleOptionalSteps.length} Optional Steps`
                      : `Show ${playstyleOptionalSteps.length} Optional Steps`}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPlaystyle('100%')}
                    className="woff-btn-gold woff-touch px-4 py-2 text-xs font-bold"
                  >
                    Switch to True 100%
                  </button>
                </div>
              </div>
            ) : visibleSteps.length === 0 ? (
              <div className="woff-folio p-6 text-center">
                <p className="font-storybook text-lg font-bold text-[var(--text-primary)]">
                  All steps in {activeVolume.shortLabel} are cleared!
                </p>
                <p className="mt-1 text-sm text-[var(--text-secondary)]">
                  Toggle “Hide Fully Cleared Steps” off to review completed milestones, or move to
                  the next volume.
                </p>
              </div>
            ) : (
              <div className="space-y-4">{visibleSteps.map(renderStepWithGates)}</div>
            )}

            {playstyleOptionalSteps.length > 0 && visibleSteps.length > 0 && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShowOptionalPlaystyleSteps((prev) => !prev)}
                  className="woff-btn-ghost woff-touch inline-flex items-center gap-2 px-4 py-2 text-xs font-bold"
                >
                  {showOptionalPlaystyleSteps ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Hide {playstyleOptionalSteps.length} optional{' '}
                        {playstyle === 'story' ? 'Postgame / Maxima' : 'Maxima'} steps
                      </span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Show {playstyleOptionalSteps.length} optional{' '}
                        {playstyle === 'story' ? 'Postgame / Maxima' : 'Maxima'}{' '}
                        {playstyleOptionalSteps.length === 1 ? 'step' : 'steps'}
                      </span>
                    </>
                  )}
                </button>
                {showOptionalPlaystyleSteps && (
                  <div className="space-y-4">
                    {playstyleOptionalSteps.map(renderStepWithGates)}
                  </div>
                )}
              </div>
            )}

            {visibleSteps.length === 0 &&
              playstyleOptionalSteps.length > 0 &&
              showOptionalPlaystyleSteps && (
                <div className="space-y-4">
                  {playstyleOptionalSteps.map(renderStepWithGates)}
                </div>
              )}

            {scopeFoldedSteps.length > 0 && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setShowFilteredSteps((prev) => !prev)}
                  className="woff-btn-ghost woff-touch inline-flex items-center gap-2 px-4 py-2 text-xs font-bold"
                >
                  {showFilteredSteps ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                      <span>Hide {scopeFoldedSteps.length} scope-filtered steps</span>
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      <span>
                        Show {scopeFoldedSteps.length} scope-filtered{' '}
                        {scopeFoldedSteps.length === 1 ? 'step' : 'steps'}
                      </span>
                    </>
                  )}
                </button>
                {showFilteredSteps && (
                  <div className="space-y-4">{scopeFoldedSteps.map(renderStepWithGates)}</div>
                )}
              </div>
            )}
          </>
        )}

        {/* Per-Volume & General Walkthrough Scratchpads */}
        <div className="grid gap-4 md:grid-cols-2">
          <ScratchpadBox
            noteKey={activeVolume.noteKey}
            label={`${activeVolume.shortLabel} Notes`}
            placeholder={`Notes for ${activeVolume.shortLabel} (${activeVolume.chapterSpan})…`}
          />
          <ScratchpadBox
            noteKey="walkthrough-notes"
            label="General Walkthrough Notes"
            placeholder="Cross-volume route reminders, favorite stack builds, or revisit checklists…"
          />
        </div>
      </div>
    </div>
  );
}

export default StoryWalkthroughView;
