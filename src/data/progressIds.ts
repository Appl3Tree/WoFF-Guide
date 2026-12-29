// Pure ID arrays & progress summary calculator — ZERO imports for optimal bundle splitting.

export type ProgressPlatform = 'ps4' | 'steam' | 'xbox' | 'switch';
export type ProgressPlaystyle = 'story' | 'platinum' | '100%';

function numberedIds(prefix: string, total: number, width: number): string[] {
  return Array.from({ length: total }, (_, i) => `${prefix}-${String(i + 1).padStart(width, '0')}`);
}

export const ALL_STORY_STEP_IDS: string[] = [
  // Volume I: Prologue – Ch. 9 (Nine Wood Hills → Cornelia → Icicle Ridge → Saronia → Rainbow Shore)
  'vol1-01',
  'vol1-02',
  'vol1-03',
  'vol1-04',
  'vol1-05',
  'vol1-06',
  'vol1-07',
  // Volume II: Ch. 10 – Ch. 15 (Dragon Scars → Valley Seven → Windswept Mire → Phantom Sands → Figaro → Mako Reactor 0)
  'vol2-01',
  'vol2-02',
  'vol2-03',
  'vol2-04',
  'vol2-05',
  'vol2-06',
  'vol2-07',
  // Volume III: Ch. 16 – Ch. 20 (Big Bridge → Tometown & Train Graveyard → Besaid & Sunken Temple → Crystal Tower → Ultima Gate)
  'vol3-01',
  'vol3-02',
  'vol3-03',
  'vol3-04',
  'vol3-05',
  'vol3-06',
  // Volume IV: Ch. 21 & Postscript (Five Cogna Lords → Castle Exnine → Seven Pleiades → Vestiges of Life → 41-Quest Gate → True Ending)
  'vol4-01',
  'vol4-02',
  'vol4-03',
  'vol4-04',
  'vol4-05',
  'vol4-06',
  'vol4-07',
  'vol4-08',
  // Volume V: Postgame EX Dungeons & Maxima Superbosses (EX A/B/C/Z → Avatar Change & Noctis → Hidden Dungeon → Immortal Dark Dragon → Enna Kros → Secret Ending)
  'vol5-01',
  'vol5-02',
  'vol5-03',
  'vol5-04',
  'vol5-05',
  'vol5-06',
  'vol5-07',
  'vol5-08',
];

export const ALL_INTERVENTION_IDS: string[] = numberedIds('int', 45, 2);
export const BASE_INTERVENTION_IDS: string[] = ALL_INTERVENTION_IDS.slice(0, 41);
export const MAXIMA_INTERVENTION_IDS: string[] = ALL_INTERVENTION_IDS.slice(42, 45);

export const ALL_MINIVENTURE_IDS: string[] = numberedIds('mini', 35, 2);

export const ALL_CHEST_AREA_IDS: string[] = numberedIds('chest', 38, 2);
export const TOTAL_CHEST_COUNT = 253 as const;

// Verified area-by-area chest counts (Base & Maxima identical, Mimics included; sum === 253).
export const CHEST_AREA_COUNTS: Readonly<Record<string, number>> = {
  'chest-01': 2, // Wellspring Woods
  'chest-02': 1, // Cornelia (Town, Jiant)
  'chest-03': 1, // Cornelia Region
  'chest-04': 9, // The Nether Nebula
  'chest-05': 9, // The Watchplains
  'chest-06': 8, // Pyreglow Forest
  'chest-07': 1, // Forest Lake
  'chest-08': 1, // Ice Region (Sherlotta's Solace Inn, Jiant)
  'chest-09': 8, // Icicle Ridge
  'chest-10': 2, // Saronia Harbor (Jiant)
  'chest-11': 20, // Saronia Docks (incl. Ghost Ship 11 & 3 Mimics)
  'chest-12': 1, // The Rainbow Shore
  'chest-13': 16, // The Dragon Scars
  'chest-14': 1, // Agarthir (Jiant)
  'chest-15': 1, // Nibelheim (Jiant)
  'chest-16': 8, // Valley Seven
  'chest-17': 4, // The Windswept Mire
  'chest-18': 1, // Caravan
  'chest-19': 7, // The Phantom Sands
  'chest-20': 17, // Underground Prison
  'chest-21': 9, // Mako Reactor 0 (incl. 2 Mimics)
  'chest-22': 8, // Big Bridge
  'chest-23': 1, // Tometown of the Ancients (Jiant)
  'chest-24': 19, // The Train Graveyard
  'chest-25': 1, // Eclipsed Region: Train Station
  'chest-26': 1, // Besaid Region
  'chest-27': 1, // Port Besaid (Jiant)
  'chest-28': 14, // The Sunken Temple (incl. 3 in Secret Quacheon)
  'chest-29': 1, // Nonary Region
  'chest-30': 10, // The Crystal Tower
  'chest-31': 5, // The Chainroad
  'chest-32': 27, // Castle Exnine
  'chest-33': 1, // Balamb Garden
  'chest-34': 1, // Airship Interior (Jiant)
  'chest-35': 10, // EX Dungeon A (incl. 1 Mimic)
  'chest-36': 11, // EX Dungeon B (incl. 1 Mimic Jackpot)
  'chest-37': 14, // EX Dungeon C
  'chest-38': 1, // EX Dungeon Z
};

export const ALL_MURKRIFT_IDS: string[] = numberedIds('murk', 19, 2);
export const ALL_SECRET_AREA_IDS: string[] = numberedIds('sec', 17, 2);

export const ALL_PUZZLE_SWITCH_IDS: string[] = numberedIds('sw', 20, 2);
export const BASE_PUZZLE_SWITCH_IDS: string[] = ALL_PUZZLE_SWITCH_IDS.slice(0, 14);
export const MAXIMA_AIRSHIP_SEAL_IDS: string[] = ALL_PUZZLE_SWITCH_IDS.slice(14, 20);

export const ALL_CHAMPION_IDS: string[] = numberedIds('champ', 20, 2);
export const BASE_CHAMPION_IDS: string[] = ALL_CHAMPION_IDS.slice(0, 14);
export const MAXIMA_CHAMPION_IDS: string[] = ALL_CHAMPION_IDS.slice(14, 20);

export const ALL_COLISEUM_IDS: string[] = numberedIds('col', 110, 3);
export const BASE_COLISEUM_IDS: string[] = ALL_COLISEUM_IDS.slice(0, 74);

// Playstyle-specific walkthrough & safety bundles (zero duplicate IDs; exact subsets of ALL_TRACKABLE_IDS).
export const STORY_MAIN_STEP_IDS: string[] = ALL_STORY_STEP_IDS.slice(0, 28); // vol1-01..vol4-08 through True Ending
export const STORY_WATCHPOINT_IDS: string[] = ['int-27', 'chest-28']; // Non-repeatable Sunken Temple quest & 3 Quacheon 7 chests
export const PLATINUM_BASE_STORY_STEP_IDS: string[] = [
  ...STORY_MAIN_STEP_IDS,
  'vol5-01',
  'vol5-02',
  'vol5-08',
];
export const PLATINUM_MAXIMA_INTERVENTION_IDS: string[] = [
  ...BASE_INTERVENTION_IDS,
  ...MAXIMA_INTERVENTION_IDS,
];

// All 247 Mirage Manual entries (210 Base + 19 Pre-Maxima DLC + 18 Maxima).
// Pre-Maxima DLC Mirages are interleaved within #001..#229, so BASE_MIRAGE_IDS excludes them explicitly.
export const ALL_MIRAGE_IDS: string[] = numberedIds('mir', 247, 3);
export const DLC_MIRAGE_IDS: string[] = [
  'mir-005',
  'mir-011',
  'mir-016',
  'mir-022',
  'mir-075',
  'mir-079',
  'mir-095',
  'mir-100',
  'mir-106',
  'mir-116',
  'mir-125',
  'mir-142',
  'mir-147',
  'mir-164',
  'mir-165',
  'mir-196',
  'mir-198',
  'mir-210',
  'mir-216',
];
export const MAXIMA_MIRAGE_IDS: string[] = ALL_MIRAGE_IDS.slice(229, 247);
const DLC_MIRAGE_ID_MAP: Record<string, true> = Object.create(null);
for (const id of DLC_MIRAGE_IDS) DLC_MIRAGE_ID_MAP[id] = true;
export const BASE_MIRAGE_IDS: string[] = ALL_MIRAGE_IDS.slice(0, 229).filter(
  (id) => !Object.prototype.hasOwnProperty.call(DLC_MIRAGE_ID_MAP, id),
);

// All 142 unique playable Silver Star Mirage Boards (109 Base + 19 Pre-Maxima DLC + 14 Maxima).
// Legendary Caretaker requires mastering any 100 boards.
export const ALL_MIRAGE_BOARD_IDS: string[] = numberedIds('board', 142, 3);
export const MIRAGE_BOARD_TARGET = 100 as const;

export const PLATINUM_ACHIEVEMENT_ID = 'ach-01';
export const ALL_ACHIEVEMENT_IDS: string[] = numberedIds('ach', 58, 2);
export const BASE_ACHIEVEMENT_IDS: string[] = ALL_ACHIEVEMENT_IDS.slice(0, 49);
export const MAXIMA_EXTRA_ACHIEVEMENT_IDS: string[] = ALL_ACHIEVEMENT_IDS.slice(49, 58);
export const CORE_BASE_ACHIEVEMENT_IDS: string[] = BASE_ACHIEVEMENT_IDS.filter(
  (id) => id !== PLATINUM_ACHIEVEMENT_ID,
);
export const CORE_XBOX_ACHIEVEMENT_IDS: string[] = ALL_ACHIEVEMENT_IDS.filter(
  (id) => id !== PLATINUM_ACHIEVEMENT_ID,
);

// 36 + 45 + 35 + 38 + 19 + 17 + 20 + 20 + 110 + 247 + 142 + 58 = 787 (<= 1000 Firestore checked limit)
export const ALL_TRACKABLE_IDS: string[] = [
  ...ALL_STORY_STEP_IDS,
  ...ALL_INTERVENTION_IDS,
  ...ALL_MINIVENTURE_IDS,
  ...ALL_CHEST_AREA_IDS,
  ...ALL_MURKRIFT_IDS,
  ...ALL_SECRET_AREA_IDS,
  ...ALL_PUZZLE_SWITCH_IDS,
  ...ALL_CHAMPION_IDS,
  ...ALL_COLISEUM_IDS,
  ...ALL_MIRAGE_IDS,
  ...ALL_MIRAGE_BOARD_IDS,
  ...ALL_ACHIEVEMENT_IDS,
];

export interface ProgressSummary {
  platform: ProgressPlatform;
  playstyle: ProgressPlaystyle;
  storyDone: number;
  storyTotal: number;
  storyPercent: number;
  interventionsDone: number;
  interventionsTotal: number;
  interventionsPercent: number;
  baseInterventionsDone: number;
  baseInterventionsTotal: number;
  miniventuresDone: number;
  miniventuresTotal: number;
  miniventuresPercent: number;
  chestAreasDone: number;
  chestAreasTotal: number;
  chestAreasPercent: number;
  chestsOpened: number;
  chestsTotal: number;
  chestsPercent: number;
  murkriftsDone: number;
  murkriftsTotal: number;
  murkriftsPercent: number;
  secretAreasDone: number;
  secretAreasTotal: number;
  secretAreasPercent: number;
  switchesDone: number;
  switchesTotal: number;
  switchesPercent: number;
  sealsDone: number;
  sealsTotal: number;
  championsDone: number;
  championsTotal: number;
  championsPercent: number;
  baseChampionsDone: number;
  baseChampionsTotal: number;
  coliseumDone: number;
  coliseumTotal: number;
  coliseumPercent: number;
  miragesDone: number;
  miragesTotal: number;
  miragesPercent: number;
  baseMiragesDone: number;
  baseMiragesTotal: number;
  boardsMasteredDone: number;
  boardsGoalTarget: number;
  boardsTotal: number;
  boardsPercent: number;
  achievementsDone: number;
  achievementsTotal: number;
  achievementsPercent: number;
  platinumDone: boolean;
  allAchievementsDone: number;
  allAchievementsTotal: number;
  overallDone: number;
  overallTotal: number;
  overallPercent: number;
}

function countChecked(ids: string[], checked: Record<string, true>): number {
  let count = 0;
  for (const id of ids) {
    if (Object.prototype.hasOwnProperty.call(checked, id)) count += 1;
  }
  return count;
}

function countOpenedChests(checked: Record<string, true>): number {
  let total = 0;
  for (const id of ALL_CHEST_AREA_IDS) {
    if (Object.prototype.hasOwnProperty.call(checked, id)) {
      total += CHEST_AREA_COUNTS[id] ?? 0;
    }
  }
  return total;
}

function toPercent(done: number, total: number): number {
  if (total <= 0) return 0;
  return Math.floor((done * 100) / total);
}

const STORY_STEP_SET: Record<string, true> = Object.create(null);
for (const id of STORY_MAIN_STEP_IDS) STORY_STEP_SET[id] = true;

const PLATINUM_BASE_STEP_SET: Record<string, true> = Object.create(null);
for (const id of PLATINUM_BASE_STORY_STEP_IDS) PLATINUM_BASE_STEP_SET[id] = true;

export function isStepInPlaystyle(
  stepId: string,
  playstyle: ProgressPlaystyle,
  platform: ProgressPlatform = 'ps4',
): boolean {
  if (playstyle === '100%') return true;
  if (playstyle === 'story') {
    return Object.prototype.hasOwnProperty.call(STORY_STEP_SET, stepId);
  }
  // 'platinum': PS4/Steam Platinum covers Base + EX Dungeons (excludes Maxima-only vol5-03..vol5-07);
  // Xbox/Switch Maxima achievements include all 36 walkthrough steps.
  if (platform === 'xbox' || platform === 'switch') return true;
  return Object.prototype.hasOwnProperty.call(PLATINUM_BASE_STEP_SET, stepId);
}

export function getPlaystyleStepIds(
  playstyle: ProgressPlaystyle,
  platform: ProgressPlatform = 'ps4',
): string[] {
  if (playstyle === 'story') return STORY_MAIN_STEP_IDS;
  if (playstyle === 'platinum' && platform !== 'xbox' && platform !== 'switch') {
    return PLATINUM_BASE_STORY_STEP_IDS;
  }
  return ALL_STORY_STEP_IDS;
}

export function getPlaystyleTrackableSet(
  playstyle: ProgressPlaystyle,
  platform: ProgressPlatform = 'ps4',
): Record<string, true> {
  const out: Record<string, true> = Object.create(null);
  const addAll = (ids: readonly string[]) => {
    for (const id of ids) out[id] = true;
  };

  if (playstyle === 'story') {
    addAll(STORY_MAIN_STEP_IDS);
    addAll(STORY_WATCHPOINT_IDS);
    return out;
  }

  if (playstyle === 'platinum') {
    const isMaximaBuiltIn = platform === 'xbox' || platform === 'switch';
    addAll(isMaximaBuiltIn ? ALL_STORY_STEP_IDS : PLATINUM_BASE_STORY_STEP_IDS);
    addAll(isMaximaBuiltIn ? PLATINUM_MAXIMA_INTERVENTION_IDS : BASE_INTERVENTION_IDS);
    addAll(ALL_MINIVENTURE_IDS);
    addAll(ALL_CHEST_AREA_IDS);
    addAll(ALL_MURKRIFT_IDS);
    addAll(ALL_SECRET_AREA_IDS);
    addAll(isMaximaBuiltIn ? ALL_PUZZLE_SWITCH_IDS : BASE_PUZZLE_SWITCH_IDS);
    addAll(isMaximaBuiltIn ? ALL_CHAMPION_IDS : BASE_CHAMPION_IDS);
    addAll(isMaximaBuiltIn ? ALL_COLISEUM_IDS : BASE_COLISEUM_IDS);
    addAll(isMaximaBuiltIn ? ALL_MIRAGE_IDS : BASE_MIRAGE_IDS);
    addAll(ALL_MIRAGE_BOARD_IDS);
    addAll(
      platform === 'xbox'
        ? CORE_XBOX_ACHIEVEMENT_IDS
        : platform === 'switch'
          ? ALL_ACHIEVEMENT_IDS
          : CORE_BASE_ACHIEVEMENT_IDS,
    );
    return out;
  }

  addAll(ALL_TRACKABLE_IDS);
  return out;
}

export function getProgressSummary(
  checked: Record<string, true>,
  platform: ProgressPlatform = 'ps4',
  playstyle: ProgressPlaystyle = '100%',
): ProgressSummary {
  const isMaximaBuiltIn = platform === 'xbox' || platform === 'switch';
  const activeStoryIds = getPlaystyleStepIds(playstyle, platform);
  const activeInterventionIds =
    playstyle === 'platinum'
      ? isMaximaBuiltIn
        ? PLATINUM_MAXIMA_INTERVENTION_IDS
        : BASE_INTERVENTION_IDS
      : ALL_INTERVENTION_IDS;
  const activeSwitchIds =
    playstyle === 'platinum' && !isMaximaBuiltIn
      ? BASE_PUZZLE_SWITCH_IDS
      : ALL_PUZZLE_SWITCH_IDS;
  const activeChampionIds =
    playstyle === 'platinum' && !isMaximaBuiltIn ? BASE_CHAMPION_IDS : ALL_CHAMPION_IDS;
  const activeColiseumIds =
    playstyle === 'platinum' && !isMaximaBuiltIn ? BASE_COLISEUM_IDS : ALL_COLISEUM_IDS;
  const activeMirageIds =
    playstyle === 'platinum' && !isMaximaBuiltIn ? BASE_MIRAGE_IDS : ALL_MIRAGE_IDS;

  const storyDone = countChecked(activeStoryIds, checked);
  const interventionsDone = countChecked(activeInterventionIds, checked);
  const baseInterventionsDone = countChecked(BASE_INTERVENTION_IDS, checked);
  const miniventuresDone = countChecked(ALL_MINIVENTURE_IDS, checked);
  const chestAreasDone = countChecked(ALL_CHEST_AREA_IDS, checked);
  const chestsOpened = countOpenedChests(checked);
  const murkriftsDone = countChecked(ALL_MURKRIFT_IDS, checked);
  const secretAreasDone = countChecked(ALL_SECRET_AREA_IDS, checked);
  const switchesDone = countChecked(activeSwitchIds, checked);
  const sealsDone = countChecked(MAXIMA_AIRSHIP_SEAL_IDS, checked);
  const championsDone = countChecked(activeChampionIds, checked);
  const baseChampionsDone = countChecked(BASE_CHAMPION_IDS, checked);
  const coliseumDone = countChecked(activeColiseumIds, checked);
  const miragesDone = countChecked(activeMirageIds, checked);
  const baseMiragesDone = countChecked(BASE_MIRAGE_IDS, checked);
  const boardsMasteredDone = countChecked(ALL_MIRAGE_BOARD_IDS, checked);
  const boardsGoalDone = Math.min(boardsMasteredDone, MIRAGE_BOARD_TARGET);
  const platinumDone = Object.prototype.hasOwnProperty.call(checked, PLATINUM_ACHIEVEMENT_ID);

  // Platform-aware achievement denominators:
  // - PS4/Vita & Steam: 49 total, 48 core (excluding Platinum ach-01)
  // - Xbox One (Maxima built-in): 58 total, 57 core (excluding ach-01 True Grymoirian)
  // - Switch (no platform trophy system): full 58-item in-guide completion checklist
  const coreAchievementIds =
    platform === 'xbox'
      ? CORE_XBOX_ACHIEVEMENT_IDS
      : platform === 'switch'
        ? ALL_ACHIEVEMENT_IDS
        : CORE_BASE_ACHIEVEMENT_IDS;

  const allPlatformAchievementIds = isMaximaBuiltIn
    ? ALL_ACHIEVEMENT_IDS
    : BASE_ACHIEVEMENT_IDS;

  const achievementsDone = countChecked(coreAchievementIds, checked);
  const achievementsTotal = coreAchievementIds.length;
  const allAchievementsDone = countChecked(allPlatformAchievementIds, checked);
  const allAchievementsTotal = allPlatformAchievementIds.length;

  // Playstyle-aware overall completion:
  // - 'story': Main Story through True Ending (28 steps) + non-repeatable safety pair (int-27, chest-28) = 30.
  // - 'platinum': Platform Platinum / 1,000G requirements (641 PS4/Steam; 743 Xbox; 744 Switch).
  // - '100%': Full Grymoire Codex with 100-board mastery cap (735 PS4/Steam; 744 Xbox; 745 Switch).
  const storySafetyDone = countChecked(STORY_WATCHPOINT_IDS, checked);

  const overallDone =
    playstyle === 'story'
      ? storyDone + storySafetyDone
      : storyDone +
        interventionsDone +
        miniventuresDone +
        chestAreasDone +
        murkriftsDone +
        secretAreasDone +
        switchesDone +
        championsDone +
        coliseumDone +
        miragesDone +
        boardsGoalDone +
        achievementsDone;

  const overallTotal =
    playstyle === 'story'
      ? activeStoryIds.length + STORY_WATCHPOINT_IDS.length
      : activeStoryIds.length +
        activeInterventionIds.length +
        ALL_MINIVENTURE_IDS.length +
        ALL_CHEST_AREA_IDS.length +
        ALL_MURKRIFT_IDS.length +
        ALL_SECRET_AREA_IDS.length +
        activeSwitchIds.length +
        activeChampionIds.length +
        activeColiseumIds.length +
        activeMirageIds.length +
        MIRAGE_BOARD_TARGET +
        achievementsTotal;

  return {
    platform,
    playstyle,
    storyDone,
    storyTotal: activeStoryIds.length,
    storyPercent: toPercent(storyDone, activeStoryIds.length),
    interventionsDone,
    interventionsTotal: activeInterventionIds.length,
    interventionsPercent: toPercent(interventionsDone, activeInterventionIds.length),
    baseInterventionsDone,
    baseInterventionsTotal: BASE_INTERVENTION_IDS.length,
    miniventuresDone,
    miniventuresTotal: ALL_MINIVENTURE_IDS.length,
    miniventuresPercent: toPercent(miniventuresDone, ALL_MINIVENTURE_IDS.length),
    chestAreasDone,
    chestAreasTotal: ALL_CHEST_AREA_IDS.length,
    chestAreasPercent: toPercent(chestAreasDone, ALL_CHEST_AREA_IDS.length),
    chestsOpened,
    chestsTotal: TOTAL_CHEST_COUNT,
    chestsPercent: toPercent(chestsOpened, TOTAL_CHEST_COUNT),
    murkriftsDone,
    murkriftsTotal: ALL_MURKRIFT_IDS.length,
    murkriftsPercent: toPercent(murkriftsDone, ALL_MURKRIFT_IDS.length),
    secretAreasDone,
    secretAreasTotal: ALL_SECRET_AREA_IDS.length,
    secretAreasPercent: toPercent(secretAreasDone, ALL_SECRET_AREA_IDS.length),
    switchesDone,
    switchesTotal: activeSwitchIds.length,
    switchesPercent: toPercent(switchesDone, activeSwitchIds.length),
    sealsDone,
    sealsTotal: MAXIMA_AIRSHIP_SEAL_IDS.length,
    championsDone,
    championsTotal: activeChampionIds.length,
    championsPercent: toPercent(championsDone, activeChampionIds.length),
    baseChampionsDone,
    baseChampionsTotal: BASE_CHAMPION_IDS.length,
    coliseumDone,
    coliseumTotal: activeColiseumIds.length,
    coliseumPercent: toPercent(coliseumDone, activeColiseumIds.length),
    miragesDone,
    miragesTotal: activeMirageIds.length,
    miragesPercent: toPercent(miragesDone, activeMirageIds.length),
    baseMiragesDone,
    baseMiragesTotal: BASE_MIRAGE_IDS.length,
    boardsMasteredDone,
    boardsGoalTarget: MIRAGE_BOARD_TARGET,
    boardsTotal: ALL_MIRAGE_BOARD_IDS.length,
    boardsPercent: toPercent(boardsGoalDone, MIRAGE_BOARD_TARGET),
    achievementsDone,
    achievementsTotal,
    achievementsPercent: toPercent(achievementsDone, achievementsTotal),
    platinumDone,
    allAchievementsDone,
    allAchievementsTotal,
    overallDone,
    overallTotal,
    overallPercent: toPercent(overallDone, overallTotal),
  };
}
