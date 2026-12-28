import type { WalkthroughVolumeMeta } from '../types/guide';
import type { ValidWatchpointId } from '../lib/storage';

// Lightweight catalog counts — ZERO runtime imports of heavy data files for optimal chunk splitting.
export const MIRAGE_TOTAL_COUNT = 247;
export const BASE_INTERVENTION_COUNT = 41;

export interface GrymoirePrimerSection {
  id: 'stacking' | 'prismtunities' | 'mastery' | 'maximaPostgame';
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
  warning?: string;
}

export const GRYMOIRE_PRIMER_GUIDE: Record<
  'stacking' | 'prismtunities' | 'mastery' | 'maximaPostgame',
  GrymoirePrimerSection
> = {
  stacking: {
    id: 'stacking',
    label: 'Stacking & Field Abilities',
    headline: 'Lilikin vs. Jiant Stacks, Topple Control & All 7 Field Support Abilities',
    summary:
      'Every battle hinges on combining Lann and Reynn with Small (S), Medium (M), and Large (L) Mirages into two 3-tier stacks — pooling HP, stats, elemental resistances, and spell upgrades (two Fire nodes unlock Fira; three unlock Firaga).',
    bullets: [
      'Lilikin (M) sits in the middle of an L + M + S tower; Jiant (L) anchors the base of an L + M + S tower. Switch freely in towns — Jiant form is required to reach 9 elevated town treasure chests.',
      'Stability & Toppling: Heavy hits and Critical attacks shake a stack’s balance. Toppling an enemy stack cancels their combined stats and exposes individual Mirages for easy imprisming.',
      'XL Mega Mirages (Behemonster, Bahamut★, Odin★, Leviathan★, Diabolos★, XG) replace both stacks temporarily using AP. Behemonster’s Last Stand + Revenge Blast trivializes nearly every postgame superboss.',
      'Keep field utilities on hand in your Prism Case: Chill (freeze lava/water), Sizzle (burn brush/ice), Zap (power cranes/machinery), Smash (shatter boulders), Flutter (glide across gaps), Joyride (faster travel), and Stroll (passive walking bonus).',
    ],
    warning:
      'Never leave a town without checking elevated rooftops and bookshelves in Jiant form — Cornelia, Sherlotta’s Solace, Saronia Harbor (×2), Agarthir, Nibelheim, Tometown Library, Port Besaid, and the Airship Interior all hide Jiant chests.',
  },
  prismtunities: {
    id: 'prismtunities',
    label: 'Prismtunities & Mirages',
    headline: 'Guaranteed Capture Auras, Transfiguration Lines & Manual Completion',
    summary:
      'Completing the Mirage Manual requires recording every eligible Mirage via imprisming or transfiguration — simply sighting an enemy leaves its entry dimmed and does not count for Mirage Master.',
    bullets: [
      'Always carry Libra (via Mirajewel or Mirage Board) to inspect each foe’s exact Prismtunity condition. Unless the condition says “Once per battle,” repeat it until the glowing ring swells into a bright bubble for a near-guaranteed catch.',
      'One Mirage per family unlocks the whole line: imprism any member and transfigure freely at a Prism Case (or anywhere in Maxima using a Transfig Fruit) once the SP node and Memento are unlocked.',
      'Sui Generis (★) Mirages such as Ifrit★, Shiva★, Ramuh★, Quacho Queen★, Princess Goblin★, and Undead Princess★ have separate Manual entries from their standard transfiguration counterparts — obtain both.',
      'Platform scope: Base completion requires 210 core entries on PS4/Vita/Steam; Xbox One and Switch Maxima include all 19 Pre-Maxima DLC tickets and all 18 Maxima entries (#230–#247, including Syldra★).',
    ],
    warning:
      'Actively transfigure into every newly unlocked form at least once — merely spending SP on the transfiguration node does not highlight that Mirage in the Mirage Manual.',
  },
  mastery: {
    id: 'mastery',
    label: '100 Boards & 99-Jewel Cap',
    headline: 'Silver Star vs. Gold Star Rules, EX Dungeon Z XP & Inventory Safety',
    summary:
      'Legendary Caretaker requires mastering 100 Mirage Boards — understanding Silver Stars versus Gold Stars cuts 10+ hours off the grind.',
    bullets: [
      'Silver Stars COUNT (+1 per mastered family line): Unlock every SP node across all transfigurations in a single line (e.g., Chocochick → Chocobo → Mecha Chocobo). Gold Stars (100% full genus sync) are optional.',
      'Fastest Boards First: Standalone ★ Sui Generis Mirages (Ifrit★, Shiva★, Ramuh★, Bahamut★, Odin★, Diabolos★, Leviathan★, Princess Goblin★, Undead Princess★, etc.) and DLC/Maxima standalone boards master around Lv. 45–60 and each count as +1 board.',
      'Best XP Grind: Reach EX Dungeon Z Area 6 (Wellspring Woods save crystal) with the EXP Boost Mirajewel (EX Dungeon A Chest #1) and Lure Mirajewel. One Megaflare or Judgement Bolt clears waves beside free instant heals.',
      'Hard 99-Mirajewel Cap: Your inventory holds at most 99 Mirajewels total. Discard duplicate elemental/stat jewels before mastering boards or claiming Noctis’s Champion Jewel.',
    ],
    warning:
      'Always keep at least 5–10 open Mirajewel slots before turning in Maxima Champion Jewels or completing Mirage Boards that reward unique Mirajewels.',
  },
  maximaPostgame: {
    id: 'maximaPostgame',
    label: 'True Ending & Maxima',
    headline: 'Zero Permanent Missables, the 41-Quest EX Gate & Maxima Endgame',
    summary:
      'World of Final Fantasy: Maxima has ZERO permanently missable trophies, chests, Mirages, Intervention Quests, or Miniventures — every town and dungeon reopens permanently after the True Ending.',
    bullets: [
      'Normal Ending → Postscript: After clearing Castle Exnine, reload your cleared save and answer “No!” to Serafie to begin the Postscript (7 Pleiades + Vestiges of Life).',
      '41-Intervention Gate: Clear all 41 Base Intervention Quests BEFORE telling Serafie “Yes” for Operation Salvation so EX Dungeons A, B, and C open immediately after the True Ending with no final-boss replay.',
      'Treasure Tracker (Maxima): Awarded automatically after the True Ending — use it in any dungeon for No Signal / Faint Sound / Loud Sound radar on any missed chests out of 253.',
      'Maxima Endgame Loop: Claim all 20 Avatar Change Champion Jewels (incl. Noctis Fishing 10k→Leviathan→20k, 5 Old Journalist Notes, and 5 white cat Old Personal Postings), clear the Hidden Dungeon, break all 6 Airship Elemental Seals, challenge Nine Bean Coffee, and unlock the Secret Ending.',
    ],
    warning:
      'Xbox One Bug Note: If Transcender of Time fails to unlock after clearing all 41 Base Intervention Quests, replay 1–2 early Intervention Quests in the Girl’s Tearoom to trigger the unlock.',
  },
};

export interface CriticalWatchpoint {
  id: ValidWatchpointId;
  volume: number;
  stepId: string;
  title: string;
  summary: string;
  severity: 'high' | 'medium' | 'low';
}

// Synced 1:1 (exact IDs and order) with src/lib/storage.ts VALID_WATCHPOINT_IDS
export const CRITICAL_WATCHPOINTS: CriticalWatchpoint[] = [
  {
    id: 'wp-sunken-temple-3-chests',
    volume: 3,
    stepId: 'vol3-04',
    title: 'The Sunken Temple’s Secret — Non-Repeatable 3-Chest Area',
    summary:
      'Intervention Quest “The Sunken Temple’s Secret” cannot be replayed once cleared. It permanently opens Secret Quacheon 7 with 3 chests required for Treasure Liberator — loot all 3 chests right away (and note the optional one-time Shantotto victory dialogue).',
    severity: 'high',
  },
  {
    id: 'wp-41-interventions-before-true-boss',
    volume: 4,
    stepId: 'vol4-07',
    title: 'Clear All 41 Base Interventions Before Operation Salvation',
    summary:
      'Finish all 41 Base Intervention Quests (82 Arma Gems) before telling Serafie “Yes” for Operation Salvation so EX Dungeons A, B, and C unlock immediately upon the True Ending without re-fighting the final boss.',
    severity: 'high',
  },
  {
    id: 'wp-99-mirajewel-cap',
    volume: 5,
    stepId: 'vol5-03',
    title: 'Hard 99-Mirajewel Inventory Cap',
    summary:
      'You can hold at most 99 Mirajewels at once. Discard duplicate low-tier jewels before finishing Mirage Boards or claiming Champion Jewels (especially Noctis’s Jewel after Besaid fishing).',
    severity: 'high',
  },
  {
    id: 'wp-sandstalker-maduin',
    volume: 4,
    stepId: 'vol4-01',
    title: 'Sandstalker Maduin Memento — Base vs. Maxima Turn Rule',
    summary:
      'Win “The Five Cogna Lords: Figaro” with 0 player unit deaths to earn Maduin Memento. Base counts enemy turns (<20 total turns = 10 player turns); Maxima patched enemy turns out (<20 player turns).',
    severity: 'medium',
  },
  {
    id: 'wp-unstacked-lann-quacho',
    volume: 3,
    stepId: 'vol3-04',
    title: 'Unstacked Lann Finishing Blow on Quacho Queen',
    summary:
      'For “Accursed Man-thing!”, Lann MUST be unstacked when landing the final hit on Quacho Queen. Missed it in Ch. 18? Revisit the Sunken Temple throne room and speak to her as Reynn anytime.',
    severity: 'medium',
  },
  {
    id: 'wp-jiant-form-town-chests',
    volume: 1,
    stepId: 'vol1-02',
    title: 'Switch to Jiant Form for 9 Elevated Town Chests',
    summary:
      'Nine trophy-counting chests sit on high ledges or rooftops unreachable as Lilikin: Cornelia, Sherlotta’s Solace, Saronia Harbor (×2), Agarthir, Nibelheim, Tometown Library, Port Besaid, and Airship Interior.',
    severity: 'medium',
  },
  {
    id: 'wp-temporary-cogna-lockout',
    volume: 3,
    stepId: 'vol3-06',
    title: 'Temporary Late-Game Town Lockout (Reopens Postgame)',
    summary:
      'Several towns (including Saronia Harbor and Agarthir) close temporarily during the Chapter 20–Postscript world crisis. Nothing is lost permanently — every location reopens after the True Ending.',
    severity: 'low',
  },
  {
    id: 'wp-silver-star-100-boards',
    volume: 5,
    stepId: 'vol5-02',
    title: 'Silver Stars Count Toward 100 Mastered Mirage Boards',
    summary:
      'Each completed transfiguration line awards a Silver Star and counts as +1 toward Legendary Caretaker. Gold Stars (100% genus sync) are optional; prioritize Lv. 45–60 standalone ★ and DLC boards in EX Dungeon Z.',
    severity: 'medium',
  },
];

// Synced 1:1 with STORY_WALKTHROUGH in src/data/storyWalkthrough.ts
export const WALKTHROUGH_VOLUME_META: WalkthroughVolumeMeta[] = [
  {
    volume: 1,
    volumeCode: 'Volume I · Awakening',
    shortLabel: 'Vol. I',
    safeTitle: 'Volume I — Nine Wood Hills, Cornelia, Icicle Ridge & Saronia',
    realTitle: 'Volume I — Nine Wood Hills, Cornelia, Icicle Ridge & Saronia',
    chapterSpan: 'Prologue – Chapter 9',
    regions: 'Nine Wood Hills, Cornelia, Ice Region & Saronia',
    summary:
      'Awaken in Nine Wood Hills, master Stacking and Prismtunities, unlock the Girl’s Tearoom and Coliseum, collect early Jiant town chests, clear all 20 Saronia Docks chests (including the Ghost Ship), and cross the Low Seas.',
    watchpointBanner:
      'JIANT TOWN CHESTS & SARONIA DOCKS: Switch to Jiant form in Cornelia, Sherlotta’s Solace, and Saronia Harbor (×2); Saronia Docks holds 20 exact chests (including 11 on the Ghost Ship and 3 Mimics).',
    noteKey: 'vol-1',
    stepCount: 7,
    stepIds: ['vol1-01', 'vol1-02', 'vol1-03', 'vol1-04', 'vol1-05', 'vol1-06', 'vol1-07'],
    hasWatchpoint: true,
  },
  {
    volume: 2,
    volumeCode: 'Volume II · Prophecy',
    shortLabel: 'Vol. II',
    safeTitle: 'Volume II — Dragon Scars, Valley Seven, Figaro & Mako Reactor 0',
    realTitle: 'Volume II — Dragon Scars, Valley Seven, Figaro & Mako Reactor 0',
    chapterSpan: 'Chapter 10 – Chapter 15',
    regions: 'Babil Region & Desert Region (Dragon Scars, Figaro, Mako Reactor 0)',
    summary:
      'Unlock Maxima Avatar Change Champion Jewels after Mega Red Dragon, claim the first Keys of Prophecy, bring a Flan to Caravan for Her Jiggly Highness, clear Figaro’s Underground Prison, and conquer Mako Reactor 0.',
    watchpointBanner:
      'CARAVAN FLAN TIP & EARLY JEWELS: Keep a Flan in your active party when visiting Caravan so “Her Jiggly Highness” appears, and check the Girl’s Tearoom after Mega Red Dragon for your first Champion Jewels.',
    noteKey: 'vol-2',
    stepCount: 7,
    stepIds: ['vol2-01', 'vol2-02', 'vol2-03', 'vol2-04', 'vol2-05', 'vol2-06', 'vol2-07'],
    hasWatchpoint: true,
  },
  {
    volume: 3,
    volumeCode: 'Volume III · Convergence',
    shortLabel: 'Vol. III',
    safeTitle: 'Volume III — Big Bridge, Train Graveyard, Besaid & Crystal Tower',
    realTitle: 'Volume III — Big Bridge, Besaid, Crystal Tower & The Ultima Gate',
    chapterSpan: 'Chapter 16 – Chapter 20',
    regions: 'Eclipsed Region, Besaid Region, Nonary Region & Balamb Garden',
    summary:
      'Duel Gilgamesh on Big Bridge, clear all 5 Train Graveyard Murkrifts, land an unstacked Lann finishing blow on Quacho Queen, assemble all Four Keys of Prophecy, ascend the Crystal Tower, and reach Balamb Garden.',
    watchpointBanner:
      'UNSTACKED LANN & TEMPORARY LOCKOUT: Unstack Lann before finishing Quacho Queen for “Accursed Man-thing!”; Chapter 20 temporarily locks some towns until after the True Ending (nothing is permanently missable).',
    noteKey: 'vol-3',
    stepCount: 6,
    stepIds: ['vol3-01', 'vol3-02', 'vol3-03', 'vol3-04', 'vol3-05', 'vol3-06'],
    hasWatchpoint: true,
  },
  {
    volume: 4,
    volumeCode: 'Volume IV · Salvation',
    shortLabel: 'Vol. IV',
    safeTitle: 'Volume IV — Five Cogna Lords, Castle Exnine & True Ending',
    realTitle: 'Volume IV — Castle Exnine, Brandelis, Seven Pleiades & Exnine Bahamut',
    chapterSpan: 'Chapter 21 & Postscript',
    regions: 'Airship World Map, The Chainroad, Castle Exnine & Girl’s Tearoom',
    summary:
      'Sweep all 6 Airship Murkrifts and Five Cogna Lords (including Maduin Memento in Sandstalker), reach the Normal Ending in Castle Exnine, reload for the Postscript’s Seven Pleiades, clear all 41 Base Interventions, and unlock the True Ending.',
    watchpointBanner:
      '41-INTERVENTION EX GATE & QUACHEON 7: Open all 3 chests inside non-repeatable “The Sunken Temple’s Secret” and finish all 41 Base Interventions BEFORE accepting Operation Salvation so EX Dungeons A/B/C unlock immediately.',
    noteKey: 'vol-4',
    stepCount: 8,
    stepIds: [
      'vol4-01',
      'vol4-02',
      'vol4-03',
      'vol4-04',
      'vol4-05',
      'vol4-06',
      'vol4-07',
      'vol4-08',
    ],
    hasWatchpoint: true,
  },
  {
    volume: 5,
    volumeCode: 'Volume V · Maxima',
    shortLabel: 'Postgame',
    safeTitle: 'Volume V — EX Dungeons, 100-Board Mastery & Maxima Superbosses',
    realTitle: 'Volume V — EX Dungeons (XG), Garland, Immortal Dark Dragon & Enna Kros',
    chapterSpan: 'Postgame & Maxima Endgame',
    regions: 'EX Dungeons A/B/C/Z, Hidden Dungeon, Airship Seals & Coliseum',
    summary:
      'Grab the EXP Boost Mirajewel in EX Dungeon A, finish all 253 chests and XG in EX Dungeon Z, farm 100 Mirage Boards, collect all 20 Champion Jewels (incl. Noctis fishing), conquer Maxima’s superbosses, and sweep Coliseum Time Attacks.',
    watchpointBanner:
      '99-MIRAJEWEL CAP & SILVER STARS: Keep Mirajewels below 99 before claiming Noctis’s Jewel or mastering boards; Silver Stars count for 100-board mastery, and EX Dungeon Z Area 6 is the fastest XP spot in Grymoire.',
    noteKey: 'postgame-notes',
    stepCount: 8,
    stepIds: [
      'vol5-01',
      'vol5-02',
      'vol5-03',
      'vol5-04',
      'vol5-05',
      'vol5-06',
      'vol5-07',
      'vol5-08',
    ],
    hasWatchpoint: true,
  },
];
