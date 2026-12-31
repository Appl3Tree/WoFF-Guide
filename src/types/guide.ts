export type ScopeTag =
  | 'base'
  | 'maxima'
  | 'dlc'
  | 'postgame'
  | 'watchpoint'
  | 'platform-specific';

export type GuidePlatform = 'ps4' | 'steam' | 'xbox' | 'switch';

export type PlaystyleMode = 'story' | 'platinum' | '100%';

export type RecoveryStatus =
  | 'permanent'
  | 'irreversible-shift'
  | 'temporary-lockout'
  | 'recoverable'
  | 'inventory-cap';

export type ActiveView =
  | 'hub'
  | 'walkthrough'
  | 'mirages'
  | 'quests'
  | 'chests'
  | 'arena'
  | 'items'
  | 'trophies';

export type GrymoireRegion =
  | 'Nine Wood Hills'
  | 'Cornelia Region'
  | 'Ice Region'
  | 'Saronia & Low Seas'
  | 'Babil Region'
  | 'Desert Region'
  | 'Eclipsed Region'
  | 'Besaid Region'
  | 'Nonary Region'
  | 'Castle Exnine'
  | 'Girl’s Tearoom'
  | 'Girl’s Tearoom & EX'
  | 'Coliseum'
  | 'Airship World Map'
  | 'Global';

export type WalkthroughStepKind =
  | 'story'
  | 'boss'
  | 'watchpoint'
  | 'postscript'
  | 'ex-dungeon'
  | 'maxima';

export type SupportAbilityName =
  | 'Chill'
  | 'Flutter'
  | 'Sizzle'
  | 'Smash'
  | 'Zap'
  | 'Joyride'
  | 'Stroll';

export interface DungeonPuzzleSection {
  heading: string;
  warning?: string;
  steps: string[];
}

export interface MinigameQuickCue {
  label: string;
  value: string;
}

export interface BossQuickCard {
  boss: string;
  safeBoss?: string;
  weakness: string;
  immuneOrResist: string;
  keyDropOrImprism: string;
  staggerOrBreak: string;
  killMoveWarning: string;
}

export interface WalkthroughShopUnlockItem {
  item: string;
  cost: string;
  recommended?: boolean;
  note?: string;
}

export interface WalkthroughShopUnlock {
  shopId: string;
  shopName: string;
  trigger: string;
  currency: 'Gil' | 'Arma Gems';
  recommendedBuySummary: string;
  temporaryNote?: string;
  items: WalkthroughShopUnlockItem[];
}

export interface WalkthroughFieldNote {
  title: string;
  kind: 'encounter' | 'pickup' | 'npc' | 'rule';
  badge?: string;
  details: string;
}

export interface PreCutoffGateDefinition {
  id: string;
  volume: number;
  stepId: string;
  position: 'before' | 'after';
  title: string;
  subtitle: string;
  recoveryStatus: RecoveryStatus;
  recoveryLabel: string;
  storyIds: string[];
  platinumBaseIds: string[];
  platinumMaximaIds?: string[];
  hundredPercentIds: string[];
  safeMessage: string;
  warningSummary: string;
}

export interface CompanionMirrorSummary {
  playstyle: PlaystyleMode;
  focusMode: boolean;
  currentLabel: string;
  nextCutoff: string | null;
  updatedAt: string;
}

export interface WalkthroughStep {
  id: string;
  volume: number;
  chapterLabel: string;
  title: string;
  safeTitle?: string;
  region: GrymoireRegion;
  kind: WalkthroughStepKind;
  details: string;
  tactics?: string[];
  chestCount?: number;
  supportAbilities?: SupportAbilityName[];
  watchpointNote?: string;
  recoveryStatus?: RecoveryStatus;
  recoveryLabel?: string;
  bossQuickCards?: BossQuickCard[];
  shopUnlocks?: WalkthroughShopUnlock[];
  fieldNotes?: WalkthroughFieldNote[];
  linkedMirageIds?: string[];
  linkedInterventionIds?: string[];
  linkedMiniventureIds?: string[];
  linkedChestAreaIds?: string[];
  linkedMurkriftIds?: string[];
  linkedSecretAreaIds?: string[];
  linkedSwitchIds?: string[];
  linkedChampionIds?: string[];
  linkedColiseumIds?: string[];
  linkedMinigameIds?: string[];
  linkedAchievementIds?: string[];
  tags: ScopeTag[];
}

export interface WalkthroughVolume {
  volume: number;
  volumeCode: string;
  shortLabel: string;
  safeTitle: string;
  realTitle: string;
  chapterSpan: string;
  regions: string;
  summary: string;
  watchpointBanner?: string;
  noteKey: 'vol-1' | 'vol-2' | 'vol-3' | 'vol-4' | 'postgame-notes';
  steps: WalkthroughStep[];
}

export interface WalkthroughVolumeMeta {
  volume: number;
  volumeCode: string;
  shortLabel: string;
  safeTitle: string;
  realTitle: string;
  chapterSpan: string;
  regions: string;
  summary: string;
  watchpointBanner?: string;
  noteKey: 'vol-1' | 'vol-2' | 'vol-3' | 'vol-4' | 'postgame-notes';
  stepCount: number;
  stepIds: string[];
  hasWatchpoint: boolean;
}

export type MirageSize = 'S' | 'M' | 'L' | 'XL';
export type MirageRelease = 'Base' | 'Pre-Maxima DLC' | 'Maxima';

export interface MirageEntry {
  id: string;
  manualNumber: number;
  name: string;
  spoilerSafeName?: string;
  size: MirageSize;
  release: MirageRelease;
  family: string;
  boardId?: string;
  boardLine: string;
  masteryLevel?: number;
  isSuiGeneris?: boolean;
  imprismable: boolean;
  location: string;
  prismtunity: string;
  transfigInto?: string[];
  mementoRequired?: string;
  supportAbilities?: SupportAbilityName[];
  weaknesses?: string;
  drops?: string[];
  notes: string;
  tags: ScopeTag[];
}

export interface MirageBoardEntry {
  id: string;
  number: number;
  title: string;
  spoilerSafeTitle?: string;
  release: MirageRelease;
  memberIds: string[];
  memberNames: string[];
  masteryLevel: number;
  isSuiGeneris: boolean;
  notes: string;
  tags: ScopeTag[];
}

export interface InterventionQuest {
  id: string;
  number: number;
  title: string;
  release: 'Base' | 'Free DLC' | 'Maxima';
  costArmaGems: number;
  unlockCondition: string;
  storyMandatory?: boolean;
  trueEndingRequired?: boolean;
  repeatable: boolean;
  bossOrEnemies: string;
  rewards: string;
  trophyNote?: string;
  warningNote?: string;
  recoveryStatus?: RecoveryStatus;
  recoveryLabel?: string;
  tags: ScopeTag[];
}

export interface MiniventureEntry {
  id: string;
  number: number;
  title: string;
  town: string;
  giver: string;
  unlockCondition: string;
  objective: string;
  rewards: string;
  notes?: string;
  tags: ScopeTag[];
}

export interface ChestAreaEntry {
  id: string;
  number: number;
  area: string;
  volume: number;
  chapterRange: string;
  chestCount: number;
  mimicCount: number;
  jiantRequired?: boolean;
  supportRequired?: SupportAbilityName[];
  subAreaBreakdown: string;
  chestItems: string[];
  puzzleSolution?: DungeonPuzzleSection[];
  notoriousChests?: string;
  revisitNote: string;
  recoveryStatus?: RecoveryStatus;
  recoveryLabel?: string;
  tags: ScopeTag[];
}

export interface MurkriftEntry {
  id: string;
  number: number;
  name: string;
  spoilerSafeName?: string;
  scope: 'Dungeon' | 'Airship World Map' | 'Maxima';
  location: string;
  recommendedLevel: number | string;
  mirages: string;
  prismtunity: string;
  unlockNote?: string;
  tags: ScopeTag[];
}

export interface SecretAreaEntry {
  id: string;
  number: number;
  dungeon: string;
  secretAreaName: string;
  unlockMethod: string;
  requiredSupportOrSwitch: string;
  notableRewards: string;
  chestCount?: number;
  tags: ScopeTag[];
}

export interface PuzzleSwitchEntry {
  id: string;
  number: number;
  scope: 'Base' | 'Maxima Airship Seal';
  location: string;
  minWeight: number;
  element: 'Fire' | 'Ice' | 'Thunder' | 'Water' | 'Wind' | 'Earth';
  minResistance: number;
  unlocks: string;
  recommendedMirages?: string;
  routeNote?: string;
  tags: ScopeTag[];
}

export interface ChampionEntry {
  id: string;
  number: number;
  name: string;
  gameOrigin: string;
  release: 'Base' | 'Maxima' | 'DLC';
  hasBaseMedal: boolean;
  medalAbility?: string;
  medalGaugeCost?: 1 | 2;
  medalUnlock?: string;
  jewelTwin: 'Lann' | 'Reynn' | 'None';
  jewelActiveAbility?: string;
  jewelPassiveAbility?: string;
  jewelUnlock?: string;
  notes?: string;
  tags: ScopeTag[];
}

export interface ColiseumBoutEntry {
  id: string;
  number: number;
  boutName: string;
  release: 'Base' | 'Pre-Maxima DLC' | 'Maxima' | 'Time Attack';
  opponents: string;
  unlockCondition: string;
  prismtunity?: string;
  rewards: string;
  tactics?: string;
  tags: ScopeTag[];
}

export interface MinigameEntry {
  id: string;
  name: string;
  championTheme: string;
  release: 'Base' | 'Maxima';
  unlockQuest: string;
  replayLocation: string;
  rules: string;
  trophyRequirement: string;
  mementoOrJewelRequirement?: string;
  baseVsMaximaNote?: string;
  quickCues?: MinigameQuickCue[];
  strategyTips: string[];
  tags: ScopeTag[];
}

export interface ItemEntry {
  id: string;
  name: string;
  category: 'Consumable' | 'Combat Item' | 'Prism & Key' | 'NG+ / Maxima';
  effect: string;
  buyPrice?: string;
  sellPrice?: string;
  sources: string;
  notes?: string;
  tags: ScopeTag[];
}

export interface MirajewelEntry {
  id: string;
  name: string;
  category: 'Active' | 'Passive' | 'Stat Boost' | 'Champion Jewel';
  effect: string;
  source: string;
  twinRestriction?: 'Lann' | 'Reynn' | 'Either';
  notes?: string;
  tags: ScopeTag[];
}

export interface AbilitySeedEntry {
  id: string;
  name: string;
  category: 'Magic' | 'Physical' | 'Support' | 'Resistance' | 'Stat';
  effect: string;
  source: string;
  cost?: string;
  tags: ScopeTag[];
}

export interface ShopStockRow {
  item: string;
  type: string;
  cost: string;
  available: string;
}

export interface ShopSectionEntry {
  id: string;
  shopName: string;
  location: string;
  currency: 'Gil' | 'Arma Gems';
  unlockPhase: string;
  notes: string;
  items: ShopStockRow[];
}

export interface AchievementEntry {
  id: string;
  number: number;
  name: string;
  release: 'Base' | 'Maxima';
  psGrade?: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  xboxGamerscore: number;
  platforms: GuidePlatform[];
  conditionSafe: string;
  conditionReal?: string;
  guideTip: string;
  watchpoint?: boolean;
  tags: ScopeTag[];
}

export interface WoffPreferences {
  spoilerSafe: boolean;
  theme: 'light' | 'dark';
  platform: GuidePlatform;
  reviewedWatchpoints: string[];
  activeVolume: number;
  routeBookmark: string;
  hideCompleted: boolean;
  activeScopes: ScopeTag[];
}

export interface WoffProgressState {
  schemaVersion: 2;
  guideSlug: 'woff';
  checked: Record<string, true>;
  notes: Record<string, string>;
  preferences: WoffPreferences;
}

export type GuidePreferences = WoffPreferences;
export type GuidePersistedState = WoffProgressState;

export type SyncStatus =
  | 'local-only'
  | 'loading-cloud'
  | 'saved'
  | 'saving'
  | 'conflict'
  | 'error';

export interface SyncConflict {
  localState: WoffProgressState;
  cloudState: WoffProgressState;
  addedLocalIds: string[];
  addedCloudIds: string[];
  differingNoteKeys: string[];
  differingWatchpointIds: string[];
}

export interface SearchResultItem {
  id: string;
  title: string;
  foldedTitle: string;
  subtitle: string;
  badge: string;
  targetView: ActiveView;
  targetVolume?: number;
  targetAnchorId?: string;
  searchText: string;
  tags: ScopeTag[];
}
