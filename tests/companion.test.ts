import { describe, expect, it } from 'vitest';
import { WOFF_SHOPS } from '../src/data/itemsAndShops';
import {
  ALL_STORY_STEP_IDS,
  ALL_TRACKABLE_IDS,
  BASE_CHAMPION_IDS,
  BASE_COLISEUM_IDS,
  BASE_INTERVENTION_IDS,
  BASE_MIRAGE_IDS,
  BASE_PUZZLE_SWITCH_IDS,
  CORE_BASE_ACHIEVEMENT_IDS,
  getPlaystyleStepIds,
  getPlaystyleTrackableSet,
  getProgressSummary,
  isStepInPlaystyle,
  PLATINUM_ACHIEVEMENT_ID,
  PLATINUM_BASE_STORY_STEP_IDS,
  STORY_MAIN_STEP_IDS,
  STORY_WATCHPOINT_IDS,
} from '../src/data/progressIds';
import { STORY_WALKTHROUGH } from '../src/data/storyWalkthrough';
import { PRE_CUTOFF_GATES, STORY_STEP_BRIEF_META } from '../src/data/volumeMeta';
import {
  buildCompanionMirrorSummary,
  DEFAULT_COMPANION_SETTINGS,
  evaluatePreCutoffGate,
  getNextUncheckedCutoff,
  parseCompanionSettings,
  resolveCurrentStepId,
} from '../src/lib/companion';
import { buildSearchIndex, runSearchWithTotal } from '../src/lib/search';
import {
  COMPANION_MIRROR_KEY,
  createDefaultState,
  hashPersistedState,
  parsePersistedState,
  toCloudPreferences,
} from '../src/lib/storage';
import { GuideSyncEngine, type CloudSyncAdapter } from '../src/lib/syncEngine';
import type { GuidePersistedState } from '../src/types/guide';

describe('Phase 5 Playstyle Modes, Safe-to-Advance Pre-Cutoff Gates, Companion Mirror & Sync Independence', () => {
  it('computes accurate completion totals for Story / Casual, Platinum, and True 100% across platforms', () => {
    // Story / Casual: 28 main-story steps (vol1-01..vol4-08) + 2 permanent watchpoint IDs (int-27, chest-28) = 30
    expect(STORY_MAIN_STEP_IDS).toHaveLength(28);
    expect(STORY_WATCHPOINT_IDS).toEqual(['int-27', 'chest-28']);
    expect(PLATINUM_BASE_STORY_STEP_IDS).toHaveLength(31);
    expect(BASE_COLISEUM_IDS).toHaveLength(74);

    const storyEmpty = getProgressSummary({}, 'ps4', 'story');
    expect(storyEmpty.playstyle).toBe('story');
    expect(storyEmpty.storyTotal).toBe(28);
    expect(storyEmpty.overallTotal).toBe(30);
    expect(storyEmpty.overallDone).toBe(0);
    expect(storyEmpty.overallPercent).toBe(0);

    const storyCompleteChecked: Record<string, true> = {};
    for (const id of [...STORY_MAIN_STEP_IDS, ...STORY_WATCHPOINT_IDS]) {
      storyCompleteChecked[id] = true;
    }
    const storyDone = getProgressSummary(storyCompleteChecked, 'ps4', 'story');
    expect(storyDone.storyDone).toBe(28);
    expect(storyDone.overallDone).toBe(30);
    expect(storyDone.overallPercent).toBe(100);

    // Volume 5 postgame steps are outside Story mode, while permanent Sunken Temple watchpoints remain tracked
    expect(isStepInPlaystyle('vol4-08', 'story', 'ps4')).toBe(true);
    expect(isStepInPlaystyle('vol5-01', 'story', 'ps4')).toBe(false);
    const storyTrackables = getPlaystyleTrackableSet('story', 'ps4');
    expect(storyTrackables['int-27']).toBe(true);
    expect(storyTrackables['chest-28']).toBe(true);
    expect(storyTrackables['vol5-04']).toBeUndefined();

    // PS4/Steam Platinum excludes Maxima-only steps & DLC/Maxima catalogs
    expect(isStepInPlaystyle('vol5-01', 'platinum', 'ps4')).toBe(true);
    expect(isStepInPlaystyle('vol5-03', 'platinum', 'ps4')).toBe(false);
    expect(isStepInPlaystyle('vol5-03', 'platinum', 'xbox')).toBe(true);

    const ps4PlatEmpty = getProgressSummary({}, 'ps4', 'platinum');
    expect(ps4PlatEmpty.storyTotal).toBe(31);
    expect(ps4PlatEmpty.interventionsTotal).toBe(BASE_INTERVENTION_IDS.length);
    expect(ps4PlatEmpty.switchesTotal).toBe(BASE_PUZZLE_SWITCH_IDS.length);
    expect(ps4PlatEmpty.championsTotal).toBe(BASE_CHAMPION_IDS.length);
    expect(ps4PlatEmpty.coliseumTotal).toBe(BASE_COLISEUM_IDS.length);
    expect(ps4PlatEmpty.miragesTotal).toBe(BASE_MIRAGE_IDS.length);
    expect(ps4PlatEmpty.achievementsTotal).toBe(CORE_BASE_ACHIEVEMENT_IDS.length);
    expect(ps4PlatEmpty.overallTotal).toBe(641);

    // Xbox Platinum covers Maxima 1,000G (excludes only Free DLC int-42)
    const xboxPlatEmpty = getProgressSummary({}, 'xbox', 'platinum');
    expect(xboxPlatEmpty.storyTotal).toBe(36);
    expect(xboxPlatEmpty.interventionsTotal).toBe(44);
    expect(xboxPlatEmpty.overallTotal).toBe(743);

    // True 100% stays identical to existing totals across all platforms
    expect(getProgressSummary({}, 'ps4', '100%').overallTotal).toBe(735);
    expect(getProgressSummary({}, 'xbox', '100%').overallTotal).toBe(744);
    expect(getProgressSummary({}, 'switch', '100%').overallTotal).toBe(745);
    expect(getPlaystyleStepIds('100%', 'ps4')).toEqual(ALL_STORY_STEP_IDS);
  });

  it('evaluates live Pre-Cutoff Safe-to-Advance gates including Icicle Ridge switch, Sunken Temple Quacheon 7, and 41-Intervention Gate', () => {
    const icicleGate = PRE_CUTOFF_GATES.find((g) => g.id === 'gate-icicle-ridge-switch')!;
    const sunkenGate = PRE_CUTOFF_GATES.find((g) => g.id === 'gate-sunken-temple-quacheon7')!;
    const salvationGate = PRE_CUTOFF_GATES.find((g) => g.id === 'gate-41-interventions-salvation')!;
    const jewelCapGate = PRE_CUTOFF_GATES.find((g) => g.id === 'gate-99-mirajewel-maxima')!;

    expect(icicleGate).toBeDefined();
    expect(sunkenGate).toBeDefined();
    expect(salvationGate).toBeDefined();
    expect(jewelCapGate).toBeDefined();

    // 1. Icicle Ridge irreversible Slip 3 switch gate
    const icicleBefore = evaluatePreCutoffGate(icicleGate, {}, 'story', 'ps4');
    expect(icicleBefore.isSafeToAdvance).toBe(false);
    expect(icicleBefore.remainingIds).toEqual(['sw-03', 'chest-09']);

    const icicleAfter = evaluatePreCutoffGate(
      icicleGate,
      { 'sw-03': true, 'chest-09': true },
      'story',
      'ps4',
    );
    expect(icicleAfter.isSafeToAdvance).toBe(true);
    expect(icicleAfter.remainingIds).toEqual([]);

    // 2. Sunken Temple non-repeatable Secret Quacheon 7 gate stays active even in Story mode
    const sunkenStory = evaluatePreCutoffGate(sunkenGate, {}, 'story', 'ps4');
    expect(sunkenStory.isSafeToAdvance).toBe(false);
    expect(sunkenStory.remainingIds).toEqual(['int-27', 'chest-28']);

    const sunkenStoryDone = evaluatePreCutoffGate(
      sunkenGate,
      { 'int-27': true, 'chest-28': true },
      'story',
      'ps4',
    );
    expect(sunkenStoryDone.isSafeToAdvance).toBe(true);

    // 3. Postscript 41-Intervention Pre-Boss Gate lists ONLY unchecked items and turns green when 0 remain
    const partialChecked: Record<string, true> = {};
    for (const id of BASE_INTERVENTION_IDS.slice(0, 39)) {
      partialChecked[id] = true;
    }
    partialChecked['chest-28'] = true;
    partialChecked['mini-32'] = true;

    const salvationOpen = evaluatePreCutoffGate(salvationGate, partialChecked, '100%', 'ps4');
    expect(salvationOpen.isSafeToAdvance).toBe(false);
    expect(salvationOpen.remainingIds).toEqual(['int-40', 'int-41', 'mini-35']);
    expect(salvationOpen.doneCount).toBe(41);
    expect(salvationOpen.totalCount).toBe(44);

    const salvationReady = evaluatePreCutoffGate(
      salvationGate,
      { ...partialChecked, 'int-40': true, 'int-41': true, 'mini-35': true },
      '100%',
      'ps4',
    );
    expect(salvationReady.isSafeToAdvance).toBe(true);
    expect(salvationReady.remainingIds).toEqual([]);

    // 4. 99-Mirajewel Maxima gate adapts by platform in Platinum mode
    expect(evaluatePreCutoffGate(jewelCapGate, {}, 'story', 'ps4').totalCount).toBe(0);
    expect(evaluatePreCutoffGate(jewelCapGate, {}, 'platinum', 'ps4').totalCount).toBe(4);
    expect(evaluatePreCutoffGate(jewelCapGate, {}, 'platinum', 'xbox').totalCount).toBe(13);

    // 5. getNextUncheckedCutoff progresses chronologically and returns null once all gates are clear
    const firstCutoff = getNextUncheckedCutoff({}, 'story', 'ps4');
    expect(firstCutoff?.gate.id).toBe('gate-icicle-ridge-switch');

    const allChecked: Record<string, true> = {};
    for (const id of ALL_TRACKABLE_IDS) {
      if (id !== PLATINUM_ACHIEVEMENT_ID) allChecked[id] = true;
    }
    expect(getNextUncheckedCutoff(allChecked, '100%', 'ps4')).toBeNull();
  });

  it('keeps playstyle and focusMode strictly in ff-guides:companion:woff and NEVER lets cloud state adoption overwrite them', async () => {
    expect(COMPANION_MIRROR_KEY).toBe('ff-guides:companion:woff');

    // Verify GuidePreferences and toCloudPreferences remain 100% untouched (no playstyle/focusMode keys)
    const defaultState = createDefaultState();
    expect(defaultState.preferences).not.toHaveProperty('playstyle');
    expect(defaultState.preferences).not.toHaveProperty('focusMode');
    const cloudPrefs = toCloudPreferences(defaultState.preferences);
    expect(cloudPrefs).not.toHaveProperty('playstyle');
    expect(cloudPrefs).not.toHaveProperty('focusMode');
    expect(Object.keys(cloudPrefs).length).toBeLessThanOrEqual(8);

    // Companion settings parsing defaults cleanly on missing/corrupted values
    expect(parseCompanionSettings(null)).toEqual(DEFAULT_COMPANION_SETTINGS);
    expect(parseCompanionSettings({ playstyle: 'invalid', focusMode: 'yes' })).toEqual(
      DEFAULT_COMPANION_SETTINGS,
    );
    expect(parseCompanionSettings({ playstyle: 'story', focusMode: true })).toEqual({
      playstyle: 'story',
      focusMode: true,
    });

    // Simulate a signed-in reload where local companion store holds playstyle='story', focusMode=true
    // while GuideSyncEngine adopts a cloud save that only contains the 8 Firestore-validated preferences!
    const companionStorage = new Map<string, string>();
    const initialCompanion = { playstyle: 'story' as const, focusMode: true };
    companionStorage.set(
      COMPANION_MIRROR_KEY,
      JSON.stringify(
        buildCompanionMirrorSummary(defaultState, initialCompanion, '2026-12-29T00:00:00.000Z'),
      ),
    );

    const cloudSave = parsePersistedState({
      checked: { 'vol1-01': true, 'vol1-02': true, 'chest-01': true },
      notes: { 'vol-1': 'Cloud progress' },
      preferences: {
        spoilerSafe: true,
        theme: 'dark',
        platform: 'xbox',
        activeVolume: 2,
      },
    });

    const localStore = new Map<string, GuidePersistedState>();
    let liveState = createDefaultState();
    // Companion state lives independently of GuideSyncEngine (matching GuideProgressProvider)
    const liveCompanion = parseCompanionSettings(
      JSON.parse(companionStorage.get(COMPANION_MIRROR_KEY)!),
    );

    const adapter: CloudSyncAdapter = {
      readCloud: async () => parsePersistedState(structuredClone(cloudSave)),
      writeCloudConditional: async (_uid, next) => ({
        status: 'saved',
        hash: hashPersistedState(next),
      }),
      readLocal: (uid) =>
        localStore.get(uid ?? '__guest__') ?? createDefaultState(),
      hasLocalRecord: (uid) => localStore.has(uid ?? '__guest__'),
      writeLocal: (uid, next) => {
        localStore.set(uid ?? '__guest__', parsePersistedState(structuredClone(next)));
        return true;
      },
    };

    const engine = new GuideSyncEngine(liveState, adapter, {
      onStateChange: (adopted) => {
        liveState = adopted;
        // Re-mirror companion summary on state change using independent companion settings
        companionStorage.set(
          COMPANION_MIRROR_KEY,
          JSON.stringify(
            buildCompanionMirrorSummary(adopted, liveCompanion, '2026-12-29T00:01:00.000Z'),
          ),
        );
      },
      onStatusChange: () => {},
      onErrorChange: () => {},
      onConflictChange: () => {},
    });

    await engine.handleAuthChange('u-companion');

    // Cloud state was adopted cleanly...
    expect(liveState.checked).toEqual({ 'vol1-01': true, 'vol1-02': true, 'chest-01': true });
    expect(liveState.preferences.theme).toBe('dark');
    expect(liveState.preferences.platform).toBe('xbox');

    // ...and local playstyle + focusMode were NEVER overwritten back to '100%' / false!
    const mirrored = JSON.parse(companionStorage.get(COMPANION_MIRROR_KEY)!);
    expect(mirrored).toEqual({
      playstyle: 'story',
      focusMode: true,
      currentLabel: 'Vol. 1 · Ch. 3: The Nether Nebula & Starter Trio',
      nextCutoff:
        'Vol. 1 · Icicle Ridge Irreversible Switch & Early Jiant Chests Gate (2 left)',
      updatedAt: '2026-12-29T00:01:00.000Z',
    });

    // Resolving current step honors pinned bookmark first, otherwise first unchecked in playstyle
    expect(resolveCurrentStepId(liveState.checked, '', 'story', 'xbox')).toBe('vol1-03');
    expect(resolveCurrentStepId(liveState.checked, 'vol-3:vol3-04', 'story', 'xbox')).toBe(
      'vol3-04',
    );
  });

  it('indexes new inline shops, Boss Quick-Cards, and field notes cleanly with zero spoiler leaks and valid shop references', () => {
    // 1. STORY_STEP_BRIEF_META parity with ALL_STORY_STEP_IDS
    expect(STORY_STEP_BRIEF_META.map((s) => s.id)).toEqual(ALL_STORY_STEP_IDS);

    // 2. Every inline shopUnlock references a real WOFF_SHOPS entry
    const validShopIds = new Set(WOFF_SHOPS.map((s) => s.id));
    const allSteps = STORY_WALKTHROUGH.flatMap((v) => v.steps);
    let shopUnlockCount = 0;
    let bossCardCount = 0;
    for (const step of allSteps) {
      for (const unlock of step.shopUnlocks ?? []) {
        expect(validShopIds.has(unlock.shopId), `invalid shopId ${unlock.shopId} on ${step.id}`).toBe(
          true,
        );
        expect(unlock.items.length).toBeGreaterThan(0);
        shopUnlockCount += 1;
      }
      bossCardCount += step.bossQuickCards?.length ?? 0;
    }
    expect(shopUnlockCount).toBeGreaterThanOrEqual(16);
    expect(bossCardCount).toBeGreaterThanOrEqual(18);

    // 3. Search relevance for newly embedded inline shop, field, and boss card details
    const safeIndex = buildSearchIndex(true);
    expect(safeIndex).toHaveLength(1095);

    for (const [query, expectedStepId] of [
      ['1,437 HP', 'vol1-05'],
      ['Energy Ray', 'vol1-05'],
      ['Man in Rags', 'vol2-05'],
      ['Arcarmament', 'vol4-08'],
      ['Timewalk', 'vol5-06'],
      ['Full-Inventory Chest Rule', 'vol1-01'],
      ['Irreversible Slip 3 Switch', 'vol1-06'],
    ]) {
      const res = runSearchWithTotal(safeIndex, query, 15);
      expect(
        res.items.some(
          (item) => item.targetView === 'walkthrough' && item.targetAnchorId === expectedStepId,
        ),
        `expected query "${query}" to match walkthrough step "${expectedStepId}"`,
      ).toBe(true);
    }

    // 4. Zero spoiler leaks in safe search index after adding Boss Quick-Cards
    const safeAll = safeIndex
      .map((i) => `${i.title} ${i.subtitle} ${i.badge} ${i.searchText}`)
      .join('\n');
    expect(safeAll).not.toMatch(
      /\b(?:Exnine\s+Bahamut|Enhanced\s+Brandelis|Brandelis|Segwarides|Pellinore|Enna\s+Kros|Immortal\s+Dark\s+Dragon|Tamamohim[eé]|Diva\s+Serafie|Hauyn)\b/i,
    );
  });
});
