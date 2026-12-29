// Strictly lazy lookup maps — NEVER imported by App.tsx, StorybookHubView.tsx, or entryBodies.tsx.
import {
  CHAMPIONS,
  COLISEUM_BOUTS,
  MINIGAMES,
  WOFF_ACHIEVEMENTS,
} from '../../data/arenaAndAchievements';
import { MIRAGE_MANUAL } from '../../data/mirageManual';
import {
  CHEST_AREAS,
  INTERVENTION_QUESTS,
  MINIVENTURES,
  MURKRIFTS,
  PUZZLE_SWITCHES,
  SECRET_AREAS,
} from '../../data/questsAndExploration';
import type {
  AchievementEntry,
  ChampionEntry,
  ChestAreaEntry,
  ColiseumBoutEntry,
  InterventionQuest,
  MinigameEntry,
  MiniventureEntry,
  MirageEntry,
  MurkriftEntry,
  PuzzleSwitchEntry,
  SecretAreaEntry,
} from '../../types/guide';

export const MIRAGE_BY_ID: ReadonlyMap<string, MirageEntry> = new Map(
  MIRAGE_MANUAL.map((m) => [m.id, m]),
);

export const INTERVENTION_BY_ID: ReadonlyMap<string, InterventionQuest> = new Map(
  INTERVENTION_QUESTS.map((q) => [q.id, q]),
);

export const MINIVENTURE_BY_ID: ReadonlyMap<string, MiniventureEntry> = new Map(
  MINIVENTURES.map((m) => [m.id, m]),
);

export const CHEST_AREA_BY_ID: ReadonlyMap<string, ChestAreaEntry> = new Map(
  CHEST_AREAS.map((c) => [c.id, c]),
);

export const MURKRIFT_BY_ID: ReadonlyMap<string, MurkriftEntry> = new Map(
  MURKRIFTS.map((m) => [m.id, m]),
);

export const SECRET_AREA_BY_ID: ReadonlyMap<string, SecretAreaEntry> = new Map(
  SECRET_AREAS.map((s) => [s.id, s]),
);

export const SWITCH_BY_ID: ReadonlyMap<string, PuzzleSwitchEntry> = new Map(
  PUZZLE_SWITCHES.map((s) => [s.id, s]),
);

export const CHAMPION_BY_ID: ReadonlyMap<string, ChampionEntry> = new Map(
  CHAMPIONS.map((c) => [c.id, c]),
);

export const COLISEUM_BY_ID: ReadonlyMap<string, ColiseumBoutEntry> = new Map(
  COLISEUM_BOUTS.map((b) => [b.id, b]),
);

export const MINIGAME_BY_ID: ReadonlyMap<string, MinigameEntry> = new Map(
  MINIGAMES.map((m) => [m.id, m]),
);

export const ACHIEVEMENT_BY_ID: ReadonlyMap<string, AchievementEntry> = new Map(
  WOFF_ACHIEVEMENTS.map((a) => [a.id, a]),
);
