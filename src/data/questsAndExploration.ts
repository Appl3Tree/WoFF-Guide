import type {
  ChestAreaEntry,
  InterventionQuest,
  MiniventureEntry,
  MurkriftEntry,
  PuzzleSwitchEntry,
  SecretAreaEntry,
} from '../types/guide';

export const INTERVENTION_QUESTS: InterventionQuest[] = [
  {
    "id": "int-01",
    "number": 1,
    "title": "The Girl Who Forgot Her Name",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Discover the Girl’s Tearoom.",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Bahamutian Soldier (x1), Goblin (x2)",
    "rewards": "Initial: Ether (x3) · Replay (0 Gems): Ether (x1)",
    "trophyNote": "Unlocks 'The Power of Fantasy' (first Intervention battle).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-02",
    "number": 2,
    "title": "Where Art Thou, Smoochy-Poo?",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 5 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Princess Goblin★ (x1)",
    "rewards": "Initial: Princess Goblin Memento (x1); Hi-Potion (x1) · Replay (0 Gems): Potion (x2)",
    "trophyNote": "Summon Warrior of Light's Champion Medal to deal the finishing blow on Princess Goblin★ for 'Love Tap'.",
    "warningNote": "Equip Warrior of Light's Champion Medal before starting so you can trigger 'Love Tap' on your first run (quest is freely repeatable if missed).",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "int-03",
    "number": 3,
    "title": "The Ice Bridge",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 8 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Shiva★ (x1)",
    "rewards": "Initial: Solid Frigicite (x2) · Replay (0 Gems): Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-04",
    "number": 4,
    "title": "Never Cross the Boss",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 8 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Undead Princess★ (x1)",
    "rewards": "Initial: Undead Princess Memento (x1); Holy Torch (x2) · Replay (0 Gems): Potion (x1)",
    "trophyNote": "Repeat 10 times total (replays cost 0 Arma Gems) to defeat Undead Princess★ 10 times for 'Never Give Up the Ghost'.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-05",
    "number": 5,
    "title": "A Grudge That Won’t Budge",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 8, \"The Girl Who Forgot Her Name,\" and \"Never Cross the Boss.\"",
    "repeatable": true,
    "bossOrEnemies": "Metalliskull (x3)",
    "rewards": "Initial: Metalliskull Memento (x1); Spider Silk (x2) · Replay (0 Gems): Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-06",
    "number": 6,
    "title": "Underdog Day",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 10 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Ifrit★ (x1)",
    "rewards": "Initial: Bomb Core (x2) · Replay (0 Gems): Bomb Fragment (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-07",
    "number": 7,
    "title": "A Duo of Three",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 10 and unlock the Coliseum.",
    "repeatable": true,
    "bossOrEnemies": "White Nakk (x1), Goblin Guard (x1), Black Nakk (x1) (Battle 1); Cockatrice (x1), Right Claw (x1), White Nakk (x1) (Battle 2); Ahriman (x1), Goblin Guard (x1), Black Nakk (x1), Cockatrice (x1) (Battle 3)",
    "rewards": "Initial: Phoenix Pinion (x1) · Replay (0 Gems): Phoenix Down (x1)",
    "trophyNote": "Unlocks 'The Cranberry Knights' (resolve the Coliseum phenomenon).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-08",
    "number": 8,
    "title": "Treasure Island, Ahoy!",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 10, meet Rikku, and complete \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Mimic (x3)",
    "rewards": "Initial: Adamantoise Memento (x1); Dragon Scale (x2) · Replay (0 Gems): Fish Scale (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-09",
    "number": 9,
    "title": "I Hate Lightning!",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 10, meet Rikku, and complete both \"The Girl Who Forgot Her Name\" and \"Treasure Island, Ahoy!.\"",
    "repeatable": true,
    "bossOrEnemies": "Mimic (x1) (Battle 1); Mimic Queen (x1) (Battle 2)",
    "rewards": "Initial: Mimic Queen Memento (x1); Elixir (x1) · Replay (0 Gems): Potion (x2)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-10",
    "number": 10,
    "title": "A Friendship Forged in Figaro",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 16 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Minigame / Story Event (No standard battle)",
    "rewards": "Initial: Remedy+ (x1) · Replay (0 Gems): Remedy (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-11",
    "number": 11,
    "title": "Ifrit Meets His Match",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 17 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Behemonster (x1)",
    "rewards": "Initial: Raise Seed (x1) · Replay (0 Gems): Phoenix Down (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-12",
    "number": 12,
    "title": "The Black Chocobo",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 17 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Hyperion (x1)",
    "rewards": "Initial: Hyperion Memento (x1); Haste Stone (x3) · Replay (0 Gems): Gysahl Greens (x2)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-13",
    "number": 13,
    "title": "Two Different Conversations",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear Chapter 18 and \"The Girl Who Forgot Her Name.\"",
    "repeatable": true,
    "bossOrEnemies": "Gilgamesh (x1)",
    "rewards": "Initial: Confuse Seed (x1) · Replay (0 Gems): Hi-Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-14",
    "number": 14,
    "title": "Chocolatte’s Master",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Available after the Cogna invade in Chapter 21 and both \"The Girl Who Forgot Her Name\" and \"The Black Chocobo\" have been completed.",
    "repeatable": true,
    "bossOrEnemies": "Mecha Chocobo★ (x1)",
    "rewards": "Initial: Mecha Chocobo Memento (x1); Bravery Seed (x1) · Replay (0 Gems): Gysahl Greens (x5)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-15",
    "number": 15,
    "title": "I Have Awaited This Day...",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Available after the Cogna invade in Chapter 21 and \"The Girl Who Forgot Her Name\" has been completed.",
    "repeatable": true,
    "bossOrEnemies": "Bahamutian Soldier (x1), Brothertaur (x2)",
    "rewards": "Initial: Reflect Seed (x1) · Replay (0 Gems): Hi-Potion (x1)",
    "trophyNote": "Unlocks 'An Inseparable Pair' (team up with Gilgamesh against the Bahamutian Soldier).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-16",
    "number": 16,
    "title": "Chosen by the Tribe",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Available after the Cogna invade in Chapter 21 and \"The Girl Who Forgot Her Name\" has been completed.",
    "repeatable": true,
    "bossOrEnemies": "Elefenrir (x1)",
    "rewards": "Initial: Elefenrir Memento (x1); Resist Strength ↓ Seed (x1) · Replay (0 Gems): Hi-Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-17",
    "number": 17,
    "title": "Steel That Forges Destinies",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Available after the Cogna invade in Chapter 21 and \"The Girl Who Forgot Her Name\" has been completed.",
    "repeatable": true,
    "bossOrEnemies": "Elite Entom (x1)",
    "rewards": "Initial: Elite Entom Memento (x1); Mega-Potion (x1) · Replay (0 Gems): Hi-Potion (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-18",
    "number": 18,
    "title": "The Unwritten Future",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Available after the Cogna invade in Chapter 21 and \"The Girl Who Forgot Her Name\" has been completed.",
    "repeatable": true,
    "bossOrEnemies": "Memecoleous (x1)",
    "rewards": "Initial: Bio Seed (x1) · Replay (0 Gems): Phoenix Pinion (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-19",
    "number": 19,
    "title": "The Five Cogna Lords: Figaro",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Hear a rumor from Serafie aboard the airship.",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Entom Soldier stack (Entom Soldier, Security Eye) (x1); Death Machine stack (Death Machine, Security Eye) (x1) or Entom Soldier stack (Entom Soldier, Security Eye) (x1), Magna Roader (Purple) (x1) or Entom Soldier stack (Entom Soldier, Searcher) (x1)",
    "rewards": "Initial: Entom Soldier Memento (x1); Hi-Potion (x2); Maduin Memento (Complete mini-game without losing any units) (x1) · Replay (0 Gems): Potion (x2)",
    "trophyNote": "Win Sandstalker 10 times across here or the Twins' Room for 'Magitek Knight'; win with 0 casualties (<20 total turns Base / <20 player turns Maxima) for Maduin Memento.",
    "warningNote": "Base vs. Maxima Sandstalker Patch: Base counts enemy turns (<20 total turns = 10 player turns) with 0 unit deaths for Maduin Memento; Maxima patched enemy turns out (<20 player turns, 0 deaths).",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "int-20",
    "number": 20,
    "title": "The Five Cogna Lords: Cornelia, Part I",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Hear a rumor from Serafie aboard the airship.",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Ramewl★ (Complete mini-game) (x1)",
    "rewards": "Initial: Ramewl Memento (x1); Hi-Ether (x2) · Replay (0 Gems): Ether (x2)",
    "trophyNote": "Finish Nebula Storm in under 1:00 (here or in the Twins' Room) for 'The Fast and the Nebulous'.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-21",
    "number": 21,
    "title": "The Five Cogna Lords: Cornelia, Part II",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear \"The Five Cogna Lords: Cornelia, Part I.\"",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Omega (x1)",
    "rewards": "Initial: Omega Memento (x1); Phoenix Pinion (x2) · Replay (0 Gems): Phoenix Down (x2)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-22",
    "number": 22,
    "title": "The Five Cogna Lords: Nibelheim",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Hear a rumor from Serafie aboard the airship.",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Supraltima Weapon (x1)",
    "rewards": "Initial: Remedy (x2) · Replay (0 Gems): Pick-Me-Up (x2)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-23",
    "number": 23,
    "title": "The Five Cogna Lords: Tometown, Part I",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Hear a rumor from Serafie aboard the airship.",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Minigame / Story Event (No standard battle)",
    "rewards": "Initial: Hi-Potion (x2) · Replay (0 Gems): Potion (x2)",
    "trophyNote": "Score 5,000+ pts in Whack-a-Cactuar (best replayed in the Twins' Room) for 'Zip Zip WHACK!'.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-24",
    "number": 24,
    "title": "The Five Cogna Lords: Tometown, Part II",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear \"The Five Cogna Lords: Tometown, Part I.\"",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "War Machine (x1)",
    "rewards": "Initial: War Machine Memento (x1); Hi-Ether (x2) · Replay (0 Gems): Ether (x2)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-25",
    "number": 25,
    "title": "The Five Cogna Lords: Port Besaid",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Hear a rumor from Serafie aboard the airship.",
    "storyMandatory": true,
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Einhänder (x1)",
    "rewards": "Initial: Einhänder Memento (x1); Phoenix Pinion (x2) · Replay (0 Gems): Phoenix Down (x2)",
    "trophyNote": "Score 3,000+ pts in Einhänder Invasion (best replayed in the Twins' Room) for 'Blitzball Ace'; clearing all Five Cogna Lords unlocks 'The Final Reckoning'.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-26",
    "number": 26,
    "title": "The Sad Spiral",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": true,
    "bossOrEnemies": "Nirvalefor (x1) (Battle 1); Ultima Weapon (x1) (Battle 2)",
    "rewards": "Initial: Nirvalefor Memento (x1); Resist Magic ↓ Seed (x1) · Replay (0 Gems): Hi-Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-27",
    "number": 27,
    "title": "The Sunken Temple’s Secret",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": false,
    "bossOrEnemies": "Shantotto (x1) (Battle 1); Cenchos (x1) (Battle 2)",
    "rewards": "Initial: Cenchos Memento (x1); Watera Seed (x1) (One-time clear; non-repeatable)",
    "trophyNote": "Opens Secret Quacheon 7 (Secret Area #14 for 'Thirst for the Undiscovered' + 3 chests for 'Treasure Liberator').",
    "warningNote": "ONE-TIME NON-REPEATABLE QUEST: Cannot be replayed once cleared. Enter Sunken Temple — Secret Quacheon 7 and open ALL 3 treasure chests immediately; Phase 1 Shantotto (360k HP) also has optional one-time victory dialogue if defeated instead of surviving.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "int-28",
    "number": 28,
    "title": "The Eye of the Desert",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": true,
    "bossOrEnemies": "Omega Bane (x1)",
    "rewards": "Initial: Omega Bane Memento (x1); Resist Evasion ↓ Seed (x1) · Replay (0 Gems): Hi-Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-29",
    "number": 29,
    "title": "Fire Drill",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests and call Ramuh to the Coliseum by imprisming Ifrit and Shiva.",
    "repeatable": true,
    "bossOrEnemies": "Ifreeta★ (x1)",
    "rewards": "Initial: Ifreeta Memento (x1); Hi-Potion (x2) · Replay (0 Gems): Hi-Potion (x1)",
    "trophyNote": "Unlocks 'Soul Eater' (chastise the fugitive Ifreeta).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-30",
    "number": 30,
    "title": "Finger-Whistle Crisis",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": true,
    "bossOrEnemies": "Bismarck (x1)",
    "rewards": "Initial: Bismarck Memento (x1); Resist Magic Defense ↓ Seed (x1) · Replay (0 Gems): Hi-Potion (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-31",
    "number": 31,
    "title": "For Friends or Vengeance",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": true,
    "bossOrEnemies": "Iron Muscles (x1)",
    "rewards": "Initial: Iron Muscles Memento (x1); Resist Defense ↓ Seed (x1) · Replay (0 Gems): Phoenix Pinion (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-32",
    "number": 32,
    "title": "Investigating the Garden",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": true,
    "bossOrEnemies": "Einhänder (x1), Security Eye (x1), Magna Roader (Purple) (x1)",
    "rewards": "Initial: Mega-Ether (x2) · Replay (0 Gems): Hi-Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-33",
    "number": 33,
    "title": "Freak of Nature",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": true,
    "bossOrEnemies": "Ultros★ (x1)",
    "rewards": "Initial: Ultros Memento (x1); Thundara Seed (x1) · Replay (0 Gems): Hi-Ether (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-34",
    "number": 34,
    "title": "Operation Opera",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests and complete \"Freak of Nature.\"",
    "repeatable": true,
    "bossOrEnemies": "Ultros★ (x1)",
    "rewards": "Initial: Water Spellstone (x1) · Replay (0 Gems): Dragon Scale (x2)",
    "trophyNote": "Unlocks 'Inking Up a Stink' (defeat Ultros in Tometown).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-35",
    "number": 35,
    "title": "A Smidge of Micro-Envy",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Complete \"Vestiges of Life.\"",
    "repeatable": true,
    "bossOrEnemies": "Diva Serafie (x1)",
    "rewards": "Initial: Siren Memento (x1); Diva Serafie Memento (x1); Wind Spellstone (x1) · Replay (0 Gems): Dragon Wing (x2)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-36",
    "number": 36,
    "title": "No One’s Tools",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Clear all \"The Five Cogna Lords\" quests.",
    "repeatable": true,
    "bossOrEnemies": "Golem Head (x3)",
    "rewards": "Initial: Golem Head Memento (x1); Mega-Potion (x1) · Replay (0 Gems): Hi-Potion (x1)",
    "tags": [
      "base"
    ]
  },
  {
    "id": "int-37",
    "number": 37,
    "title": "The Demon Dyad Revealed",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Reach the Postscript.",
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Bahamut★ (x1)",
    "rewards": "Initial: Bahamut prismarium; Phoenix Pinion (x2); Girl's Diary, Entry 7 · Replay (0 Gems): Phoenix Down (x2)",
    "trophyNote": "Required for the Postscript's Seven Pleiades ('The Dyad's Servants').",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "int-38",
    "number": 38,
    "title": "When the Past Still Haunts",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Reach the Postscript.",
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Diabolos★ (Battle 1) (x1); Diabolos★ (x1), Imp (x2) (Battle 2)",
    "rewards": "Initial: Diabolos Memento (x1); Remedy (x2); Diabolos prismarium; Girl's Diary, Entry 8 · Replay (0 Gems): Pick-Me-Up (x2)",
    "trophyNote": "Required for the Postscript's Seven Pleiades ('The Dyad's Servants').",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "int-39",
    "number": 39,
    "title": "Ancestral Acrimony",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Reach the Postscript.",
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Leviathan★ (x1)",
    "rewards": "Initial: Leviathan Memento (x1); Hi-Potion (x2); Leviathan prismarium; Girl's Diary, Entry 9 · Replay (0 Gems): Potion (x2)",
    "trophyNote": "Required for the Postscript's Seven Pleiades ('The Dyad's Servants').",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "int-40",
    "number": 40,
    "title": "A Clash of Swords",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Reach the Postscript.",
    "trueEndingRequired": true,
    "repeatable": true,
    "bossOrEnemies": "Odin★ (x1)",
    "rewards": "Initial: Odin Memento (x1); Hi-Ether (x2); Odin prismarium; Girl's Diary, Entry 10 · Replay (0 Gems): Ether (x2)",
    "trophyNote": "Required for the Postscript's Seven Pleiades ('The Dyad's Servants').",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "int-41",
    "number": 41,
    "title": "Cold, Hard Justice",
    "release": "Base",
    "costArmaGems": 2,
    "unlockCondition": "Complete \"A Clash of Swords\" and call Ramuh to the Coliseum by imprisming Ifrit and Shiva.",
    "repeatable": true,
    "bossOrEnemies": "Shivalry★ (x1) (Battle 1); Golden Flan (x1) (Battle 2)",
    "rewards": "Initial: Shivalry Memento (x1); Blizzara Seed (x1) · Replay (0 Gems): Solid Frigicite (x1)",
    "trophyNote": "Unlocks 'It's Just Justice' and completes all 41 Base Interventions for 'Transcender of Time' (replay 1–2 early quests on Xbox One if the unlock stalls).",
    "warningNote": "Clear all 41 Base Interventions BEFORE telling Serafie 'Yes' for Operation Salvation so EX Dungeons A, B, and C open immediately after the True Ending.",
    "tags": [
      "base",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "int-42",
    "number": 42,
    "title": "A Bridge’s Woes",
    "release": "Free DLC",
    "costArmaGems": 0,
    "unlockCondition": "Unlocked by acquiring the DLC \"Secret Memory\" Key Item",
    "repeatable": true,
    "bossOrEnemies": "Omega God (x1)",
    "rewards": "Initial: Omega God prismarium; Resist Accuracy ↓ Seed (x1) · Replay (0 Gems): Hi-Potion (x1)",
    "trophyNote": "Free DLC quest (Secret Memory Key Item) — NOT required for 'Transcender of Time', awards Omega God Prismarium.",
    "tags": [
      "dlc",
      "postgame"
    ]
  },
  {
    "id": "int-43",
    "number": 43,
    "title": "Bloom in the Moonlight",
    "release": "Maxima",
    "costArmaGems": 2,
    "unlockCondition": "Clear the Postscript. Maxima version only.",
    "repeatable": true,
    "bossOrEnemies": "Yojimbo (x1), Gamit (x1), Daigoro (x1)",
    "rewards": "Initial: Mega-Potion (x1) · Replay (0 Gems): Hi-Potion (x1)",
    "trophyNote": "Maxima postgame quest — unlocks Cecil's Champion Jewel for purchase (2 Arma Gems) in the Girl's Tearoom.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "int-44",
    "number": 44,
    "title": "SOLDIER Honor",
    "release": "Maxima",
    "costArmaGems": 2,
    "unlockCondition": "Clear the \"Bloom in the Moonlight\" quest.",
    "repeatable": true,
    "bossOrEnemies": "Zack (x1)",
    "rewards": "Initial: Mega-Ether (x1) · Replay (0 Gems): Hi-Ether (x1)",
    "trophyNote": "Maxima postgame quest — unlocks Zack's Champion Jewel for purchase (2 Arma Gems) in the Girl's Tearoom.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "int-45",
    "number": 45,
    "title": "Angel in the Flower Field",
    "release": "Maxima",
    "costArmaGems": 2,
    "unlockCondition": "Clear the \"SOLDIER Honor\" quest.",
    "repeatable": true,
    "bossOrEnemies": "Shiva-Ixion (x1)",
    "rewards": "Initial: Mega Phoenix (x1) · Replay (0 Gems): Phoenix Pinion (x1)",
    "trophyNote": "Maxima postgame quest — unlocks Serah's Champion Jewel for purchase (2 Arma Gems) in the Girl's Tearoom.",
    "tags": [
      "maxima",
      "postgame"
    ]
  }
];

export const MINIVENTURES: MiniventureEntry[] = [
  {
    "id": "mini-01",
    "number": 1,
    "title": "Best Helm in the Realm",
    "town": "Cornelia",
    "giver": "Guard in main square, Cornelia",
    "unlockCondition": "Chapter 2",
    "objective": "Deliver 1 Earth Hammer",
    "rewards": "Hi-Potion ×2",
    "notes": "Found in The Nether Nebula, or buy from Chocolatte Mart after Chapter 9.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-02",
    "number": 2,
    "title": "Who Watches the Watchplains",
    "town": "Cornelia",
    "giver": "Citizen by save point, Cornelia",
    "unlockCondition": "Chapter 5",
    "objective": "Defeat 8 Goblins",
    "rewards": "Phoenix Down ×2",
    "notes": "Found in the Watchplains. Stay in Backroad 1.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-03",
    "number": 3,
    "title": "Needle for Speedle",
    "town": "Agarthir",
    "giver": "Citizen in Agarthir",
    "unlockCondition": "Chapter 10",
    "objective": "Defeat 3 cactuars",
    "rewards": "Gysahl Greens ×3",
    "notes": "Cactuars spawn in The Phantom Sands — defeat them (imprisming does NOT count toward the kill counter).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-04",
    "number": 4,
    "title": "The Birthday Present",
    "town": "Nibelheim",
    "giver": "Citizen by chest, Nibelheim",
    "unlockCondition": "Chapter 11",
    "objective": "Deliver 3 Dragon Scales",
    "rewards": "Fira Seed ×1",
    "notes": "Buy from Chocolatte Mart.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-05",
    "number": 5,
    "title": "Hot Hot Hunting",
    "town": "Nibelheim",
    "giver": "Citizen by shop sign, Nibelheim",
    "unlockCondition": "Chapter 12",
    "objective": "Defeat 5 Mirages in Valley Seven",
    "rewards": "Hi-Potion ×3",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-06",
    "number": 6,
    "title": "Her Jiggly Highness",
    "town": "Desert Caravan",
    "giver": "Girl in Caravan near the portal",
    "unlockCondition": "Chapter 13",
    "objective": "Imprism the Flan Princess",
    "rewards": "Megalixir ×1",
    "notes": "Have any Flan-family Mirage in your active party when speaking to the girl in Caravan so the request triggers; imprism Flan Princess in Windswept Mire Secret Fen.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mini-07",
    "number": 7,
    "title": "Taking Care of Bizzy-izzyness I",
    "town": "Desert Caravan",
    "giver": "Merchant outside the Caravan",
    "unlockCondition": "Chapter 13",
    "objective": "Deliver 3 Dragon Wings",
    "rewards": "Hi-Ether ×2",
    "notes": "Buy from Chocolatte.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-08",
    "number": 8,
    "title": "Taking Care of Bizzy-izzyness II",
    "town": "Desert Caravan",
    "giver": "Merchant outside the Caravan",
    "unlockCondition": "Chapter 13 (clear previous Bizzy-izzyness step)",
    "objective": "Deliver 2 Healing Springs",
    "rewards": "Elixir ×1",
    "notes": "Mist Dragons in Underground Prison — Secret Ophian. Equip the Treasure Hunter Mirajewel to make getting this drop more likely.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-09",
    "number": 9,
    "title": "Taking Care of Bizzy-izzyness III",
    "town": "Desert Caravan",
    "giver": "Merchant outside the Caravan",
    "unlockCondition": "Chapter 15 (clear previous Bizzy-izzyness step)",
    "objective": "Deliver 3 Lightning Spellstones",
    "rewards": "Watera Seed ×1",
    "notes": "You get 2 from completing the Coliseum fight Team Yellow 1. The first time you get them from a chest is 4 in Chapter 15.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-10",
    "number": 10,
    "title": "Taking Care of Bizzy-izzyness IV",
    "town": "Desert Caravan",
    "giver": "Merchant outside the Caravan",
    "unlockCondition": "Chapter 16 (clear previous Bizzy-izzyness step)",
    "objective": "Deliver 5 Star Curtains",
    "rewards": "Aerora Seed ×1",
    "notes": "Found in a chest on the Ghost Ship in Saronia Docks. Completing the Time Attack for Test of Might 5 also awards a Star Curtain — around Lv. 50, exploiting weaknesses clears it cleanly.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-11",
    "number": 11,
    "title": "Taking Care of Bizzy-izzyness V",
    "town": "Desert Caravan",
    "giver": "Merchant outside the Caravan",
    "unlockCondition": "Chapter 16 (clear previous Bizzy-izzyness step)",
    "objective": "Deliver 3 Fire Spellstones",
    "rewards": "Megalixir ×1",
    "notes": "You get 2 from the first time of doing Bombs Away 2, and 2 from The Nebula Nitwits. Fire Spellstones are farmable from Buer, Nightmare Bombs, and Ifreeta — never missable.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mini-12",
    "number": 12,
    "title": "The Battle for Teatime I",
    "town": "Figaro Castle",
    "giver": "Woman on top of Figaro Castle",
    "unlockCondition": "Chapter 15",
    "objective": "Defeat 5 Red Captains",
    "rewards": "Remedy ×3",
    "notes": "Found in the Watchplains - Backroad 2 and Backroad 3",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-13",
    "number": 13,
    "title": "The Battle for Teatime II",
    "town": "Figaro Castle",
    "giver": "Woman on top of Figaro Castle",
    "unlockCondition": "Chapter 16 (clear previous Battle for Teatime step)",
    "objective": "Defeat 3 Malboros",
    "rewards": "Hi-Ether ×2",
    "notes": "Found in the Windswept Mire - Fen 2, Fen 3.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-14",
    "number": 14,
    "title": "The Battle for Teatime III",
    "town": "Figaro Castle",
    "giver": "Woman on top of Figaro Castle",
    "unlockCondition": "Chapter 16 (clear previous Battle for Teatime step)",
    "objective": "Defeat 5 Unicorns",
    "rewards": "X-Potion ×2",
    "notes": "Found in The Crystal Tower — Third Floor.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-15",
    "number": 15,
    "title": "Picking Up the Slacker’s Slack",
    "town": "Figaro Castle",
    "giver": "Guard by stairs in Figaro Castle",
    "unlockCondition": "Chapter 15",
    "objective": "Defeat 10 Sand Worms",
    "rewards": "Earth Spellstone ×1",
    "notes": "Near the save point in The Phantom Sands.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-16",
    "number": 16,
    "title": "Mirage Pandemonium",
    "town": "Tometown of the Ancients",
    "giver": "Man by portal in Tometown",
    "unlockCondition": "Chapter 18",
    "objective": "Defeat 10 Mirages in The Train Graveyard",
    "rewards": "Phoenix Pinion ×2",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-17",
    "number": 17,
    "title": "The Spellstone Scholar",
    "town": "Tometown of the Ancients",
    "giver": "Man in passage opposite portal in Tometown",
    "unlockCondition": "Chapter 18",
    "objective": "Deliver 1 Wind + Earth Spellstone",
    "rewards": "Flare Seed ×1",
    "notes": "Completing The Reactor Pack 2 Coliseum fight for the first time gives you 2 Wind Spellstones. Completing Mountain Mirages 2 Coliseum fight for the first time gives you 2 Earth Spellstones. (As does Team Brown 2). Wind Spellstones are farmable from Tiamat, Coliseum Time Attacks, and Maxima Hidden Dungeon — never missable.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mini-18",
    "number": 18,
    "title": "The Scareseeker",
    "town": "Tometown of the Ancients",
    "giver": "Man in main plaza, Tometown",
    "unlockCondition": "Chapter 18",
    "objective": "Imprism an Undead Mirage",
    "rewards": "Darkness Seed ×1",
    "notes": "For example, Deathskull",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-19",
    "number": 19,
    "title": "Dancer’s Dilemma",
    "town": "Eclipsed Region Train Station",
    "giver": "Woman in station, Eclipsed Region",
    "unlockCondition": "Chapter 18",
    "objective": "Imprism a Lady Mirage",
    "rewards": "Cure Seed ×1, Hi-Ether ×2",
    "notes": "Show any female-type Mirage (such as Shiva, Mishiva, Shivalry, Undead Princess, or Princess Goblin) at Eclipsed Region Station.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-20",
    "number": 20,
    "title": "Scaling the Walls of Love",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Man in main plaza, Port Besaid",
    "unlockCondition": "Chapter 18",
    "objective": "Deliver 5 Fish Scales",
    "rewards": "Water Spellstone ×1",
    "notes": "Buy from Chocolatte.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-21",
    "number": 21,
    "title": "The Young Mirage Hunter I",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18",
    "objective": "Produce a White Nakk",
    "rewards": "Ether ×2",
    "notes": "Imprism in Icicle Ridge or transfig a Black Nakk.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-22",
    "number": 22,
    "title": "The Young Mirage Hunter II",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18 (clear previous Young Mirage Hunter step)",
    "objective": "Produce a Water Toad",
    "rewards": "Hi-Potion ×2",
    "notes": "Imprism in Windswept Mire, or transfig the Lucky Toad you should have imprismed in the Windswept Mire when it gets to Level 35.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-23",
    "number": 23,
    "title": "The Young Mirage Hunter III",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18 (clear previous Young Mirage Hunter step)",
    "objective": "Produce a Mimic Queen",
    "rewards": "Hi-Ether ×2",
    "notes": "Complete the I Hate Lightning! Intervention Quest, and transfig a Mimic. If you get the Kobold Mimic from the Coliseum, level up that, and transfig it to a Mimic, and then spend the SP to get to the Mimic Queen.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-24",
    "number": 24,
    "title": "The Young Mirage Hunter IV",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18 (clear previous Young Mirage Hunter step)",
    "objective": "Produce a Malboro",
    "rewards": "Remedy+ ×2",
    "notes": "Transfig a Mandragora at level 19, or imprism one in the Windswept Mire.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-25",
    "number": 25,
    "title": "The Young Mirage Hunter V",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18 (clear previous Young Mirage Hunter step)",
    "objective": "Produce a Magitek Armor",
    "rewards": "Phoenix Pinion ×2",
    "notes": "Imprism one in the Underground Prison/Mako Reactor 0, or transfig a Searcher",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-26",
    "number": 26,
    "title": "The Young Mirage Hunter VI",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18 (clear previous Young Mirage Hunter step)",
    "objective": "Produce a Manticore",
    "rewards": "X-Potion ×2",
    "notes": "Imprism from a Murkrift in The Train Graveyard, or imprism a Sandicore in The Phantom Sands and level it to 42 to transfigure.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-27",
    "number": 27,
    "title": "The Young Mirage Hunter VII",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18 (clear previous Young Mirage Hunter step)",
    "objective": "Produce a Mordskull",
    "rewards": "Turbo Ether ×2",
    "notes": "Imprism in The Train Graveyard. Or imprism the Metalliskull from the Coliseum fight Local Ghoul, then level it up to transfig to a Deathskull, and at level 28, transfig it to a Mordskull.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-28",
    "number": 28,
    "title": "The Young Mirage Hunter VIII",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 18 (clear previous Young Mirage Hunter step)",
    "objective": "Produce a Mega Nightsqual",
    "rewards": "Mega-Potion ×2",
    "notes": "You can imprism this in the Sunken Temple, or imprism the Sharqual from the Murkrift in the Pyreglow Forest, and level it up to level 30 to transfig to a Nightsqual. Then transfig this to a Mega Nightsqual.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-29",
    "number": 29,
    "title": "The Young Mirage Hunter IX",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 19 (clear previous Young Mirage Hunter step)",
    "objective": "Produce Ramuh",
    "rewards": "Thundaga Seed ×1",
    "notes": "Ramuh★ from the Coliseum fight The Responsible One works for this.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-30",
    "number": 30,
    "title": "The Young Mirage Hunter X",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 19 (clear previous Young Mirage Hunter step)",
    "objective": "Produce Shiva",
    "rewards": "Blizzaga Seed ×1",
    "notes": "Shiva★ from the Coliseum fight The Nebula Nitwits works for this.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-31",
    "number": 31,
    "title": "The Young Mirage Hunter XI",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 19 (clear previous Young Mirage Hunter step)",
    "objective": "Produce Ifrit",
    "rewards": "Firaga Seed ×1",
    "notes": "Ifrit★ from the Coliseum fight The Nebula Nitwits works for this.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-32",
    "number": 32,
    "title": "The Young Mirage Hunter XII",
    "town": "Port Besaid / Besaid Shore",
    "giver": "Woman on pier, The Shore, Besaid",
    "unlockCondition": "Chapter 19 (clear previous Young Mirage Hunter step)",
    "objective": "Produce Tamamohimé",
    "rewards": "Elixir ×2, Megalixir ×1",
    "notes": "You won't be able to do this until you've completed the Vestiges of Life (Postscript). Transfig Tama after getting the Tamamohimé memento.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mini-33",
    "number": 33,
    "title": "A Plight for Sore Eyes",
    "town": "Balamb Garden",
    "giver": "Woman on Balamb Garden Deck",
    "unlockCondition": "Chapter 20",
    "objective": "Deliver 3 Eye Drops",
    "rewards": "Remedy+ ×3",
    "notes": "Buy from Chocolatte Mart.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-34",
    "number": 34,
    "title": "Research Assistant",
    "town": "Balamb Garden",
    "giver": "Woman in Balamb Garden Lobby",
    "unlockCondition": "Chapter 20",
    "objective": "Deliver 3 Bomb Fragments",
    "rewards": "Fire Spellstone ×1",
    "notes": "Buy from Chocolatte Mart.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mini-35",
    "number": 35,
    "title": "Taking Trouble by the Horns",
    "town": "Tometown of the Ancients",
    "giver": "Man in main plaza, Tometown",
    "unlockCondition": "Postscript",
    "objective": "Defeat 6 Minotaurs",
    "rewards": "Mega Phoenix ×2",
    "notes": "Found in Big Bridge - Segment 2 only.",
    "tags": [
      "base",
      "postgame"
    ]
  }
];

export const CHEST_AREAS: ChestAreaEntry[] = [
  {
    "id": "chest-01",
    "number": 1,
    "area": "Wellspring Woods",
    "volume": 1,
    "chapterRange": "Chapter 1",
    "chestCount": 2,
    "mimicCount": 0,
    "subAreaBreakdown": "Entrance clearing: 1 · Tutorial clearing near Behemoth Murkrift: 1",
    "chestItems": [
      "Entrance clearing (left): Potion ×3",
      "Tutorial clearing (right): Phoenix Down"
    ],
    "notoriousChests": "Revisit in EX Dungeon Z for a separate 1-chest tally.",
    "revisitNote": "Accessible anytime via Sylver Park or World Map.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-02",
    "number": 2,
    "area": "Cornelia (Town)",
    "volume": 1,
    "chapterRange": "Chapter 2",
    "chestCount": 1,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Cornelia upper building rooftop: 1",
    "chestItems": [
      "Upper building rooftop (Jiant form): Occult Fan, Issue 1"
    ],
    "notoriousChests": "Unreachable in Lilikin form — switch to Jiant form so Lann/Reynn can reach the high ledge.",
    "revisitNote": "Temporarily locked in Ch. 20; reopens post-True Ending.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-03",
    "number": 3,
    "area": "Cornelia Region",
    "volume": 1,
    "chapterRange": "Chapter 2",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Overworld path between Cornelia and Nether Nebula: 1",
    "chestItems": [
      "Overworld cliff path before Nether Nebula: Potion ×3"
    ],
    "notoriousChests": "Tucked along the cliffside path outside Cornelia.",
    "revisitNote": "Always accessible via World Map.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-04",
    "number": 4,
    "area": "The Nether Nebula",
    "volume": 1,
    "chapterRange": "Chapter 3",
    "chestCount": 9,
    "mimicCount": 0,
    "supportRequired": [
      "Smash",
      "Flutter",
      "Sizzle"
    ],
    "subAreaBreakdown": "Cavern 1: 1 · Cavern 2: 3 · Cavern 3: 3 (behind Earth 50 & Earth 75 switches) · Secret Cavern 4: 2",
    "chestItems": [
      "Cavern 1 (entrance path): Libra Mirajewel",
      "Cavern 2 (midway up ramps): Sleekstone",
      "Cavern 2 (past Gimme Golem, bottom path): Potion ×3",
      "Cavern 2 (Descend ledge to lower platform): Potion",
      "Cavern 3 (past first Earth 50 switch bridge): Phoenix Down",
      "Cavern 3 (past first Earth 50 switch bridge): Earth Hammer",
      "Cavern 3 (right path past second Earth 75 switch): Mega-Potion",
      "Secret Cavern 4 (winding left path — Smash/Flutter/Sizzle): Mega-Ether ×2",
      "Secret Cavern 4 (winding left path — Smash/Flutter/Sizzle): Mega Phoenix ×2"
    ],
    "notoriousChests": "Cavern 4 Secret Area requires both Smash and Flutter (plus Sizzle for ice barriers) to claim the final chests and starter trio.",
    "revisitNote": "Revisit once you have Smash, Flutter, and Sizzle Mirages.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-05",
    "number": 5,
    "area": "The Watchplains",
    "volume": 1,
    "chapterRange": "Chapter 4",
    "chestCount": 9,
    "mimicCount": 0,
    "supportRequired": [
      "Smash"
    ],
    "subAreaBreakdown": "Backroad 1: 3 · Backroad 2: 3 · Backroad 3: 2 · Secret Area (past exit gate): 1",
    "chestItems": [
      "Backroad 1 (semi-hidden against rock wall past entrance): Eye Drops ×3",
      "Backroad 1 (left promontory): Girl’s Diary, Entry 1",
      "Backroad 1 (across bridge around rock): Ether ×2",
      "Backroad 2 (inside goblin stockade opening): Cure Seed",
      "Backroad 2 (around fenced-off area): Eye Drops ×3",
      "Backroad 2 (left through natural archway past guard gate): Phoenix Down ×2",
      "Backroad 3 (left through gap in fence): Potion ×3",
      "Backroad 3 (by watchtower and trees near stairs): Wobblestopper ×2",
      "Secret Area (past exit gate, behind Black Chocochick): Ether ×10"
    ],
    "notoriousChests": "Walk left past the Backroad 3 exit gate to enter the Secret Area with Black Chocochick and the 9th chest.",
    "revisitNote": "Always accessible via World Map.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-06",
    "number": 6,
    "area": "Pyreglow Forest",
    "volume": 1,
    "chapterRange": "Chapter 5",
    "chestCount": 8,
    "mimicCount": 0,
    "supportRequired": [
      "Sizzle",
      "Flutter"
    ],
    "subAreaBreakdown": "Branch 1: 1 · Branch 2: 2 · Branch 3: 2 · Branch 4: 2 · Secret Branch 5 (pyrefly maze): 1",
    "chestItems": [
      "Branch 1 (on slight rise): Rememb Herb ×2",
      "Branch 2 (upper-left path): Phoenix Down",
      "Branch 2 (behind Sizzle brush): Thunder Seed",
      "Branch 3 (upper clearing): Gold Hourglass ×3",
      "Branch 3 (on branch near Murkrift): Wobblestopper ×2",
      "Branch 4 (right fork diversion): Remedy",
      "Branch 4 (left path dead end): HP+ Seed",
      "Secret Branch 5 (pyrefly maze, behind Magic Jar): Girl’s Diary, Entry 2"
    ],
    "notoriousChests": "Follow the glowing pyreflies in Branch 5 without taking a wrong turn to reach Magic Jar and the Secret Area chest.",
    "revisitNote": "Always accessible via World Map.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-07",
    "number": 7,
    "area": "Forest Lake",
    "volume": 1,
    "chapterRange": "Chapter 5",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Forest Clearing lakeside overlook after Pyreglow Forest: 1",
    "chestItems": [
      "Forest Clearing lakeside overlook: Teleport Stone"
    ],
    "notoriousChests": "Single overworld chest beside the shoreline.",
    "revisitNote": "Always accessible via Ice/Cornelia Region path.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-08",
    "number": 8,
    "area": "Ice Region (Sherlotta’s Solace)",
    "volume": 1,
    "chapterRange": "Chapter 6",
    "chestCount": 1,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Sherlotta’s Solace Inn upper shelf/balcony: 1",
    "chestItems": [
      "Sherlotta’s Solace Inn upper shelf (Jiant form): Rename Prism"
    ],
    "notoriousChests": "Switch to Jiant form inside/beside Sherlotta’s Solace (also examine the white cat in Maxima for Old Personal Posting 1).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-09",
    "number": 9,
    "area": "Icicle Ridge",
    "volume": 1,
    "chapterRange": "Chapters 6–7",
    "chestCount": 8,
    "mimicCount": 0,
    "supportRequired": [
      "Sizzle",
      "Smash",
      "Flutter"
    ],
    "subAreaBreakdown": "Slip 1: 2 · Slip 2: 2 · Slip 3: 2 · Secret Slip (11 Wt / 100 Earth switch): 1 · Slip 4: 1",
    "chestItems": [
      "Slip 1 (right through Sizzle ice blocks): Phoenix Down ×2",
      "Slip 1 (ice-slide puzzle to encased chest): Potion ×3",
      "Slip 2 (down slope platform): Blizzard Seed",
      "Slip 2 (down slope behind Sizzle block): Wobblestopper ×3",
      "Slip 3 (down-left ice block): Defense+ Mirajewel",
      "Slip 3 (outer route): Squishsparkly",
      "Secret Slip (past 11 Wt / 100 Earth switch & Holy Dragon): Elixir",
      "Slip 4 (down-right path from previous platform): Ether ×3"
    ],
    "notoriousChests": "Requires a 11+ Weight / 100+ Earth Resistance stack on the Slip 3 Puzzle Switch to reach Holy Dragon and the secret chest.",
    "revisitNote": "Revisit with high Earth Resistance Mirages.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-10",
    "number": 10,
    "area": "Saronia Harbor",
    "volume": 1,
    "chapterRange": "Chapter 8",
    "chestCount": 2,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Harbor market ledges: 2",
    "chestItems": [
      "Harbor left upper ledge (Jiant form): Occult Fan, Issue 2",
      "Harbor docks approach ledge after path opens (Jiant form): Girl’s Diary, Entry 3"
    ],
    "notoriousChests": "Both chests require Jiant form (also check the tree by the Gate in Maxima for Old Journalist Notes 2).",
    "revisitNote": "Temporarily inaccessible during Ch. 20 crisis; reopens after True Ending.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-11",
    "number": 11,
    "area": "Saronia Docks",
    "volume": 1,
    "chapterRange": "Chapter 8",
    "chestCount": 20,
    "mimicCount": 3,
    "supportRequired": [
      "Sizzle",
      "Zap"
    ],
    "subAreaBreakdown": "Station 1: 2 (incl. 1 Mimic) · Station 2: 4 · Secret Ghost Ship: 11 (incl. 1 Mimic) · Station 3: 3 (incl. 1 Mimic)",
    "chestItems": [
      "Station 1 (by the hut — Mimic encounter): Mimic (counts!)",
      "Station 1 (small water island): Water Seed",
      "Station 2 (gangplank onto docked ship): Strength+ Seed",
      "Station 2 (lower steps platform): Swirlshell",
      "Station 2 (Flutter to next boat): Phoenix Down ×2",
      "Secret Ghost Ship (Bell order 2-1-3): Haste Stone ×2",
      "Secret Ghost Ship (Bell order 2-1-3): Ether ×3",
      "Secret Ghost Ship (Bell order 2-1-3): Phoenix Down ×5",
      "Secret Ghost Ship (Bell order 2-1-3): Water Spellstone ×5",
      "Secret Ghost Ship (Bell order 2-1-3): Holy Torch ×2",
      "Secret Ghost Ship (Bell order 2-1-3): Elixir",
      "Secret Ghost Ship (Bell order 2-1-3): Turbo Ether",
      "Secret Ghost Ship (Bell order 2-1-3): Remedy ×2",
      "Secret Ghost Ship (Bell order 2-1-3): Phoenix Pinion",
      "Secret Ghost Ship (Bell order 2-1-3): Star Curtain ×5",
      "Secret Ghost Ship (Bell order 2-1-3 — Mimic encounter): Mimic (counts!)",
      "Station 2 (ship docked beside Secret Station): Fish Scale ×5",
      "Station 3 (right dock — Mimic encounter): Mimic (counts!)",
      "Station 3 (Flutter across gap): Potion ×3",
      "Station 3 (far platform): Swirlshell"
    ],
    "notoriousChests": "EXACT 20 CHESTS (3 Mimics included): Ring the three Station 2 bells in order (2nd, 1st, 3rd encountered) to summon the Ghost Ship holding 11 chests + Kupicaroon. Faris’s Pirate Ship story deck has 0 chests.",
    "revisitNote": "Bring Water Resistance (5 Wt / 50 Water ×2) plus Sizzle and Zap.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-12",
    "number": 12,
    "area": "The Rainbow Shore",
    "volume": 1,
    "chapterRange": "Chapter 9",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Low Seas landing beach: 1",
    "chestItems": [
      "Low Seas rock structure beside landing beach: Elixir"
    ],
    "notoriousChests": "Single shoreline chest before ascending The Dragon Scars (Dramut also spawns here in Maxima).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-13",
    "number": 13,
    "area": "The Dragon Scars",
    "volume": 2,
    "chapterRange": "Chapter 10",
    "chestCount": 16,
    "mimicCount": 0,
    "supportRequired": [
      "Flutter",
      "Smash"
    ],
    "subAreaBreakdown": "Scar 1: 4 · Scar 2: 5 · Scar 3 & Secret Scar: 3 · Scar 4: 3 · Scar 5: 1",
    "chestItems": [
      "Scar 1 (left at entrance fork): Frigicite ×5",
      "Scar 1 (inside dragon nest): Hi-Potion ×3",
      "Scar 1 (Flutter across gap, descend below): Phoenix Down ×2",
      "Scar 1 (guarded by Red Dragons): Wobblestopper ×3",
      "Scar 2 (shallow cave): Frigicite ×4",
      "Scar 2 (leftmost Descend point, two levels down): Ether ×3",
      "Scar 2 (right ledge): Remedy ×2",
      "Scar 2 (Flutter point off main path): Cure Seed",
      "Scar 2 (right Flutter point): Remedy",
      "Scar 3 (side branch): Hi-Potion ×2",
      "Scar 3 (upper winding path): Dragon Scale ×4",
      "Secret Scar (guarded by Cerberus): Fluffiflower",
      "Scar 4 (drop down one level): Wobblestopper ×2",
      "Scar 4 (second Descend platform): Fire Resistance+ Seed",
      "Scar 4 (other Descend point, two levels down): Phoenix Down",
      "Scar 5 (early Flutter point along path): Hi-Potion"
    ],
    "notoriousChests": "Use Flutter across wind gaps and Smash on rockfalls; Secret Scar houses Cerberus and the Fluffiflower chest.",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-14",
    "number": 14,
    "area": "Agarthir",
    "volume": 2,
    "chapterRange": "Chapter 10",
    "chestCount": 1,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Agarthir town square ledge: 1",
    "chestItems": [
      "Town square ledge (Jiant form): Girl’s Diary, Entry 4"
    ],
    "notoriousChests": "Switch to Jiant form to open the chest (and grab Old Journalist Notes 3 in the right-hand corner near the Gate in Maxima).",
    "revisitNote": "Temporarily Cogna-locked in Ch. 20–21; reopens post-True Ending.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-15",
    "number": 15,
    "area": "Nibelheim",
    "volume": 2,
    "chapterRange": "Chapter 11",
    "chestCount": 1,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Nibelheim town square beside NPC: 1",
    "chestItems": [
      "Town square beside NPC (Jiant form): Earth Hammer ×3"
    ],
    "notoriousChests": "Switch to Jiant form to open the chest (and grab Old Journalist Notes 4 in the alley beside the Honey Bee Inn in Maxima).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-16",
    "number": 16,
    "area": "Valley Seven",
    "volume": 2,
    "chapterRange": "Chapter 11",
    "chestCount": 8,
    "mimicCount": 0,
    "supportRequired": [
      "Chill",
      "Smash"
    ],
    "subAreaBreakdown": "Cauldron 1: 3 (4 Wt/50 Fire & 5 Wt/50 Fire switches) · Cauldron 2: 3 · Cauldron 3: 2",
    "chestItems": [
      "Cauldron 1 (down spiral path): Agility+ Seed",
      "Cauldron 1 (across Puzzle Switch bridge): Jaggejaw",
      "Cauldron 1 (upper ledge past Chill lava): Hi-Ether ×2",
      "Cauldron 2 (lower circular path): Hi-Potion ×2",
      "Cauldron 2 (lower path past Smash boulder): Bomb Fragment ×4",
      "Cauldron 2 (lower-right Smash path): Phoenix Pinion",
      "Cauldron 3 (lower circular path): Phoenix Down",
      "Cauldron 3 (right of save point): Hi-Potion"
    ],
    "notoriousChests": "Defeat the 3× Memecoleous Murkrift in Cauldron 3, Chill the lava, and press the 12 Wt / 150 Fire switch to reach Secret Cauldron (Phoenix).",
    "revisitNote": "Revisit with Chill + 150 Fire Resistance.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-17",
    "number": 17,
    "area": "The Windswept Mire",
    "volume": 2,
    "chapterRange": "Chapter 12",
    "chestCount": 4,
    "mimicCount": 0,
    "supportRequired": [
      "Chill"
    ],
    "subAreaBreakdown": "Fen 1: 1 · Fen 2: 2 · Secret Fen (14 Wt / 25 Water switch): 1",
    "chestItems": [
      "Fen 1 (left around circular pool): Chimeric Wing ×4",
      "Fen 2 (across water crossing): Aero Seed",
      "Fen 2 (south past ambush): Remedy",
      "Secret Fen (across bridge / past 14 Wt / 25 Water switch): Remedy ×2"
    ],
    "notoriousChests": "Press the 14+ Weight / 25+ Water Resistance switch in Fen 2 to unlock Secret Fen (Flan Princess & Malboro Menace).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-18",
    "number": 18,
    "area": "Caravan",
    "volume": 2,
    "chapterRange": "Chapter 13",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Desert Caravan camp beside portal: 1",
    "chestItems": [
      "Desert Caravan camp beside portal: Occult Fan, Issue 3"
    ],
    "notoriousChests": "Open the camp chest while picking up the Merchant’s Bizzy-izzyness Miniventures (bring a Flan for Her Jiggly Highness).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-19",
    "number": 19,
    "area": "The Phantom Sands",
    "volume": 2,
    "chapterRange": "Chapter 13",
    "chestCount": 7,
    "mimicCount": 0,
    "subAreaBreakdown": "Toil 1: 1 · Toil 2: 2 · Toil 3: 1 (Lure Mirajewel) · Secret Toil: 1 (Sphinx Memento) · Toil 4–5: 2",
    "chestItems": [
      "Toil 1 (semi-hidden behind rock): Gysahl Greens ×3",
      "Toil 2 (lower level): Eye Drops ×2",
      "Toil 2 (lower-level front exit dead end): Raise Seed",
      "Toil 3 (bottom of sand ramp): Lure Mirajewel",
      "Secret Toil (center quicksand pit drop, guarded by Sphinx): Sphinx Memento",
      "Toil 5 (just past entrance): Hi-Potion ×2",
      "Toil 4 (hidden ledge reached back from Toil 5): Phoenix Pinion"
    ],
    "notoriousChests": "Drop into the central quicksand pit in Toil 2 to reach Secret Toil (Sphinx + Sphinx Memento chest; once opened, that chest disappears on revisit). Grab Lure Mirajewel at the bottom of the Toil 3 ramp.",
    "revisitNote": "Revisit Toil 6 after Ch. 14 for Chrome Giant Murkrift (and Moomba in Maxima).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-20",
    "number": 20,
    "area": "Underground Prison",
    "volume": 2,
    "chapterRange": "Chapter 14",
    "chestCount": 17,
    "mimicCount": 0,
    "supportRequired": [
      "Zap",
      "Smash",
      "Flutter"
    ],
    "subAreaBreakdown": "Ophian 1: 4 · Ophian 2: 4 · Ophian 3: 4 · Ophian 4: 3 · Secret Ophian (eastern Flutter gap): 2",
    "chestItems": [
      "Ophian 1 (down stairs, left): Potion ×9",
      "Ophian 1 (right behind Zap barrier): Hi-Potion ×2",
      "Ophian 1 (right behind Zap barrier): Electro Marble ×3",
      "Ophian 1 (past patrol behind second Zap barrier): Potion ×9",
      "Ophian 2 (left gangway past stairs): Eldbox",
      "Ophian 2 (along gangway): Hi-Potion ×2",
      "Ophian 2 (along gangway): Phoenix Down ×2",
      "Ophian 2 (down stairs behind Zap barrier): Phoenix Down ×5",
      "Ophian 3 (immediately past staircase): Eldbox",
      "Ophian 3 (left of staircase): Wobblestopper ×3",
      "Ophian 3 (right behind Zap barrier): Lightning Marble",
      "Ophian 3 (around past stairs): Eldbox",
      "Ophian 4 (starting outer gangway): Turbo Ether ×2",
      "Ophian 4 (inner gangway around central structure): Lightning Spellstone ×2",
      "Ophian 4 (upper chamber): Turbo Ether ×2",
      "Secret Ophian (eastern Flutter ledge chamber): Occult Fan, Issue 4",
      "Secret Ophian (eastern Flutter ledge chamber): Girl’s Diary, Entry 5"
    ],
    "notoriousChests": "Use Flutter on the eastern ledge of Ophian 4 to reach Mist Dragon and the final 2 chests.",
    "revisitNote": "Revisit anytime once Lann and Reynn regain Prism Cases.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-21",
    "number": 21,
    "area": "Mako Reactor 0",
    "volume": 2,
    "chapterRange": "Chapter 15",
    "chestCount": 9,
    "mimicCount": 2,
    "supportRequired": [
      "Zap"
    ],
    "subAreaBreakdown": "Sector 1: 2 · Sector 2: 2 (incl. 1 Mimic Jackpot) · Sector 3: 2 (incl. 1 Mimic Jackpot) · Sector 4: 2 · Secret Sector: 1",
    "chestItems": [
      "Sector 1 (down right staircase): Wobblestopper ×2",
      "Sector 1 (down right staircase): Tranquilizer ×2",
      "Sector 2 (down-right platform — Mimic encounter): Mimic Jackpot (counts!)",
      "Sector 2 (across pipe): Lightning Spellstone ×2",
      "Sector 3 (main platform): Dazzledisk",
      "Sector 3 (right platform — Mimic encounter): Mimic Jackpot (counts!)",
      "Sector 4 (up stairs): Shell Stone ×2",
      "Sector 4 (left along newly opened pipe): Phoenix Pinion ×2",
      "Secret Sector (bottom-left pipe): Hi-Ether ×2"
    ],
    "notoriousChests": "Includes 2 Mimic Jackpot chests; hand the Gimme Golem item in Sector 4 and clear the timed switch run to enter Secret Sector (Gigantuar / Gigantrot).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-22",
    "number": 22,
    "area": "Big Bridge",
    "volume": 3,
    "chapterRange": "Chapter 16",
    "chestCount": 8,
    "mimicCount": 0,
    "subAreaBreakdown": "Lower Bridge & Secret Tower: 2 · Ascent Left Side: 3 · Ascent Right Side (after Jump Pad): 3",
    "chestItems": [
      "Lower Bridge (halfway down): Elixir",
      "Bottom Bridge / Secret Tower (clear Mythril Giants): Stealth Mirajewel",
      "Ascent Left Side (1/3): Phoenix Pinion",
      "Ascent Left Side (2/3): Protect Stone ×4",
      "Ascent Left Side (3/3): Mega Phoenix",
      "Ascent Right Side (top, after Jump Pad): Remedy+ ×2",
      "Ascent Right Side (middle): Earth Spellstone ×3",
      "Ascent Right Side (bottom): X-Potion"
    ],
    "notoriousChests": "Defeat every Mythril Giant in Segments 3 and 4 so the left tower in Segment 4 opens (Stealth Mirajewel + Iron Giant).",
    "revisitNote": "Segment 2 is also the ONLY spawn for Minotaurs in Miniventure #35.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-23",
    "number": 23,
    "area": "Tometown of the Ancients",
    "volume": 3,
    "chapterRange": "Chapter 17",
    "chestCount": 1,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Left of save point / Library approach: 1",
    "chestItems": [
      "Left of save point / Library upper shelf (Jiant form): Girl’s Diary, Entry 6"
    ],
    "notoriousChests": "Switch to Jiant form inside Tometown (also examine the back-alley white cat for Old Personal Posting 3 and read all library books).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-24",
    "number": 24,
    "area": "The Train Graveyard",
    "volume": 3,
    "chapterRange": "Chapter 17",
    "chestCount": 19,
    "mimicCount": 0,
    "supportRequired": [
      "Zap",
      "Sizzle",
      "Smash"
    ],
    "subAreaBreakdown": "Necropolis 1: 4 · Necropolis 2: 3 · Necropolis 3: 4 · Necropolis 4: 3 · Necropolis 5: 3 · Secret Necropolis: 2",
    "chestItems": [
      "Necropolis 1 (through open container tunnel, right): Hi-Ether ×3",
      "Necropolis 1 (winding ramps): Agility+ Mirajewel",
      "Necropolis 1 (along railcar roofs): Phoenix Pinion ×2",
      "Necropolis 1 (hidden behind left green container): Remedy ×3",
      "Necropolis 2 (far right): Remedy ×2",
      "Necropolis 2 (up long railcar bridge): Phoenix Pinion ×2",
      "Necropolis 2 (left platform): Ether ×4",
      "Necropolis 3 (up girder bridge, second platform): Hi-Potion ×4",
      "Necropolis 3 (up girder bridge, second platform): Eye Drops ×3",
      "Necropolis 3 (central platform): Wearwheel",
      "Necropolis 3 (central platform): Dark Resistance+ Seed",
      "Necropolis 4 (down path): Remedy ×2",
      "Necropolis 4 (down diversion off left girder): Phoenix Down ×3",
      "Necropolis 4 (behind Zap machine path): Phoenix Pinion ×3",
      "Necropolis 5 (down ramp, right and down): Mega Phoenix",
      "Necropolis 5 (upper path): Megalixir",
      "Necropolis 5 (down-left from save point): Wearwheel",
      "Secret Necropolis (descend ramp, left railcar): Phoenix Down ×2",
      "Secret Necropolis (down along two railcars): Magic+ Seed"
    ],
    "notoriousChests": "Operate Zap cranes systematically; press the 11 Wt / 100 Thunder switch in Necropolis 5 for Secret Necropolis (2 chests + 5 Murkrifts).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-25",
    "number": 25,
    "area": "Eclipsed Region: Train Station",
    "volume": 3,
    "chapterRange": "Chapters 17–18",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Train Station upper platform (up stairs, right): 1",
    "chestItems": [
      "Train Station upper platform (up stairs, right): Turbo Ether ×2"
    ],
    "notoriousChests": "Loot the platform chest when speaking to the Dancer’s Dilemma NPC.",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-26",
    "number": 26,
    "area": "Besaid Region",
    "volume": 3,
    "chapterRange": "Chapter 18",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Overworld path south outside Port Besaid: 1",
    "chestItems": [
      "Overworld path south outside Port Besaid: Star Curtain ×5"
    ],
    "notoriousChests": "Note: the one-time underwater swim sequence with Tidus has 0 treasure chests (only sparkle pickups).",
    "revisitNote": "Always accessible via World Map.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-27",
    "number": 27,
    "area": "Port Besaid",
    "volume": 3,
    "chapterRange": "Chapter 18",
    "chestCount": 1,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Alchemist / lab building rooftop ledge: 1",
    "chestItems": [
      "Alchemist building rooftop (Jiant form): Remedy+"
    ],
    "notoriousChests": "Switch to Jiant form to reach the elevated chest (and examine the white cat around the corner near the Gate for Old Personal Posting 4).",
    "revisitNote": "Always accessible via Gate.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-28",
    "number": 28,
    "area": "The Sunken Temple",
    "volume": 3,
    "chapterRange": "Chapter 18 & Ch. 21",
    "chestCount": 14,
    "mimicCount": 0,
    "supportRequired": [
      "Zap"
    ],
    "subAreaBreakdown": "Quacheon 1–5: 11 · Secret Quacheon 7 (unlocked via 'The Sunken Temple’s Secret'): 3",
    "chestItems": [
      "Quacheon 1 (tunnel, up right wall): Pick-Me-Up",
      "Quacheon 1 (side of wall): Wobblestopper",
      "Quacheon 1 (left ledge, same level): Lightning Marble ×3",
      "Quacheon 2 (bottom, up right wall platform): Charmchime",
      "Quacheon 2 (climb wall onto structure roof): Lightning Marble ×4",
      "Quacheon 2 (left wall down to obscured platform): Phoenix Down ×2",
      "Quacheon 3 (left, up wall onto roof): Pick-Me-Up ×2",
      "Quacheon 3 (upper roof): Lightning Marble ×2",
      "Quacheon 4 (climb up to roof): Charmchime",
      "Quacheon 5 (halfway along cavern): Elixir",
      "Quacheon 5 (left end of cavern): Holy Torch ×2",
      "Secret Quacheon 7 (via non-repeatable 'The Sunken Temple’s Secret'): Curaga Mirajewel",
      "Secret Quacheon 7 (via non-repeatable 'The Sunken Temple’s Secret'): Water Resistance++ Seed",
      "Secret Quacheon 7 (via non-repeatable 'The Sunken Temple’s Secret'): Resist Blindness Seed"
    ],
    "notoriousChests": "WATCHPOINT: 3 of the 14 chests sit inside Secret Quacheon 7, unlocked ONLY by clearing non-repeatable Intervention Quest #27 'The Sunken Temple’s Secret'. Open all 3 chests immediately!",
    "revisitNote": "Revisit Quacheon 7 during or after Intervention #27.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-29",
    "number": 29,
    "area": "Nonary Region",
    "volume": 3,
    "chapterRange": "Chapter 19",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Exterior approach to The Crystal Tower: 1",
    "chestItems": [
      "Bottom of exterior approach to Crystal Tower: Herald Report, Excerpt 1"
    ],
    "notoriousChests": "Single overworld chest before entering the Crystal Tower.",
    "revisitNote": "Always accessible via World Map.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-30",
    "number": 30,
    "area": "The Crystal Tower",
    "volume": 3,
    "chapterRange": "Chapter 19",
    "chestCount": 10,
    "mimicCount": 0,
    "supportRequired": [
      "Smash",
      "Flutter"
    ],
    "subAreaBreakdown": "1F–6F: 10 (incl. 9 Wt/75 Wind on 3F & 10 Wt/75 Earth on 5F; Ground Floor Secret Basement unlocks past Clearcryst Gimme Golem)",
    "chestItems": [
      "1F–2F (first crossing): X-Potion",
      "2F (behind Smash broken masonry): Hi-Ether ×3",
      "3F (past Kuza Beast / 9 Wt / 75 Wind switch): Phoenix Pinion ×3",
      "3F–4F (across bridge): Remedy+",
      "4F (orange crystal warp platform): Mega Phoenix",
      "4F (top platform): Wobblestopper ×3",
      "5F (across landing bridge): Remedy ×3",
      "5F (behind Smash fallen masonry / 10 Wt / 75 Earth switch): Elixir",
      "6F (across bridge, down to Flutter point): Lightning Spellstone",
      "6F (across bridge, down to Flutter point): Ice Spellstone"
    ],
    "notoriousChests": "Defeat every Kuza Kit and Kuza Beast across the tower to collect the 4 Clearcrysts for the Ground Floor Secret Basement Gimme Golem.",
    "revisitNote": "Always accessible via Warp Crystals.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-31",
    "number": 31,
    "area": "The Chainroad",
    "volume": 4,
    "chapterRange": "Chapter 21",
    "chestCount": 5,
    "mimicCount": 0,
    "subAreaBreakdown": "Ascent 2: 2 · Ascent 4: 1 · Final Ascent: 2",
    "chestItems": [
      "Ascent 2 (left around first link, then right): Mega-Potion",
      "Ascent 2 (far left side of link): Mega Phoenix",
      "Ascent 4 (teleporter exit): Mega-Ether",
      "Final Ascent (up right side of first link and around): Remedy+",
      "Final Ascent (short distance south of teleporter exit): Elixir"
    ],
    "notoriousChests": "Check behind teleport barriers on Ascent 2/4/6; take the southern teleporter in Ascent 5 for Secret Ascent (Paleberry King).",
    "revisitNote": "Always accessible via Agarthir Cathedral.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-32",
    "number": 32,
    "area": "Castle Exnine",
    "volume": 4,
    "chapterRange": "Chapter 21 & Postgame",
    "chestCount": 27,
    "mimicCount": 0,
    "subAreaBreakdown": "Ordeal 1: 3 · Ordeal 2: 2 · Ordeal 3: 4 · Ordeal 4: 3 · Ordeal 5: 1 · Ordeal 7: 2 · Ordeal 8: 12 (incl. 3 behind 11 Wt / 125 Ice switch)",
    "chestItems": [
      "Ordeal 1 (initial path): Mega Phoenix",
      "Ordeal 1 (up at cross intersection): X-Potion ×2",
      "Ordeal 1 (down lower pipe): Remedy ×2",
      "Ordeal 2 (descend, short pipe, up structure side): Turbo Ether ×2",
      "Ordeal 2 (left structure climb & descend): Phoenix Pinion",
      "Ordeal 3 (next structure, up two levels): Elixir",
      "Ordeal 3 (right branch): Remedy ×2",
      "Ordeal 3 (up two levels, down one level): X-Potion",
      "Ordeal 3 (right detour): Mega-Ether",
      "Ordeal 4 (attached to wall past Carbuncle #1): Mega Phoenix",
      "Ordeal 4 (base before next structure): Protect Stone ×3",
      "Ordeal 4 (on connecting pipe): Remedy+",
      "Ordeal 5 (up two levels, left): Wobblestopper ×6",
      "Ordeal 7 (up two levels past Carbuncle #2): Hi-Potion ×9",
      "Ordeal 7 (left pipe across to next structure, up one level): Megalixir",
      "Ordeal 8 (1/12 — up two levels): Hi-Ether ×6",
      "Ordeal 8 (2/12 — right structure): Phoenix Pinion ×2",
      "Ordeal 8 (3/12 — right pipe): Remedy ×2",
      "Ordeal 8 (4/12 — climb previous structure wall): Shell Stone ×3",
      "Ordeal 8 (5/12 — left wall, up two levels): Turbo Ether ×2",
      "Ordeal 8 (6/12 — across upper pipe): Mega-Ether",
      "Ordeal 8 (7/12 — down and left): X-Potion",
      "Ordeal 8 (8/12 — down three levels behind Carbuncle #3): Megalixir ×3",
      "Ordeal 8 (9/12 — left across pipe): Haste Stone ×2",
      "Ordeal 8 (10/12 — behind 11 Wt / 125 Ice switch, lower tier): Mega-Potion ×2",
      "Ordeal 8 (11/12 — behind 11 Wt / 125 Ice switch, lower tier): Remedy+ ×2",
      "Ordeal 8 (12/12 — behind 11 Wt / 125 Ice switch, lower tier): Mega Phoenix ×2"
    ],
    "notoriousChests": "Largest chest cluster in the game (27 chests, 12 in Ordeal 8 alone). Defeat all 5 Auto-Reflect Carbuncles with physical hits and bring an 11 Wt / 125 Ice stack for Ordeal 8’s lower 3 chests.",
    "revisitNote": "Accessible anytime via Ends of Grymoire (Secret Ordeal opens post-True Ending).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-33",
    "number": 33,
    "area": "Balamb Garden",
    "volume": 3,
    "chapterRange": "Chapter 20",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Right of the main deck elevator: 1",
    "chestItems": [
      "Main deck, right of the lift: Herald Report, Excerpt 2"
    ],
    "notoriousChests": "Grab the chest to the right of the lift (and examine the left-wing white cat in Maxima for Old Personal Posting 5).",
    "revisitNote": "Accessible via Gate / Airship.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "chest-34",
    "number": 34,
    "area": "Airship Interior",
    "volume": 4,
    "chapterRange": "Chapter 21",
    "chestCount": 1,
    "mimicCount": 0,
    "jiantRequired": true,
    "subAreaBreakdown": "Opposite side of the Airship bridge: 1",
    "chestItems": [
      "Opposite side of the Airship bridge (Jiant form): Mega Phoenix"
    ],
    "notoriousChests": "Select 'Airship Interior' from Sylver Square’s portal and open the chest in Jiant form.",
    "revisitNote": "Always accessible from Ch. 21 onward.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "chest-35",
    "number": 35,
    "area": "EX Dungeon A",
    "volume": 5,
    "chapterRange": "Postgame",
    "chestCount": 10,
    "mimicCount": 1,
    "supportRequired": [
      "Sizzle"
    ],
    "subAreaBreakdown": "Area 1 (Sunken Temple): 4 (Chest #1 = EXP Boost Mirajewel!) · Area 2 (Mire): 2 · Area 3 (Docks, 10 Wt/100 Water switch + Adamantoise): 2 · Area 4 (Icicle Ridge): 2 (incl. 1 Mimic)",
    "chestItems": [
      "Area 1 (straight down from entrance portal): EXP Boost Mirajewel",
      "Area 1 (right and up): Water Spellstone ×3",
      "Area 1 (slightly down and right): Gold Hourglass ×4",
      "Area 1 (right and down): Hi-Ether ×5",
      "Area 2 (down-left before second ice bridge): Loco Weed ×2",
      "Area 2 (far side left, ambush-guarded): Turbo Ether ×2",
      "Area 3 (island past 10 Wt / 100 Water switch & Adamantoise — left): Mega-Ether",
      "Area 3 (island past 10 Wt / 100 Water switch & Adamantoise — right): Remedy+",
      "Area 4 (right-down path — Mimic encounter): Mimic (counts!)",
      "Area 4 (left-down from save point): X-Potion ×3"
    ],
    "notoriousChests": "Enter the right-hand portal in Girl’s Tearoom immediately in postgame to grab Chest #1 (EXP Boost Mirajewel).",
    "revisitNote": "Unlocked after True Ending + all 41 Base Interventions.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "chest-36",
    "number": 36,
    "area": "EX Dungeon B",
    "volume": 5,
    "chapterRange": "Postgame",
    "chestCount": 11,
    "mimicCount": 1,
    "supportRequired": [
      "Zap"
    ],
    "subAreaBreakdown": "Area 1 (Prison exterior): 2 · Area 2 (Prison interior): 3 · Area 3 (Train Graveyard, Zap Crane 02): 4 (incl. Arise Mirajewel & 1 Mimic Jackpot) · Area 4 (Crystal Tower): 2",
    "chestItems": [
      "Area 1 (immediately below entrance portal): Mega-Potion",
      "Area 1 (right side): Mega-Ether",
      "Area 2 (across round platform and down): Phoenix Pinion",
      "Area 2 (upper circular gangway): Lightning Spellstone ×2",
      "Area 2 (upper circular gangway): Flash Bomb ×3",
      "Area 3 (carriage moved by Zap Crane 02): Megalixir",
      "Area 3 (carriage moved by Zap Crane 02): Arise Mirajewel",
      "Area 3 (upper girder platform — Mimic encounter): Mimic Jackpot (counts!)",
      "Area 3 (upper girder platform): War Gong ×3",
      "Area 4 (down from staircase): Mega Phoenix",
      "Area 4 (down from staircase): Haste Stone ×4"
    ],
    "notoriousChests": "Middle portal in Girl’s Tearoom; activate Zap Crane 02 in Area 3 for Megalixir + Arise Mirajewel, and defeat the Area 3 Mimic Jackpot so it counts toward 253.",
    "revisitNote": "Unlocked after True Ending + all 41 Base Interventions.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "chest-37",
    "number": 37,
    "area": "EX Dungeon C",
    "volume": 5,
    "chapterRange": "Postgame",
    "chestCount": 14,
    "mimicCount": 0,
    "supportRequired": [
      "Flutter",
      "Chill"
    ],
    "subAreaBreakdown": "Area 2 (Dragon Scars Flutter crossing): 1 (Agility++ Mirajewel) · Area 3 (Castle Exnine pipes): 11 · Area 4 (Valley Seven Chill lava): 2",
    "chestItems": [
      "Area 2 (Dragon Scars Flutter crossing): Agility++ Mirajewel",
      "Area 3 (straight up on Castle Exnine pipes): Dream Powder",
      "Area 3 (right pipe and up): Potion ×6",
      "Area 3 (up two vertical walls): Hi-Potion ×3",
      "Area 3 (left wall climb): X-Potion ×2",
      "Area 3 (pipe leading down): Mega-Potion",
      "Area 3 (lower platform): Ether ×5",
      "Area 3 (left pipe): Hi-Ether ×4",
      "Area 3 (up pipe, around right): Turbo Ether ×2",
      "Area 3 (down walls): Mega-Ether",
      "Area 3 (down two more platforms): Elixir",
      "Area 3 (right pipe platform): Megalixir",
      "Area 4 (Valley Seven — past Chill lava patch): Fire Spellstone ×3",
      "Area 4 (top left bridge, down spiral path): Phoenix Pinion"
    ],
    "notoriousChests": "Left portal in Girl’s Tearoom; grab Agility++ Mirajewel at the Area 2 Flutter crossing, then sweep all 11 chests along the Area 3 Exnine pipe maze.",
    "revisitNote": "Unlocked after True Ending + all 41 Base Interventions.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "chest-38",
    "number": 38,
    "area": "EX Dungeon Z",
    "volume": 5,
    "chapterRange": "Postgame",
    "chestCount": 1,
    "mimicCount": 0,
    "subAreaBreakdown": "Area 6 (Wellspring Woods save-crystal room): 1 (Girl’s Diary, Entry 14)",
    "chestItems": [
      "Area 6 (Wellspring Woods save-crystal room, beside Treasure Trove bush): Girl’s Diary, Entry 14"
    ],
    "notoriousChests": "Final chest (#253/253) for 'Treasure Liberator', right beside the best Lv. 99 / 100-Board XP farming crystal in the game.",
    "revisitNote": "Unlocks in Girl’s Tearoom after clearing EX Dungeons A, B, and C.",
    "tags": [
      "base",
      "postgame"
    ]
  }
];

export const MURKRIFTS: MurkriftEntry[] = [
  {
    "id": "murk-01",
    "number": 1,
    "name": "Pyreglow Forest Murkrift (Sharqual)",
    "scope": "Dungeon",
    "location": "Pyreglow Forest — Branch 2",
    "recommendedLevel": 12,
    "mirages": "Sharqual ×4",
    "prismtunity": "Use fire attacks.",
    "unlockNote": "Ideal candidate for 'Sweet Revenge' once your stacks hit Lv. 14+.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-02",
    "number": 2,
    "name": "Icicle Ridge Murkrift (Flan)",
    "scope": "Dungeon",
    "location": "Icicle Ridge — Slip 4",
    "recommendedLevel": 15,
    "mirages": "Flan ×6",
    "prismtunity": "Use physical attacks.",
    "unlockNote": "Bring wide-area spells to clear the 6-Flan pack quickly.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-03",
    "number": 3,
    "name": "Saronia Docks Murkrift (Mega Sharqual)",
    "scope": "Dungeon",
    "location": "Saronia Docks — Station 2",
    "recommendedLevel": 25,
    "mirages": "Mega Sharqual ×1",
    "prismtunity": "Deal a lot of damage at once.",
    "unlockNote": "Vulnerable to Thunder and Dark.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-04",
    "number": 4,
    "name": "Wellspring Woods Murkrift (Behemoth)",
    "scope": "Dungeon",
    "location": "Wellspring Woods — Tutorial Clearing",
    "recommendedLevel": 26,
    "mirages": "Behemoth ×1",
    "prismtunity": "Once per battle: reduce the Mirage’s HP.",
    "unlockNote": "Tutorial Behemoth from Chapter 1 — return around Lv. 26+ for payback.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-05",
    "number": 5,
    "name": "Valley Seven Murkrift (Memecoleous)",
    "scope": "Dungeon",
    "location": "Valley Seven — Cauldron 3 (Western Fork)",
    "recommendedLevel": 30,
    "mirages": "Memecoleous ×3",
    "prismtunity": "Inflict poison.",
    "unlockNote": "Blocks the path to the 12 Wt / 150 Fire Puzzle Switch and Phoenix Secret Area.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-06",
    "number": 6,
    "name": "Mako Reactor 0 Murkrift (Mythril Giant)",
    "scope": "Dungeon",
    "location": "Mako Reactor 0 — Sector 4",
    "recommendedLevel": 35,
    "mirages": "Mythril Giant ×3",
    "prismtunity": "Use magical enhancements on the Mirage.",
    "unlockNote": "Cast Protect or Shell on an enemy Mythril Giant to trigger its Prismtunity.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-07",
    "number": 7,
    "name": "Train Graveyard Murkrift I (Manticore)",
    "scope": "Dungeon",
    "location": "The Train Graveyard — Secret Necropolis",
    "recommendedLevel": 35,
    "mirages": "Manticore ×5",
    "prismtunity": "Inflict poison.",
    "unlockNote": "1 of 4 seal Murkrifts inside Secret Necropolis (requires 11 Wt / 100 Thunder switch).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-08",
    "number": 8,
    "name": "Train Graveyard Murkrift II (Korrigan)",
    "scope": "Dungeon",
    "location": "The Train Graveyard — Secret Necropolis",
    "recommendedLevel": 37,
    "mirages": "Korrigan ×5",
    "prismtunity": "Inflict sleep.",
    "unlockNote": "2 of 4 seal Murkrifts inside Secret Necropolis.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-09",
    "number": 9,
    "name": "Train Graveyard Murkrift III (Reaver Mu)",
    "scope": "Dungeon",
    "location": "The Train Graveyard — Secret Necropolis",
    "recommendedLevel": 40,
    "mirages": "Reaver Mu ×5",
    "prismtunity": "Use fire attacks.",
    "unlockNote": "3 of 4 seal Murkrifts inside Secret Necropolis.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-10",
    "number": 10,
    "name": "Train Graveyard Murkrift IV (Red Cap)",
    "scope": "Dungeon",
    "location": "The Train Graveyard — Secret Necropolis",
    "recommendedLevel": 43,
    "mirages": "Red Cap ×5",
    "prismtunity": "Deal a lot of damage at once.",
    "unlockNote": "4 of 4 seal Murkrifts inside Secret Necropolis — clearing all four spawns the 5th Nightmare rift.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-11",
    "number": 11,
    "name": "Train Graveyard Murkrift V (Nightmare)",
    "scope": "Dungeon",
    "location": "The Train Graveyard — Secret Necropolis (Center)",
    "recommendedLevel": 35,
    "mirages": "Nightmare ×1",
    "prismtunity": "Use dark attacks.",
    "unlockNote": "Spawns immediately after clearing the four surrounding Secret Necropolis Murkrifts; drops Nightmare Memento.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-12",
    "number": 12,
    "name": "Phantom Sands Murkrift (Chrome Giant)",
    "scope": "Dungeon",
    "location": "The Phantom Sands — Toil 6",
    "recommendedLevel": 40,
    "mirages": "Chrome Giant ×3",
    "prismtunity": "Evade the Mirage’s attacks.",
    "unlockNote": "Appears in Toil 6 on revisits from Chapter 14 onward (Maxima also adds a separate bonus Moomba rift nearby).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-13",
    "number": 13,
    "name": "Sunken Temple Murkrift (Mindflayer & Squidraken)",
    "scope": "Dungeon",
    "location": "The Sunken Temple — Quacheon 3",
    "recommendedLevel": 45,
    "mirages": "Mindflayer ×3, Squidraken ×2",
    "prismtunity": "Reflect magic back.",
    "unlockNote": "Cast Reflect on yourself or bounce a spell off Star Curtain to trigger Prismtunity.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-14",
    "number": 14,
    "name": "Airship Murkrift — Southwest Void",
    "scope": "Airship World Map",
    "location": "World Map — Far Bottom-Left Open Sky",
    "recommendedLevel": 60,
    "mirages": "Sylph ×2, Bablizz ×2, Fritt ×2",
    "prismtunity": "Reduce Sylph HP / Ice on Bablizz / Fire on Fritt.",
    "unlockNote": "Fly the Airship in Chapter 21+ to the far southwest corner of the map.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-15",
    "number": 15,
    "name": "Airship Murkrift — Balamb Upper Sky",
    "scope": "Airship World Map",
    "location": "World Map — High Altitude Left of Balamb Garden (Top-Left)",
    "recommendedLevel": 60,
    "mirages": "Sand Worm ×2, Sylph ×2, Bablizz ×2",
    "prismtunity": "Counterattack Sand Worm / Reduce Sylph HP / Ice on Bablizz.",
    "unlockNote": "Ascend to upper altitude in the northwest quadrant beside Balamb Garden.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-16",
    "number": 16,
    "name": "Airship Murkrift — Ice Region Twin Peaks",
    "scope": "Airship World Map",
    "location": "World Map — Between the Two Tallest Ice Region Mountains",
    "recommendedLevel": 60,
    "mirages": "Sea Serpent ×2, Bablizz ×2, Fritt ×2",
    "prismtunity": "Water on Sea Serpent / Ice on Bablizz / Fire on Fritt.",
    "unlockNote": "Fly behind/between the twin snowy peaks in the Ice Region to target the rift.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-17",
    "number": 17,
    "name": "Airship Murkrift — Under Big Bridge",
    "scope": "Airship World Map",
    "location": "World Map — Far Southeast Below the Eclipsed Region / Big Bridge",
    "recommendedLevel": 60,
    "mirages": "Sea Serpent ×2, Zapt ×2, Sand Worm ×2",
    "prismtunity": "Water on Sea Serpent / Thunder on Zapt / Counterattack Sand Worm.",
    "unlockNote": "Tucked beneath the landmass supporting Big Bridge in the bottom-right corner.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-18",
    "number": 18,
    "name": "Airship Murkrift — East of Dragon Scars Volcano",
    "scope": "Airship World Map",
    "location": "World Map — Right of the Tall Volcano / Dragon Scars",
    "recommendedLevel": 60,
    "mirages": "Sea Serpent ×2, Zapt ×2, Fritt ×2",
    "prismtunity": "Water on Sea Serpent / Thunder on Zapt / Fire on Fritt.",
    "unlockNote": "Hover just east of the tall volcano in the eastern hemisphere (Maxima also spawns bonus Mecha Choco / Devil Wolf / Ponini / Largebuncle rifts across Grymoire).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "murk-19",
    "number": 19,
    "name": "Airship Murkrift — Southwest of Valley Seven Lake",
    "scope": "Airship World Map",
    "location": "World Map — Floating Island Below & Left of the Large Lake",
    "recommendedLevel": 60,
    "mirages": "Sand Worm ×2, Sylph ×2, Zapt ×2",
    "prismtunity": "Counterattack Sand Worm / Reduce Sylph HP / Thunder on Zapt.",
    "unlockNote": "Completes all 19 core Murkrifts required for 'All in a Day’s Murk'.",
    "tags": [
      "base"
    ]
  }
];

export const SECRET_AREAS: SecretAreaEntry[] = [
  {
    "id": "sec-01",
    "number": 1,
    "dungeon": "The Nether Nebula",
    "secretAreaName": "Cavern 4 (Secret Cavern)",
    "unlockMethod": "Take the southern path in Cavern 3 after clearing rubble and gliding the gap.",
    "requiredSupportOrSwitch": "Smash + Flutter (plus Sizzle for ice walls)",
    "notableRewards": "Wild Fritt, Bablizz & Zapt (the two unchosen starters!) + 2 chests",
    "chestCount": 2,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-02",
    "number": 2,
    "dungeon": "The Watchplains",
    "secretAreaName": "Secret Area (Beyond Backroad 3)",
    "unlockMethod": "Walk left past the exit Gate at the end of Backroad 3.",
    "requiredSupportOrSwitch": "None",
    "notableRewards": "Black Chocochick encounter/Memento + 1 chest",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-03",
    "number": 3,
    "dungeon": "Pyreglow Forest",
    "secretAreaName": "Branch 5 (Secret Clearing)",
    "unlockMethod": "Follow the glowing pyreflies through the Branch 4–5 mist maze without misstepping.",
    "requiredSupportOrSwitch": "None (follow pyrefly cues)",
    "notableRewards": "Magic Jar encounter/Memento + 1 chest",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-04",
    "number": 4,
    "dungeon": "Icicle Ridge",
    "secretAreaName": "Secret Slip (Northeast of Slip 3)",
    "unlockMethod": "Activate the Puzzle Switch in Slip 3 to raise the ice bridge northeast.",
    "requiredSupportOrSwitch": "Puzzle Switch: Weight 11+ & Earth Resistance 100+",
    "notableRewards": "Holy Dragon encounter/Memento + 1 chest",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-05",
    "number": 5,
    "dungeon": "Saronia Docks",
    "secretAreaName": "Secret Ghost Ship (North of Station 2)",
    "unlockMethod": "Ring the three harbor bells in Station 2 in exact order: 2nd, 1st, then 3rd encountered.",
    "requiredSupportOrSwitch": "Bell sequence (2nd → 1st → 3rd) + Sizzle",
    "notableRewards": "Kupicaroon encounter/Memento + 11 treasure chests (incl. 1 Mimic)",
    "chestCount": 11,
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "sec-06",
    "number": 6,
    "dungeon": "The Dragon Scars",
    "secretAreaName": "Secret Scar (Outer Cliff Route)",
    "unlockMethod": "Follow the outer cliffside path off Scar 3 (visited naturally along the Chapter 10 route).",
    "requiredSupportOrSwitch": "Flutter / Smash",
    "notableRewards": "Cerberus XL encounter/Memento + 2 chests",
    "chestCount": 2,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-07",
    "number": 7,
    "dungeon": "Valley Seven",
    "secretAreaName": "Secret Cauldron (West of Cauldron 3)",
    "unlockMethod": "Defeat the 3× Memecoleous Murkrift at the western fork of Cauldron 3, Chill the lava, and trigger the switch.",
    "requiredSupportOrSwitch": "Chill + Puzzle Switch: Weight 12+ & Fire Resistance 150+",
    "notableRewards": "Phoenix encounter + 1 chest",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-08",
    "number": 8,
    "dungeon": "The Windswept Mire",
    "secretAreaName": "Secret Fen (Off Fen 2)",
    "unlockMethod": "Step onto the Puzzle Switch in Fen 2 with a heavy Water-resistant stack.",
    "requiredSupportOrSwitch": "Puzzle Switch: Weight 14+ & Water Resistance 25+",
    "notableRewards": "Flan Princess & Malboro Menace encounters/Mementos + 1 chest",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-09",
    "number": 9,
    "dungeon": "The Phantom Sands",
    "secretAreaName": "Secret Toil (Beneath Toil 2)",
    "unlockMethod": "Walk directly into the central quicksand sinkhole in Toil 2.",
    "requiredSupportOrSwitch": "None",
    "notableRewards": "Sphinx encounter/Memento + 1 chest (Lure Mirajewel nearby)",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-10",
    "number": 10,
    "dungeon": "Underground Prison",
    "secretAreaName": "Secret Ophian (East of Ophian 4)",
    "unlockMethod": "Glide across the eastern gap in Ophian 4.",
    "requiredSupportOrSwitch": "Flutter",
    "notableRewards": "Mist Dragon encounter/Memento + 2 chests",
    "chestCount": 2,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-11",
    "number": 11,
    "dungeon": "Mako Reactor 0",
    "secretAreaName": "Secret Sector (Off Sector 4)",
    "unlockMethod": "Give the Gimme Golem its requested item in Sector 4 and reach the door before the timer expires.",
    "requiredSupportOrSwitch": "Gimme Golem item + timed switch run",
    "notableRewards": "Gigantuar & Gigantrot encounters/Mementos + 1 chest",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-12",
    "number": 12,
    "dungeon": "Big Bridge",
    "secretAreaName": "Secret Tower (Left Tower in Segment 4)",
    "unlockMethod": "Defeat every standing Mythril Giant across Segments 3 and 4 to unseal the left tower door.",
    "requiredSupportOrSwitch": "Defeat all Segment 3 & 4 Mythril Giants",
    "notableRewards": "Iron Giant XL encounter/Memento + 1 chest (Stealth Mirajewel)",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-13",
    "number": 13,
    "dungeon": "The Train Graveyard",
    "secretAreaName": "Secret Necropolis (Southeast of Necropolis 5)",
    "unlockMethod": "Activate the Thunder Puzzle Switch in Necropolis 5.",
    "requiredSupportOrSwitch": "Puzzle Switch: Weight 11+ & Thunder Resistance 100+",
    "notableRewards": "5 Murkrifts (Manticore, Korrigan, Reaver Mu, Red Cap → Nightmare) + 2 chests",
    "chestCount": 2,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-14",
    "number": 14,
    "dungeon": "The Sunken Temple",
    "secretAreaName": "Quacheon 7 (Secret Quacheon)",
    "unlockMethod": "Complete Intervention Quest #27 'The Sunken Temple’s Secret' to unseal the far-left door permanently.",
    "requiredSupportOrSwitch": "Intervention Quest: The Sunken Temple’s Secret (non-repeatable!)",
    "notableRewards": "3 mandatory treasure chests for 'Treasure Liberator' + Cenchos Memento",
    "chestCount": 3,
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "sec-15",
    "number": 15,
    "dungeon": "The Crystal Tower",
    "secretAreaName": "Ground Floor Secret Basement",
    "unlockMethod": "Defeat every Kuza Kit and Kuza Beast in the tower for Gimme Golem keys, then take the Ground Floor stairs down.",
    "requiredSupportOrSwitch": "All Crystal Tower Gimme Golem keys",
    "notableRewards": "High-tier treasure chest + rare Mirage encounters",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-16",
    "number": 16,
    "dungeon": "The Chainroad",
    "secretAreaName": "Secret Ascent (South of Ascent 5)",
    "unlockMethod": "Walk south from the exterior Ascent 5 landing and activate the lower teleport panel.",
    "requiredSupportOrSwitch": "Chainroad teleport panel",
    "notableRewards": "Paleberry King ambush (~1.1M EXP + Paleberry King Memento)",
    "chestCount": 0,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-17",
    "number": 17,
    "dungeon": "Castle Exnine",
    "secretAreaName": "Secret Ordeal (Above Ordeal 11)",
    "unlockMethod": "After clearing the True Ending ('Turn Those Corners Up'), ride the purple warp crystal at the top of Ordeal 11.",
    "requiredSupportOrSwitch": "Clear True Ending ('Turn Those Corners Up')",
    "notableRewards": "Elasmos boss + Elasmos Memento + 'Thirst for the Undiscovered' unlock",
    "chestCount": 0,
    "tags": [
      "base",
      "postgame"
    ]
  }
];

export const PUZZLE_SWITCHES: PuzzleSwitchEntry[] = [
  {
    "id": "sw-01",
    "number": 1,
    "scope": "Base",
    "location": "The Nether Nebula — Cavern 3 (First)",
    "minWeight": 5,
    "element": "Earth",
    "minResistance": 50,
    "unlocks": "Opens early Cavern 3 chest ledge.",
    "recommendedMirages": "Copper Gnome + Mini Golem + Jiant twin",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-02",
    "number": 2,
    "scope": "Base",
    "location": "The Nether Nebula — Cavern 3 (Second)",
    "minWeight": 5,
    "element": "Earth",
    "minResistance": 75,
    "unlocks": "Opens deeper Cavern 3 shortcut & chest.",
    "recommendedMirages": "Copper Gnome + Mini Golem / Mandragora",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-03",
    "number": 3,
    "scope": "Base",
    "location": "Icicle Ridge — Slip 3",
    "minWeight": 11,
    "element": "Earth",
    "minResistance": 100,
    "unlocks": "Raises ice bridge to Secret Slip (Holy Dragon + 1 chest).",
    "recommendedMirages": "Copper Gnome / Lead Gnome + Mythril Giant + Earth Resistance Seed",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-04",
    "number": 4,
    "scope": "Base",
    "location": "Saronia Docks — Station 1",
    "minWeight": 5,
    "element": "Water",
    "minResistance": 50,
    "unlocks": "Extends dock gangway in Station 1.",
    "recommendedMirages": "Sharqual / Quacho + Jiant twin",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-05",
    "number": 5,
    "scope": "Base",
    "location": "Saronia Docks — Station 3",
    "minWeight": 5,
    "element": "Water",
    "minResistance": 50,
    "unlocks": "Extends dock gangway to Station 3 chests.",
    "recommendedMirages": "Sharqual / Sea Snake + Jiant twin",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-06",
    "number": 6,
    "scope": "Base",
    "location": "Valley Seven — Cauldron 1 (First)",
    "minWeight": 4,
    "element": "Fire",
    "minResistance": 50,
    "unlocks": "Raises lava stepping stones in Cauldron 1.",
    "recommendedMirages": "Fritt / Flammantoise + Copper Gnome",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-07",
    "number": 7,
    "scope": "Base",
    "location": "Valley Seven — Cauldron 1 (Second)",
    "minWeight": 5,
    "element": "Fire",
    "minResistance": 50,
    "unlocks": "Opens Cauldron 1 treasure chest platform.",
    "recommendedMirages": "Fritt / Bomb + Red Dragon",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-08",
    "number": 8,
    "scope": "Base",
    "location": "Valley Seven — Cauldron 3",
    "minWeight": 12,
    "element": "Fire",
    "minResistance": 150,
    "unlocks": "Unlocks Secret Cauldron (Phoenix + 1 chest) past the Memecoleous Murkrift.",
    "recommendedMirages": "Fritt + Bomb + Red Dragon / Ifrit★",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-09",
    "number": 9,
    "scope": "Base",
    "location": "The Windswept Mire — Fen 2",
    "minWeight": 14,
    "element": "Water",
    "minResistance": 25,
    "unlocks": "Unlocks Secret Fen (Flan Princess, Malboro Menace & 1 chest).",
    "recommendedMirages": "Mega Sharqual / Adamantoise + Water Toad + Jiant twin",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-10",
    "number": 10,
    "scope": "Base",
    "location": "The Train Graveyard — Necropolis 5",
    "minWeight": 11,
    "element": "Thunder",
    "minResistance": 100,
    "unlocks": "Opens Secret Necropolis (5 Murkrifts + 2 chests).",
    "recommendedMirages": "Zapt + Zaphr / Right Claw + Jiant twin",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-11",
    "number": 11,
    "scope": "Base",
    "location": "The Crystal Tower — Third Floor",
    "minWeight": 9,
    "element": "Wind",
    "minResistance": 75,
    "unlocks": "Unlocks 3F shortcut and treasure chest.",
    "recommendedMirages": "Sylph / Wind Toad + Valefor / Ahriman",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-12",
    "number": 12,
    "scope": "Base",
    "location": "The Crystal Tower — Fifth Floor",
    "minWeight": 10,
    "element": "Earth",
    "minResistance": 75,
    "unlocks": "Unlocks 5F upper chest and ascent.",
    "recommendedMirages": "Mini Golem + Titan / Sand Worm",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-13",
    "number": 13,
    "scope": "Base",
    "location": "Castle Exnine — Ordeal 8",
    "minWeight": 11,
    "element": "Ice",
    "minResistance": 125,
    "unlocks": "Unlocks lower Ordeal 8 path to Chests #25, #26 & #27.",
    "recommendedMirages": "Bablizz + Mishiva / Paleberry + Shiva★",
    "tags": [
      "base"
    ]
  },
  {
    "id": "sw-14",
    "number": 14,
    "scope": "Base",
    "location": "EX Dungeon A — Area 3 (Saronia Docks)",
    "minWeight": 10,
    "element": "Water",
    "minResistance": 100,
    "unlocks": "Opens stairs to Lv. 70+ Adamantoise and Chests #7 & #8.",
    "recommendedMirages": "Quacho + Sea Serpent + Mega Sharqual / Leviathan★",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "sw-15",
    "number": 15,
    "scope": "Maxima Airship Seal",
    "location": "? ? ? (Fire Seal — Volcano near Valley Seven)",
    "minWeight": 15,
    "element": "Fire",
    "minResistance": 150,
    "unlocks": "Breaks Fire Seal 1/6 for the sealed Crystal Tower dragon.",
    "recommendedMirages": "Black Nakk + Sistertaur + Ghidra (or Fritt + Bomb + Ifrit★ with heavy L base)",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "sw-16",
    "number": 16,
    "scope": "Maxima Airship Seal",
    "location": "? ? ? (Earth Seal — Above Cornelia near Pyreglow Forest)",
    "minWeight": 14,
    "element": "Earth",
    "minResistance": 200,
    "unlocks": "Breaks Earth Seal 2/6 for the sealed Crystal Tower dragon.",
    "recommendedMirages": "Flammantoise / Mandragora + Metalliskull / Sistertaur + Titan",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "sw-17",
    "number": 17,
    "scope": "Maxima Airship Seal",
    "location": "? ? ? (Thunder Seal — Rocky Peaks near Besaid / Dragon Scars)",
    "minWeight": 14,
    "element": "Thunder",
    "minResistance": 175,
    "unlocks": "Breaks Thunder Seal 3/6 for the sealed Crystal Tower dragon.",
    "recommendedMirages": "Zapt / Lucky Toad + Babyhemoth + Ramewl★",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "sw-18",
    "number": 18,
    "scope": "Maxima Airship Seal",
    "location": "? ? ? (Ice Seal — Back-Left of Ice Region near Icicle Ridge)",
    "minWeight": 14,
    "element": "Ice",
    "minResistance": 150,
    "unlocks": "Breaks Ice Seal 4/6 for the sealed Crystal Tower dragon.",
    "recommendedMirages": "Bablizz / Mini Flan + Paleberry + Shiva-Ixion (or War Machine + Ice Resist Seed)",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "sw-19",
    "number": 19,
    "scope": "Maxima Airship Seal",
    "location": "? ? ? (Water Seal — Lower-Right Island near Sunken Temple)",
    "minWeight": 14,
    "element": "Water",
    "minResistance": 150,
    "unlocks": "Breaks Water Seal 5/6 for the sealed Crystal Tower dragon.",
    "recommendedMirages": "Reaver Mu / Zapt + Flan + Sea Worm",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "sw-20",
    "number": 20,
    "scope": "Maxima Airship Seal",
    "location": "? ? ? (Wind Seal — Southern Waters near Windswept Mire)",
    "minWeight": 14,
    "element": "Wind",
    "minResistance": 175,
    "unlocks": "Breaks Wind Seal 6/6 to unseal the throne battle in Crystal Tower.",
    "recommendedMirages": "Black Chocochick / Lucky Toad + Dualizard + Shiva-Ixion (or War Machine + Wind Seed)",
    "tags": [
      "maxima",
      "postgame"
    ]
  }
];
