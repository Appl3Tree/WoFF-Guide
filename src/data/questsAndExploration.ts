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
    "bossOrEnemies": "Phase 1: Shantotto — 360,000 HP (reported; some guides estimate 225k–300k). Phase 2: Cenchos.",
    "rewards": "Initial: Cenchos Memento (x1); Watera Seed (x1) (One-time clear; non-repeatable)",
    "trophyNote": "Opens Secret Quacheon 7 (Secret Area #14 for 'Thirst for the Undiscovered' + 3 chests for 'Treasure Liberator').",
    "warningNote": "ONE-TIME NON-REPEATABLE QUEST: Cannot be replayed once cleared. Enter Sunken Temple — Secret Quacheon 7 and open ALL 3 treasure chests immediately; Phase 1 Shantotto also has optional one-time victory dialogue if defeated instead of surviving.",
    "recoveryStatus": "permanent",
    "recoveryLabel": "Permanent One-Time Quest · Loot 3 Secret Quacheon 7 Chests Immediately",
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
    "trophyNote": "Unlocks 'It's Just Justice' and completes the set of 41 Base Interventions. If 'Transcender of Time' does not unlock on Xbox, try replaying the first Tearoom quest for free (reported workaround; not confirmed).",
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
    "trophyNote": "Free DLC quest (Secret Memory Key Item). Awards the Omega God Prismarium; does not count toward the 41 Base Interventions for EX Dungeons.",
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
    "notes": "Mist Dragons in Underground Prison — Secret Ophion. Equip the Treasure Hunter Mirajewel to make getting this drop more likely.",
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
    "notoriousChests": "Open both forest chests along the main path before walking into the Behemoth Murkrift fight.",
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
    "revisitNote": "Accessible via Gate anytime during most of the story; if Cornelia closes temporarily in Chapter 20, it reopens once you finish the story.",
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
    "chapterRange": "Chapter 3",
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
      "Flutter"
    ],
    "subAreaBreakdown": "Cavern 1: 1 · Cavern 2: 3 · Cavern 3: 2 (past Earth 75 switch) · Secret Cavern (south branch in Cavern 4): 3",
    "chestItems": [
      "Cavern 1 (entrance path): Libra Mirajewel",
      "Cavern 2 (northern chest after first two ramps): Sleekstone",
      "Cavern 2 (past Gimme Golem, east/south cliff tier): Potion ×3",
      "Cavern 2 (middle-ledge north cliff): Potion",
      "Cavern 3 (north platform past Switch 2 Earth 75 bridge): Phoenix Down",
      "Cavern 3 (north platform past Switch 2 Earth 75 bridge): Earth Hammer",
      "Secret Cavern (Cavern 4 south branch — Smash + Flutter): Mega-Potion",
      "Secret Cavern (Cavern 4 south branch — Smash + Flutter): Mega-Ether ×2",
      "Secret Cavern (Cavern 4 south branch — Smash + Flutter): Mega Phoenix ×2"
    ],
    "puzzleSolution": [
      {
        "heading": "Cavern 2 — Sleekstone & Gimme Golem",
        "steps": [
          "Climb the first two ramps from the Cavern 2 entrance and open the northern chest for the Sleekstone key item.",
          "Proceed up the second slope and hand the Sleekstone to the blocking Gimme Golem to open the upper cliff tier.",
          "Sweep east/south for Potion ×3, drop to the middle ledge for the north Potion chest, then exit southeast to Cavern 3."
        ]
      },
      {
        "heading": "Cavern 3 — Earth Puzzle Switches 1 & 2",
        "steps": [
          "Switch 1 (Mandatory — 5 Wt / 50 Earth): Follow the south path to the first switch. A single Copper Gnome (M) alone satisfies both Wt 5 and Earth Res 50 and raises the rock bridge to the central platform.",
          "Switch 2 (Optional — 5 Wt / 75 Earth): Cross to the central platform and head east to the second switch. Pair Copper Gnome + Chocochick or Mini Golem to raise the north bridge.",
          "Loot the north platform chests for Phoenix Down and the Earth Hammer (completes Cornelia Miniventure #1 'Best Helm in the Realm')."
        ]
      },
      {
        "heading": "Cavern 4 → Secret Cavern (Wild Fritt, Bablizz & Zapt)",
        "steps": [
          "Return once you have Smash (Copper Gnome → Mythril Giant) and Flutter (Floating Eye).",
          "In Cavern 4, take the boulder-blocked southern side branch near the entrance / Save Crystal, Smash the rubble, and Flutter across the gap into Secret Cavern (Cavern 5).",
          "Loot all 3 Secret Cavern chests (Mega-Potion, Mega-Ether ×2, and Mega Phoenix ×2) and encounter all three starter Mirages (Fritt, Bablizz, and Zapt) in the wild."
        ]
      }
    ],
    "notoriousChests": "Secret Cavern (south side branch in Cavern 4) requires Smash and Flutter to claim the final 3 chests and encounter wild Fritt, Bablizz, and Zapt.",
    "revisitNote": "Revisit once you have Smash and Flutter Mirages.",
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
    "subAreaBreakdown": "Branch 1: 2 · Branch 2: 3 · Branch 3: 1 · Branch 4: 1 · Secret Branch 5 (pyrefly maze): 1",
    "chestItems": [
      "Branch 1 (small central alcove): Rememb Herb ×2",
      "Branch 1 (NW alcove before NE exit): Phoenix Down",
      "Branch 2 (west of entrance behind Sizzle vines): Thunder Seed",
      "Branch 2 (NE side path): Gold Hourglass ×3",
      "Branch 2 (slightly south of NW Sharqual Murkrift): Wobblestopper ×2",
      "Branch 3 (SE fork at final NE divergence): Remedy",
      "Branch 4 (west dead end from central platform): HP+ Seed",
      "Secret Branch 5 (pyrefly maze, behind Magic Jar): Girl’s Diary, Entry 2"
    ],
    "puzzleSolution": [
      {
        "heading": "Branches 2 & 4 — Sizzle Vine Shortcuts",
        "steps": [
          "Branch 2: Immediately west of the Branch 2 entrance, burn the blocking vines with Sizzle (Black Nakk, Cockatrice, or Fritt) to reveal the hidden Thunder Seed chest.",
          "Branch 4: From the central platform, check the west dead end for the HP+ Seed chest.",
          "Branch 4 North Path: Burn the vine blockade to the north with Sizzle, then take the northwest exit into the Branch 5 mist maze."
        ]
      },
      {
        "heading": "Branch 5 — Pyrefly Mist Maze & Magic Jar",
        "steps": [
          "Follow the glowing pyrefly cues (hinted in Occult Fan, Issue 1) through the exact four-exit sequence: Southwest → Northwest → Northeast → Northwest.",
          "Open the Secret Area chest for Girl’s Diary, Entry 2.",
          "Approach the Magic Jar: throw an Elixir at it to trigger its Prismtunity for direct capture, or defeat it with physical / Dark attacks (e.g., Floating Eye’s Channel Element: Dark) to claim its Memento.",
          "Completing the maze permanently marks the correct waypoints on your map for quick backtracking to Branch 4’s eastern Save Crystal."
        ]
      }
    ],
    "notoriousChests": "Follow the glowing pyreflies in Branch 5 without taking a wrong turn (SW → NW → NE → NW) to reach Magic Jar and the Secret Area chest.",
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
      "Smash"
    ],
    "subAreaBreakdown": "Slip 1: 3 · Slip 2: 3 · Slip 3 Form 2 (post-switch): 1 · Slip 4: 1 · Secret Slip: 0 (Holy Dragon)",
    "chestItems": [
      "Slip 1 (behind second Sizzle ice blocks): Phoenix Down ×2",
      "Slip 1 (encased Sizzle chest inside ice puzzle): Potion ×3",
      "Slip 1 (south platform of ice puzzle): Blizzard Seed",
      "Slip 2 (north of first Sizzle block): Wobblestopper ×3",
      "Slip 2 (encased Sizzle chest inside ice puzzle): Defense+ Mirajewel",
      "Slip 2 (outer loop just before Gimme Golem): Squishsparkly",
      "Slip 3 Form 2 (encased Sizzle chest after 11 Wt / 100 Earth switch): Elixir",
      "Slip 4 (right of Grandfenrir arena): Ether ×3"
    ],
    "puzzleSolution": [
      {
        "heading": "Slip 1 — Ice Slide (Enter from North)",
        "steps": [
          "To Sizzle chest (Potion ×3): Down → Left → Up → Right, then use Sizzle on the encased chest.",
          "To south platform chest (Blizzard Seed): Left → Down → Left → Down → Right → Down. (Alternate start from north directly to the south platform: Right → Down → Left → Down, then Up → Right for the Sizzle chest.)",
          "To exit to Slip 2: Up → Right → Down → Right → Up → Right."
        ]
      },
      {
        "heading": "Slip 2 — Ice Slide & Squishsparkly Loop (Enter from South)",
        "steps": [
          "First pass from south entrance to platform: Up → Right → Up → Right → Down.",
          "Optional Sizzle chest (Defense+ Mirajewel): Before leaving the platform, slide Down → Left, Sizzle the chest, then slide Right → Up back to the platform.",
          "Take the exit, loot the Squishsparkly chest, hand it to the Gimme Golem, and follow the forced-battle loop around to the northern entrance of Slip 2.",
          "Exit pass from northern entrance: Down → Left → Down → Right → Down."
        ]
      },
      {
        "heading": "Slip 3 — Form 1 & Puzzle Switch (Enter from South)",
        "warning": "Irreversible transformation: activating the Slip 3 Puzzle Switch (11 Wt / 100 Earth, Smash required) permanently changes Slip 3 into Form 2.",
        "steps": [
          "Fast route from south entrance to the Save Crystal / exit: Left → Up → Left → Up → Right → Up → Left → Up → Right → Up → Right → Up → Right → Up. (Alternate shortcut: Left → Up → Left → Down → Right → Up → Right → Up → Right → Up.)",
          "From the Save Crystal platform back to the Puzzle Switch: Down → Left → Down → Left → Down → Left, then climb up to the switch.",
          "Smash the boulder (Mythril Giant or Sky Dragon) and trigger the switch (11 Wt / 100 Earth — e.g., Copper Gnome + Mandragora + any L Mirage with 0+ Earth Res) to unlock Slip 3 Form 2 and the Secret Slip."
        ]
      },
      {
        "heading": "Slip 3 — Form 2 & Secret Slip (Holy Dragon)",
        "steps": [
          "From the newly created Form 2 platform to the bottom platform: Down → Left → Down → Right.",
          "From the bottom platform to the Sizzle chest (Elixir): Up → Right → Up → Right → Up, then Sizzle the chest.",
          "From the Elixir chest to the Slip 4 exit: Left → Up → Right → Up.",
          "To Secret Slip (NW exit of Slip 3) from the collapsed center platform: Down → Left → Up → Left → Up → Right → Up → Left → Up → Right → Up → Right → Up → Right → Up → Left → Down → Left. Hosts Holy Dragon ×2 (return Lv. 20–30+ with Light attacks like Banish for Prismtunity and Dark attacks to finish the second)."
        ]
      }
    ],
    "notoriousChests": "Requires Smash + an 11+ Weight / 100+ Earth Resistance stack on the Slip 3 Puzzle Switch (permanently shifts Slip 3 to Form 2) to reach the Elixir chest and Secret Slip (Holy Dragon).",
    "revisitNote": "Revisit with high Earth Resistance Mirages.",
    "recoveryStatus": "irreversible-shift",
    "recoveryLabel": "Irreversible Slip 3 Form 2 Shift · All 8 Chests Stay Reachable",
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
    "revisitNote": "Temporarily inaccessible during Chapter 20; reopens permanently once you finish the story.",
    "recoveryStatus": "temporary-lockout",
    "recoveryLabel": "Temporary Ch. 20 Lockout · Reopens After Story",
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
      "Flutter"
    ],
    "subAreaBreakdown": "Scar 1: 3 · Scar 2: 5 · Scar 3: 6 · Secret Scar: 1 · Scar 4: 1 · Scar 5: 0 (exit to Babil Region)",
    "chestItems": [
      "Scar 1 (left at entrance fork): Frigicite ×5",
      "Scar 1 (east dragon nest alcove): Hi-Potion ×3",
      "Scar 1 (west Flutter ledge, descend to middle ledge): Phoenix Down ×2",
      "Scar 2 (north Flutter nest past Red Dragons): Wobblestopper ×3",
      "Scar 2 (east path, north shallow cave): Frigicite ×4",
      "Scar 2 (layered cliffs — leftmost Descend point, two levels down): Ether ×3",
      "Scar 2 (layered cliffs — right Descend point, one level down): Remedy ×2",
      "Scar 2 (SE Flutter point before exit): Cure Seed",
      "Scar 3 (1st west Flutter branch south of Gimme Golem): Remedy",
      "Scar 3 (2nd west Flutter branch along south path): Hi-Potion ×2",
      "Scar 3 (east upper loop around Red Dragon nest): Dragon Scale ×4",
      "Secret Scar (behind Cerberus): Fluffiflower",
      "Scar 3 (NE layered cliffs past Gimme Golem — drop left ledge): Wobblestopper ×2",
      "Scar 3 (NE layered cliffs — drop right side behind previous chest): Phoenix Down",
      "Scar 3 (NE layered cliffs — drop left side of middle ledge): Fire Resistance+ Seed",
      "Scar 4 (early right Flutter point before Save Crystal): Hi-Potion"
    ],
    "puzzleSolution": [
      {
        "heading": "Scar 1 & Scar 2 — Flutter Points & Layered Cliffs (8 Chests)",
        "steps": [
          "Bring a Mirage with Flutter (Floating Eye or Moogle); no Smash is needed in The Dragon Scars.",
          "Scar 1 (3 chests): Take the first left fork for Frigicite ×5, then head east, drop down, and climb north to the nest alcove for Hi-Potion ×3. Go west across the Flutter point and drop down SE to the middle ledge for Phoenix Down ×2, then exit east.",
          "Scar 2 (5 chests): Take the north Flutter point and defeat the Red Dragons (Critical Hit Prismtunity) for Wobblestopper ×3. Return and head east into the shallow north cave (Frigicite ×4), then sweep the layered cliffs: leftmost drop ×2 = Ether ×3, right drop ×1 = Remedy ×2 (use the east ramp to climb back if missed). Take the SE Flutter point for Cure Seed before exiting to Scar 3."
        ]
      },
      {
        "heading": "Scar 3 & Secret Scar — Cerberus & Fluffiflower (4 Chests)",
        "steps": [
          "Pass the blocking Gimme Golem (wants Fluffiflower) and head south, taking both west Flutter branches for Remedy and Hi-Potion ×2 (defeating the central Red Dragon ×2 opens a Treasure Trove in their nest).",
          "Take the east loop around the nest for Dragon Scale ×4, then drop down and head south through the Red Dragon ×3 blockade into the mandatory Secret Scar.",
          "Secret Scar (1 chest): Imprism or defeat Cerberus (hit with Fire, Ice, and Thunder to trigger Prismtunity; Light magic deals heavy damage) for Cerberus Memento, then open the chest behind it for Fluffiflower."
        ]
      },
      {
        "heading": "Scar 3 Gimme Golem Cliffs & Scar 4 — Mega Red Dragon (4 Chests)",
        "steps": [
          "Hand the Fluffiflower to Scar 3’s Gimme Golem to enter the NE layered cliffs (3 chests in one pass): drop left for Wobblestopper ×2 → drop right behind that chest for Phoenix Down → drop left again for Fire Resistance+ Seed. Climb back up and hug the left ledges all the way down to Scar 4.",
          "Scar 4 (1 chest): Take the first right Flutter point for Hi-Potion, heal at the Save Crystal, and defeat Mega Red Dragon (Ice/Water weak; Solid Frigicites hit hard) before exiting through Scar 5 to Babil Region."
        ]
      }
    ],
    "notoriousChests": "Requires Flutter across wind gaps (no Smash needed); Secret Scar is mandatory along Scar 3’s southern fork and houses Cerberus + the Fluffiflower chest.",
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
    "revisitNote": "Temporarily closed in Chapters 20–21; reopens permanently once you finish the story.",
    "recoveryStatus": "temporary-lockout",
    "recoveryLabel": "Temporary Ch. 20–21 Lockout · Reopens After Story",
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
    "subAreaBreakdown": "Cauldron 1: 3 (4 Wt/50 Fire & 5 Wt/50 Fire switches) · Cauldron 2: 1 (post-flame wall) · Cauldron 3: 3 · Secret Cauldron: 0 (Phoenix) · Cauldron 4: 1",
    "chestItems": [
      "Cauldron 1 (down spiral under second platform): Agility+ Seed",
      "Cauldron 1 (NW platform past Switches 1 & 2): Jaggejaw",
      "Cauldron 1 (north ledge past Chill lava bridge): Hi-Ether ×2",
      "Cauldron 3 (lower spiral beneath north Smash platform): Hi-Potion ×2",
      "Cauldron 3 (east hub, south Smash boulder branch): Bomb Fragment ×4",
      "Cauldron 3 (east hub, east Smash boulder branch): Phoenix Pinion",
      "Cauldron 2 (south platform past doused flame wall): Phoenix Down",
      "Cauldron 4 (NE of Save Crystal before King Bomb): Hi-Potion"
    ],
    "puzzleSolution": [
      {
        "heading": "Cauldron 1 — Twin Fire Switches & Jaggejaw (3 Chests)",
        "steps": [
          "Bring both Chill (Quachacho) and Smash (Mythril Giant / Red Dragon / Holy Dragon).",
          "Descend the spiral to the second platform and follow the underside ramp down for Agility+ Seed.",
          "Skip the east Gimme Golem (wants Jaggejaw) and take the west path to Switch 1 (4 Wt / 50 Fire) → cross the bridge to Switch 2 (5 Wt / 50 Fire) → cross NW for the Jaggejaw chest.",
          "Appease the east Gimme Golem, Chill the northern molten bridge for Hi-Ether ×2, then exit east to Cauldron 2."
        ]
      },
      {
        "heading": "Cauldron 2 → Cauldron 3 & Secret Cauldron (Phoenix)",
        "steps": [
          "In Cauldron 2, a wall of flame blocks the east road and Rydia flees north — follow her into Cauldron 3.",
          "Cauldron 3 North: Smash the boulder north of the entrance for the Treasure Trove platform, then circle down underneath it for Hi-Potion ×2.",
          "Secret Cauldron (West Fork — 0 trophy chests): Chill the western molten bridge, defeat the Lv. 30 Memecoleous ×3 Murkrift (Poison Prismtunity; Water/Wind weak; watch Doom), and activate Switch 3 (12 Wt / 150 Fire — e.g. Red Dragon 6 Wt + Bomb 4 Wt + Fritt 2 Wt = 12 Wt, or Red Dragon + Cockatrice 3 Wt + Flammantoise 3 Wt = 12 Wt) to reach Phoenix (use an X-Potion or Elixir on Phoenix for Prismtunity)."
        ]
      },
      {
        "heading": "Cauldron 3 Rydia Rescue → Cauldron 2 Return & Cauldron 4 (4 Chests)",
        "steps": [
          "Return to Cauldron 3’s entrance and head east to the 4-way hub: Smash south for Bomb Fragment ×4, Smash east for Phoenix Pinion, then take the NE path to defeat Bomb ×6 and reunite with Rydia.",
          "Backtrack to Cauldron 2 — Rydia’s Mist Dragon extinguishes the flame wall. Cross east, descend the south platform spiral for Phoenix Down, and exit east into Cauldron 4.",
          "Cauldron 4 (1 chest): Loot Hi-Potion NE of the Save Crystal, heal up (keep Fire resistance high for King Bomb’s final Explode), and defeat King Bomb with Water attacks."
        ]
      }
    ],
    "notoriousChests": "Cauldron 1 requires both Fire switches (4 Wt/50 Fire & 5 Wt/50 Fire) for Jaggejaw; in Cauldron 3, Chill the western lava, clear the Lv. 30 Memecoleous ×3 Murkrift, and press the 12 Wt / 150 Fire switch to reach Secret Cauldron (Phoenix, 0 trophy chests).",
    "revisitNote": "Revisit with Chill, Smash, and 150 Fire Resistance.",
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
    "subAreaBreakdown": "Fen 1: 0 · Fen 2: 3 · Fen 3 (own Chill required): 1 · Secret Fen (14 Wt / 25 Water switch): 0",
    "chestItems": [
      "Fen 2 (west swamp ambush before first Chill bridge): Chimeric Wing ×4",
      "Fen 2 (small island past east Chill bridge): Aero Seed",
      "Fen 2 (west of Save Crystal beside 14 Wt / 25 Water switch): Remedy",
      "Fen 3 (west Chill bridge after Snow departs): Remedy ×2"
    ],
    "puzzleSolution": [
      {
        "heading": "Fen 1 — Mandatory Lucky Toad Capture",
        "steps": [
          "Walk east from the shoreline to meet the cursed toad, then speak with the golden Lucky Toad just ahead to start a mandatory battle.",
          "Do not try to KO it — Lucky Toad cannot die and MUST be imprismed to lift the curse and recruit Snow (who provides Chill while in your party)."
        ]
      },
      {
        "heading": "Fen 2 — Chill Ice Bridges & 14 Wt / 25 Water Switch",
        "steps": [
          "First Chill icon (NE of entrance): Before crossing north, veer west into the swamp (flan ambush) for the Chimeric Wing ×4 chest, then freeze and cross the bridge north.",
          "East Chill icon: Freeze the eastern crossing to reach the small island chest (Aero Seed), then return to the center.",
          "North Chill icon: Freeze and cross north through a flan ambush to reach the Save Crystal.",
          "West of the Save Crystal: Grab the Remedy chest and press the Puzzle Switch (14 Wt / 25 Water — sort Prism Case by weight at the Save Crystal; e.g., Mega Sharqual / Adamantoise + Water Toad + Jiant twin) to open Secret Fen."
        ]
      },
      {
        "heading": "Fen 3 & Secret Fen (Flan Princess + Malboro Menace)",
        "steps": [
          "Fen 3 (after Golden Flan): Snow leaves the party, so bring your own Chill Mirage to freeze the western bridge for the Remedy ×2 chest before exiting east.",
          "Secret Fen (return Lv. 40–45): Topple the Flan Princess + Malboro Menace stack and capture one per visit (they respawn when re-entering Mire). For Flan Princess, KO Malboro Menace, unstack, and KO your own party down to 1 active twin (bring Tranquilizers for Berserk). For Malboro Menace, KO Flan Princess and inflict Oblivion with Lethean Chimes."
        ]
      }
    ],
    "notoriousChests": "Press the 14+ Weight / 25+ Water Resistance switch west of Fen 2’s Save Crystal to unlock Secret Fen (Flan Princess & Malboro Menace), and bring your own Chill Mirage for Fen 3’s western Remedy ×2 bridge after Snow departs.",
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
      "Flutter"
    ],
    "subAreaBreakdown": "Ophion 1: 0 (cell/shop) · Ophion 2: 5 · Ophion 3: 5 · Ophion 4: 3 · Ophion 5: 2 · Secret Ophion (eastern Flutter gap): 2",
    "chestItems": [
      "Ophion 2 (middle floor under stairs): Potion ×9",
      "Ophion 2 (middle floor west behind Zap force field): Hi-Potion ×2",
      "Ophion 2 (middle floor west behind Zap force field): Electro Marble ×3",
      "Ophion 2 (bottom floor west past patrol & second Zap force field): Potion ×9",
      "Ophion 2 (bottom floor east before stairs): Eldbox",
      "Ophion 3 (top floor west walkway past trash bin): Hi-Potion ×2",
      "Ophion 3 (top floor west walkway past trash bin): Phoenix Down ×2",
      "Ophion 3 (middle floor NE stairs behind Zap force field): Phoenix Down ×5",
      "Ophion 3 (bottom floor behind NW stairs): Eldbox",
      "Ophion 3 (bottom floor south of NW stairs): Wobblestopper ×3",
      "Ophion 4 (top floor NW under stairs behind Zap force field): Lightning Marble",
      "Ophion 4 (top floor past descending stairs): Eldbox",
      "Ophion 4 (bottom floor across eastern Flutter gap, outside Secret Ophion): Turbo Ether ×2",
      "Ophion 5 (inner circle behind Mako Reactor 0 entrance): Lightning Spellstone ×2",
      "Ophion 5 (outer circular gangway): Turbo Ether ×2",
      "Secret Ophion (eastern Flutter ledge chamber): Occult Fan, Issue 4",
      "Secret Ophion (eastern Flutter ledge chamber): Girl’s Diary, Entry 5"
    ],
    "puzzleSolution": [
      {
        "heading": "Prison Stealth Rules & Ophion 1–2 Setup",
        "steps": [
          "There are NO random encounters in Underground Prison — battles trigger only if you step into a patrolling Searcher’s vision cone. Stock curatives from the Man in Rags inside Ophion 1 (starting cell, 0 chests) before leaving.",
          "Ophion 2 Top Floor: Lose the forced circular-room battle to machines; Squall rescues the twins and grants Eldbox + Magitek Armor.",
          "Wrap around to Ophion 2’s east descending stairs and imprism the Searcher in the forced ambush to unlock Zap for disabling prison force fields."
        ]
      },
      {
        "heading": "Ophion 2–4 — Zap Force Fields & Trash Bin Stealth",
        "steps": [
          "Ophion 2 (5 chests): Loot Potion ×9 under the stairs, Zap the west force field for Hi-Potion ×2 and Electro Marble ×3, descend to the bottom floor to pass the west patrol & second Zap force field for Potion ×9, then grab the Eldbox east before descending.",
          "Ophion 3 (5 chests): Go beneath the stairs to the west circle and hide inside the trash bin until the patrolling Searcher passes; loot Hi-Potion ×2 and Phoenix Down ×2 west, Zap the NE force field for Phoenix Down ×5, then descend the NW stairs for Eldbox (behind stairs) and Wobblestopper ×3 (south).",
          "Ophion 4 (3 chests): Zap the NW force field under the stairs for Lightning Marble, run past the descending stairs for an Eldbox, then head down to the Save Crystal and defeat Death Machine with Electro/Lightning Marbles (3rd chest sits across the eastern Flutter gap once Mirage powers return)."
        ]
      },
      {
        "heading": "Ophion 5 & Secret Ophion — Flutter Gap & Mist Dragon",
        "steps": [
          "Ophion 5 (2 chests): After regaining Mirage powers at the start of Chapter 15, loot Lightning Spellstone ×2 (inner circle behind Mako Reactor 0’s door) and Turbo Ether ×2 (outer circle) before entering the reactor.",
          "Secret Ophion (2 chests): Backtrack to Ophion 4’s Save Crystal, use Flutter across the eastern gap, open the Ophion 4 Turbo Ether ×2 chest outside the doorway, and step inside Secret Ophion for Occult Fan, Issue 4 and Girl’s Diary, Entry 5.",
          "Mist Dragon ×2 (Lv. 30–35+): Throw a max-heal item (X-Potion, Mega-Potion, or Elixir) at one Mist Dragon to trigger its Prismtunity and imprism it immediately, then defeat the second with Wind magic (avoid basic attacks due to Evade & Counter)."
        ]
      }
    ],
    "notoriousChests": "Use Zap (imprism Searcher on Ophion 2) for every force-field chest, hide in Ophion 3’s west trash bin to dodge patrols, sweep both Ophion 5 chests in Ch. 15, and Flutter across Ophion 4’s eastern gap for Turbo Ether ×2 + Secret Ophion (Mist Dragon & final 2 chests).",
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
      "Zap",
      "Flutter"
    ],
    "subAreaBreakdown": "Sector 1: 3 · Sector 2: 2 (incl. 1 Mimic Jackpot) · Sector 3: 0 (catwalk/boss crystal) · Sector 4: 4 (incl. 1 Mimic Jackpot) · Secret Sector (Sector 6): 0",
    "chestItems": [
      "Sector 1 (down right-hand stairs): Wobblestopper ×2",
      "Sector 1 (down right-hand stairs, obscured behind locked gate): Tranquilizer ×2",
      "Sector 1 (newly opened north pipe during meltdown escape): Phoenix Pinion ×2",
      "Sector 2 (under right stairs off pipe — Mimic encounter): Mimic Jackpot (counts!)",
      "Sector 2 (far end of pipe via Flutter): Lightning Spellstone ×2",
      "Sector 4 (behind Lv. 35 Mythril Giant Murkrift): Dazzledisk",
      "Sector 4 (foreground right of staircase base — Mimic encounter): Mimic Jackpot (counts!)",
      "Sector 4 (up newly opened east stairs): Shell Stone ×2",
      "Sector 4 (bottom-left pipe along green-lit meltdown path): Hi-Ether ×2"
    ],
    "puzzleSolution": [
      {
        "heading": "Sectors 1 & 2 — Generator Terminal Sequences",
        "steps": [
          "Bring both Zap (Searcher / Zapt) and Flutter (Floating Eye / Moogle).",
          "Sector 1: Go down the right-hand stairs for Wobblestopper ×2 and Tranquilizer ×2 (obscured behind the locked gate). Back upstairs, Zap the labeled terminals Left (1) → Right (2), then Zap the center main generator to unlock the NW door.",
          "Sector 2: Drop onto the pipe walkway — under the right stairs hides Mimic Jackpot #1 (counts toward 253 chests!), and Flutter at the far end reaches Lightning Spellstone ×2.",
          "Sector 2 Puzzle (bottom floor, following the power cables): Zap Left → Middle → Right (labeled 3), then activate the main generator to open the door across Sector 3’s catwalk into Sector 4."
        ]
      },
      {
        "heading": "Sector 4 — Dazzledisk Murkrift, Mimic #2 & Four-Terminal Order",
        "steps": [
          "Optional Lv. 35 Mythril Giant ×3 Murkrift (base of Sector 4 stairs, left): Weak to Thunder (Lightning Spellstones hit for heavy AoE damage). Defeating it unlocks the Dazzledisk chest needed for Secret Sector.",
          "Right of the staircase base in the foreground sits Mimic Jackpot #2 — open and defeat/imprism it so it counts toward 253 chests.",
          "Sector 4 Four-Terminal Puzzle (EXACT ORDER — note terminal 3 is hidden west of terminal 1): Zap South (1) → East → West (3) → North, then activate the main generator.",
          "Climb the newly opened east stairs (Shell Stone ×2) to the upper Save Crystal."
        ]
      },
      {
        "heading": "15:00 Meltdown Escape — Choose the Sector 4 East Switch!",
        "warning": "Game Over if the 15:00 timer expires! Stopping the meltdown at the Sector 3 Save Crystal switch instead of Sector 4 forces you to REDO the entire meltdown run later when revisiting for Secret Sector.",
        "steps": [
          "Save at the upper crystal, examine the generator to start the 15:00 countdown, and exit into Sector 1’s newly opened northeast path (loot Phoenix Pinion ×2 on the north pipe, plus Wobblestopper ×2 / Tranquilizer ×2 if skipped earlier).",
          "Sprint straight through Sector 1 → Sector 2 → Sector 3 catwalk → Sector 4 green-lit path (loot Hi-Ether ×2 along the bottom-left pipe).",
          "RECOMMENDED — Sector 4 East Deactivation Switch: Hand the Dazzledisk to the eastern Gimme Golem, toggle the switch behind it to shut off the meltdown permanently, and unlock Secret Sector (Gigantuar + Gigantrot; return Lv. 60–65 with Haste for Gigantrot and Cross Slash / Helldiver criticals for Gigantuar).",
          "Only after disabling the meltdown in Sector 4 (or if skipping Dazzledisk for now), follow the ground cables to Sector 3’s Save Crystal switch and boss room."
        ]
      }
    ],
    "notoriousChests": "Includes 2 Mimic Jackpot chests; grab Dazzledisk behind the Sector 4 Mythril Giant Murkrift and disable the meltdown at the Sector 4 East Gimme Golem switch so Secret Sector opens permanently without redoing the timer.",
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
    "subAreaBreakdown": "Segment 2 West Path: 2 (incl. Stealth Mirajewel) · Segment 3 Left Side: 3 · Segment 3 Right Side (Jump Pads): 3",
    "chestItems": [
      "Segment 2 West Path (halfway down): Elixir",
      "Segment 2 West Path (bottom of descent): Stealth Mirajewel",
      "Segment 3 Left Side (1/3): Phoenix Pinion",
      "Segment 3 Left Side (2/3): Protect Stone ×4",
      "Segment 3 Left Side (3/3): Mega Phoenix",
      "Segment 3 Right Side (top, after Jump Pad): Remedy+ ×2",
      "Segment 3 Right Side (middle): Earth Spellstone ×3",
      "Segment 3 Right Side (bottom): X-Potion"
    ],
    "puzzleSolution": [
      {
        "heading": "Segment 2 — Jump Pads & Stealth Mirajewel Detour",
        "steps": [
          "Meet Bartz and Boko to learn floor Jump Pads, then climb all the way to the top of Segment 2.",
          "Before entering Segment 3, walk down the long west side path: open Elixir halfway down and grab the invaluable Stealth Mirajewel at the very bottom, then climb back up."
        ]
      },
      {
        "heading": "Segments 3 & 4 — Standing Mythril Giants & Secret Tower",
        "steps": [
          "Segment 3: Side-step or use Jump Pads to dodge the Mirage-symbol projectiles thrown by Mythril Giants (getting hit forces a 3× Mythril Giant ambush — bring Thunder magic!).",
          "Loot all three east/west chest pairs as you climb Segment 3 (Phoenix Pinion & X-Potion → Protect Stone ×4 & Earth Spellstone ×3 → Mega Phoenix & Remedy+ ×2).",
          "Mandatory for Secret Tower: Defeat EVERY standing Mythril Giant on Segments 3 and 4 (including the pair guarding Segment 4’s central arena past the Save Crystal).",
          "Once the last standing Mythril Giant falls, Iron Giant crashes down left of Segment 4’s Save Crystal, unsealing Secret Tower. Cast Protect, Shell, or Haste (or throw Protect/Shell Stones) on Iron Giant to trigger its Prismtunity."
        ]
      }
    ],
    "notoriousChests": "Loot the Stealth Mirajewel at the bottom of Segment 2’s long west side path; defeat every standing Mythril Giant across Segments 3 and 4 so Iron Giant crashes down to unseal Segment 4’s left Secret Tower.",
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
      "Smash"
    ],
    "subAreaBreakdown": "Necropolis 1: 4 · Necropolis 2: 3 · Necropolis 3: 4 · Necropolis 4: 3 · Necropolis 5: 5 · Secret Necropolis: 0 (5 Murkrifts)",
    "chestItems": [
      "Necropolis 1 (through open container tunnel, right): Hi-Ether ×3",
      "Necropolis 1 (NW upper car via NE ramp): Agility+ Mirajewel",
      "Necropolis 1 (SE upper railcars past Smash rubble): Phoenix Pinion ×2",
      "Necropolis 1 (obscured immediately left of SE ramp): Remedy ×3",
      "Necropolis 2 (right beam near second Zap panel): Remedy ×2",
      "Necropolis 2 (north across Zap train-car bridge): Phoenix Pinion ×2",
      "Necropolis 2 (NE construction beam): Ether ×4",
      "Necropolis 3 (east girder bridge): Hi-Potion ×4",
      "Necropolis 3 (east girder bridge): Eye Drops ×3",
      "Necropolis 3 (central platform): Wearwheel",
      "Necropolis 3 (central platform): Dark Resistance+ Seed",
      "Necropolis 4 (south branch past 3 bridges): Remedy ×2",
      "Necropolis 4 (SE beam off NE ramp): Phoenix Down ×3",
      "Necropolis 4 (SW bridge after 1st Zap of top panel): Phoenix Pinion ×3",
      "Necropolis 5 (inside left storage container): Megalixir",
      "Necropolis 5 (west of Save Crystal): Wearwheel",
      "Necropolis 5 (start-area car hoisted by west ramp Zap panel): Mega Phoenix",
      "Necropolis 5 (northern upper railcars past Gimme Golem): Phoenix Down ×2",
      "Necropolis 5 (northern upper railcars past Gimme Golem): Magic+ Seed"
    ],
    "puzzleSolution": [
      {
        "heading": "Necropolis 1 & 2 — Crane Lifts & Smash Blockades",
        "steps": [
          "Bring both Zap (Searcher / Zapt) and Smash (Mythril Giant / large dragon).",
          "Necropolis 1: Climb the south ramp and Zap crane 01 to hoist the blocking railcar. Walk east through the open storage container (right = Hi-Ether ×3), climb the NE ramp to the NW upper car (Agility+ Mirajewel), Smash the SE rubble for Phoenix Pinion ×2, then descend the SE ramp and check the obscured chest immediately left of the ramp (Remedy ×3).",
          "Necropolis 2: Zap the first lift (skip the optional upper panel) and follow car roofs east to Smash rubble beside the second control panel (right beam = Remedy ×2). Zap the panel to drop a train-car bridge north (Phoenix Pinion ×2), then take the NE beam (Ether ×4) to Necropolis 3."
        ]
      },
      {
        "heading": "Necropolis 3 — Rotating Bridge & Wearwheel #1",
        "steps": [
          "Cross the east girder bridge for Hi-Potion ×4 and Eye Drops ×3, then return and head south to Zap the lift rotating the railcar bridge east toward the Gimme Golem.",
          "From the Gimme Golem, take the south beam to Zap a car into a ramp leading to the central platform (Wearwheel #1 + Dark Resistance+ Seed).",
          "Zap the central platform panel to connect a bridge northeast straight back to the Gimme Golem and hand over the Wearwheel."
        ]
      },
      {
        "heading": "Necropolis 4 — Double-Zap Bridge Alignment",
        "steps": [
          "Head east past three bridges, dip south for Remedy ×2, then take the NE ramp and SE beam for Phoenix Down ×3.",
          "Climb north to the top Zap control panel: Zap ONCE, recross the shifted bridge to loot the SW chest (Phoenix Pinion ×3), then return and Zap a SECOND time to align the bridge to Necropolis 5."
        ]
      },
      {
        "heading": "Necropolis 5 & Secret Necropolis (5 Murkrifts)",
        "steps": [
          "Necropolis 5: Zap the entry panel to drop east, enter the left storage container (Megalixir), then go south to the Save Crystal and Zap its panel to reveal the Gimme Golem.",
          "Head west for Wearwheel #2 and Zap the ramp panel (hoists a start-area car for Mega Phoenix), hand Wearwheel #2 to the Gimme Golem, and loot the northern upper railcars (Magic+ Seed + Phoenix Down ×2).",
          "Secret Necropolis (SE of Necropolis 5 — 11 Wt / 100 Thunder switch): Clear all 4 outer Murkrifts (SE: Manticore ×5 Lv. 35, Water; S: Korrigan ×5 Lv. 37, Fire + Sleep Res; W: Reaver Mu ×5 Lv. 40, Fire + Rememb Herbs; N: Red Cap ×5 Lv. 43, Water) to spawn the 5th Murkrift (Nightmare Lv. 35 — save first; Dark attacks for one-shot Prismtunity!)."
        ]
      }
    ],
    "notoriousChests": "Operate Zap cranes systematically (remember Necropolis 4’s top panel must be Zapped twice, and Necropolis 5’s final 2 chests sit on the northern upper railcars past the Gimme Golem); press the 11 Wt / 100 Thunder switch in Necropolis 5 for Secret Necropolis (5 Murkrifts).",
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
    "subAreaBreakdown": "Quacheon 1–6: 11 · Secret Quacheon 7 (unlocked via 'The Sunken Temple’s Secret'): 3",
    "chestItems": [
      "Quacheon 1 (tunnel, up right wall): Pick-Me-Up",
      "Quacheon 1 (side of wall): Wobblestopper",
      "Quacheon 1 (left ledge, same level): Lightning Marble ×3",
      "Quacheon 2 (bottom, up right wall platform): Charmchime",
      "Quacheon 2 (climb wall onto structure roof): Lightning Marble ×4",
      "Quacheon 2 (left wall down to obscured platform): Phoenix Down ×2",
      "Quacheon 3 (left, up wall onto roof): Pick-Me-Up ×2",
      "Quacheon 3 (upper roof): Lightning Marble ×2",
      "Quacheon 3 (east roof across small bridge): Charmchime",
      "Quacheon 6 (halfway along tunnel): Elixir",
      "Quacheon 7 (opposite end of Tonberry King chamber): Holy Torch ×2",
      "Secret Quacheon 7 (via non-repeatable 'The Sunken Temple’s Secret'): Curaga Mirajewel",
      "Secret Quacheon 7 (via non-repeatable 'The Sunken Temple’s Secret'): Water Resistance++ Seed",
      "Secret Quacheon 7 (via non-repeatable 'The Sunken Temple’s Secret'): Resist Blindness Seed"
    ],
    "puzzleSolution": [
      {
        "heading": "Quacheon 1 & 2 — Seagrass Gravity Walls & Charmchime #1",
        "steps": [
          "No Field Support Ability (no Zap!) is required in Sunken Temple — walk onto seagrass-covered walls to defy gravity.",
          "Quacheon 1: Climb the right seagrass wall for Pick-Me-Up, cross the center gap to the west wall for Wobblestopper, then grab Lightning Marble ×3 in the northwest.",
          "Quacheon 2: Climb the NW seagrass wall to the ledge for Charmchime #1, cross the wall to the obscured Phoenix Down ×2 chest, climb onto the roof for Lightning Marble ×4, then hand Charmchime #1 to the east Gimme Golem."
        ]
      },
      {
        "heading": "Quacheon 3 — Charmchime #2, Murkrift & Quacho Queen Watchpoint",
        "warning": "UNSTACK Lann before landing the killing blow on Quacho Queen to earn 'Accursed Man-thing!' (refightable later by speaking to her as Reynn).",
        "steps": [
          "Climb the west wall for Pick-Me-Up ×2, scale the north seagrass wall to the roof (Lightning Marble ×2), and cross the small bridge to the east roof for Charmchime #2.",
          "Optional Lv. 45 Mindflayer / Squidraken Murkrift (right side): Save ahead first; cast Reflect or use Besaid’s Star Curtains to bounce spells back for Prismtunities (heal with Potions while Reflected).",
          "Hand Charmchime #2 to the north Gimme Golem, save, and defeat Quacho Queen with Thunder (finish with unstacked Lann!)."
        ]
      },
      {
        "heading": "Quacheon 5–7 — Tonberry King & Secret Quacheon 7",
        "warning": "Intervention Quest #27 ('The Sunken Temple’s Secret') is NON-REPEATABLE — loot all 3 Secret Quacheon 7 chests immediately once the door opens!",
        "steps": [
          "Return to Quacheon 3 after Quacho Queen opens the giant clamshell, descend the linear Quacheon 5–6 tunnel (Elixir side chest), and save.",
          "Tonberry King: Weak to Thunder; 100 Dark Resistance completely nullifies Everyone’s Grudge (or burst Tonberry King down before killing his underlings). Grab Holy Torch ×2 before leaving.",
          "Secret Quacheon 7 (Chapter 21): Clear Intervention #27 to unseal the far door permanently and loot Curaga Mirajewel, Water Resistance++ Seed, and Resist Blindness Seed."
        ]
      }
    ],
    "notoriousChests": "WATCHPOINT: 3 of the 14 chests sit inside Secret Quacheon 7, unlocked ONLY by clearing non-repeatable Intervention Quest #27 'The Sunken Temple’s Secret'. Open all 3 chests immediately!",
    "revisitNote": "Revisit Quacheon 7 during or after Intervention #27.",
    "recoveryStatus": "permanent",
    "recoveryLabel": "Permanent One-Time Quest Unlock (int-27) · Loot All 3 Secret Quacheon 7 Chests Immediately",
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
    "subAreaBreakdown": "1F: 2 · 2F: 2 · 3F (9 Wt / 75 Wind switch): 2 · 4F: 2 · 5F (10 Wt / 75 Earth switch): 2 · 6F–7F & Secret Respite: 0",
    "chestItems": [
      "1F (south bridge, Flutter west): X-Potion",
      "1F (Level 4 SW past Green Crystal, behind Smash masonry): Hi-Ether ×3",
      "2F (south, guarded by optional Kuza Beast / Clearcryst 1/4): Phoenix Pinion ×3",
      "2F (bridge past SE Flutter warp crystal): Remedy+",
      "3F (eastern platform past 9 Wt / 75 Wind switch & Orange Crystal): Mega Phoenix",
      "3F (top platform past spiral stairs & Flutter): Wobblestopper ×3",
      "4F (entry bridge before east Blue Crystal): Remedy ×3",
      "4F (upper level past east Red Crystal, behind Smash masonry): Elixir",
      "5F (south bridge, Flutter SW): Lightning Spellstone",
      "5F (south bridge, Flutter SW): Ice Spellstone"
    ],
    "puzzleSolution": [
      {
        "heading": "1F & 2F — First Green Crystals & Clearcryst 1/4",
        "steps": [
          "Bring Flutter and Smash (Mythril Giant also helps on the 5F Earth switch).",
          "1F: Climb center stairs → cross south bridge → Flutter west (X-Potion) → take the east Green Crystal to 1F Level 4 SW → Smash east (Hi-Ether ×3) → center stairs to 2F.",
          "2F: Defeat the optional Kuza Beast blocking south for Clearcryst 1/4 and Phoenix Pinion ×3 (avoid spells due to Heavy Magic Counter; use physical Earth/Dark hits). Climb up, Flutter SE to the warp crystal (Remedy+ on bridge), then backtrack to the Green Crystal to reach 3F."
        ]
      },
      {
        "heading": "3F & 4F — Blue/Orange/Red Crystals & Clearcryst 2/4",
        "steps": [
          "3F: Use the Save Crystal and activate the Blue Crystal (1F shortcut). Solve the south Puzzle Switch (9 Wt / 75 Wind — e.g., Wind Toad + Sylph / Valefor) to activate the crystal to the SE platform → take the Orange Crystal east (Mega Phoenix) → warp back → spiral stairs → Flutter → Wobblestopper ×3 → center stairs to 4F.",
          "4F: Cross bridge (Remedy ×3) → activate the east Blue Crystal → defeat the optional NE Kuza Beast for Clearcryst 2/4 (IGNORE the green crystal beside it — it goes nowhere useful!).",
          "Take the east Red Crystal to 4F upper → Smash for Elixir → wrap around to the central stairs up to 5F."
        ]
      },
      {
        "heading": "5F–7F — Earth Switch, Clearcryst 3/4 & Summit Portals",
        "steps": [
          "5F: Cross south bridge → Flutter SW for Lightning Spellstone and Ice Spellstone → climb SE stairs to the Puzzle Switch (10 Wt / 75 Earth — e.g., Mythril Giant + Mini Golem).",
          "Take the activated crystal to the south platform and defeat the mandatory Kuza Kits on the bridge for Clearcryst 3/4 → climb 6F stairs to 7F.",
          "7F: Save and activate the Red Crystal (1F shortcut). Left Warp Crystal = Chamber of Wind & Earth (Tiamat & Asterius); Right Warp Crystal = Chamber of Fire & Water (Buer & Kraken)."
        ]
      },
      {
        "heading": "Ground Floor Secret Basement — Clearcryst 4/4 & Titan",
        "steps": [
          "Warp back to 1F and descend the central stairwell. Defeat the Kuza Beasts guarding the stairs for Clearcryst 4/4.",
          "Hand 1 Clearcryst to each of the 4 Gimme Golems lining the descent and step into the bottom Orange Crystal to enter Secret Respite.",
          "Titan: Extremely high HP/Defense — land critical hits (Cross Slash via Kuza Beast or Helldiver) to trigger Prismtunity and imprism it directly; bring a floating L Mirage to evade Gaia’s Wrath."
        ]
      }
    ],
    "notoriousChests": "Defeat all 4 fixed Kuza Beast / Kuza Kit groups (2F, 4F NE, 5F bridge, 1F descending stairs) for the 4 Clearcrysts to appease the 4 Gimme Golems guarding Secret Respite (Titan); ignore the dead-end Green Crystal on 4F.",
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
    "subAreaBreakdown": "Ascent 2: 1 · Ascent 4: 1 · Ascent 6 (Final Ascent): 3 · Secret Ascent: 0 (Paleberry King)",
    "chestItems": [
      "Ascent 2 (left around link 1, then right): Mega-Potion",
      "Ascent 4 (link 1 left Touch Pad, wrap left): Mega Phoenix",
      "Ascent 6 / Final Ascent (entry Touch Pad): Mega-Ether",
      "Ascent 6 / Final Ascent (link 1 right side and around): Remedy+",
      "Ascent 6 / Final Ascent (link 2 left Touch Pad, short dip south): Elixir"
    ],
    "puzzleSolution": [
      {
        "heading": "Ascent 1 & 2 — First Touch Pads & Chest 1/5",
        "steps": [
          "Ascent 1: Run straight up to the exit pad.",
          "Ascent 2: Circle left around link 1, then right to open Chest 1/5 (Mega-Potion).",
          "Continue up past the Minotaur Stack tutorial, step on the front Touch Pad, then on link 2 go RIGHT and straight up (wrapping all the way around triggers an ambush pad!)."
        ]
      },
      {
        "heading": "Exterior 1 & Ascent 3/4 — Avoiding the Left Ambush Pad",
        "steps": [
          "Exterior 1: Run straight up to the Touch Pad.",
          "Ascent 3/4: Take the left side of link 1 to the Touch Pad (crosses the barrier), then wrap left to loot Chest 2/5 (Mega Phoenix).",
          "Take link 2 straight up. On link 3, go RIGHT to the exit Touch Pad (the left Touch Pad triggers an ambush loop!)."
        ]
      },
      {
        "heading": "Exterior 2 (Ascent 5) — Secret Ascent (Paleberry King)",
        "steps": [
          "Go SOUTH / DOWN first to the lower Touch Pad to reach Secret Ascent.",
          "Step on the bottom pad to trigger Paleberry King (1,100,250 base EXP! Weak to Fire/Dark; land a critical hit to trigger Prismtunity).",
          "Back on Exterior 2, skip the first upper pad and take the SECOND upper pad to enter Final Ascent."
        ]
      },
      {
        "heading": "Final Ascent — Chests 3–5/5 to The Ends of Grymoire",
        "steps": [
          "Step on the entry pad to reach Chest 3/5 (Mega-Ether), then take the next pad.",
          "On link 1, circle right and around for Chest 4/5 (Remedy+).",
          "On link 2, take the left side to the Touch Pad, dip slightly south for Chest 5/5 (Elixir), then move back up and take the left Touch Pad to the final exit pad."
        ]
      }
    ],
    "notoriousChests": "Follow the non-ambush Touch Pads (Ascent 2 link 2 right; Ascent 3/4 link 3 right); drop south on Exterior 2 (Ascent 5) for Secret Ascent (Paleberry King, ~1.1M EXP) and skip the first upper pad to enter Final Ascent.",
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
    "puzzleSolution": [
      {
        "heading": "Mapless Navigation Rules & All 3 Warp Crystals",
        "steps": [
          "Orientation Rule 1: After every random battle, your party leader still faces their EXACT pre-battle direction — wait a beat before touching the stick so you never backtrack.",
          "Orientation Rule 2: Transparent pipes with flowing crystal souls ALWAYS point forward toward the next exit.",
          "3 Warp Crystals (each links back to Castle Exnine’s entrance): Ordeal 4 (Save + Warp Crystal), Ordeal 7 (Save + Warp Crystal — prep your 11 Wt / 125 Ice stack or bring a Seraphone here!), and Ordeal 10 (Warp Crystal ONLY — no Save Crystal in Ordeal 10; warp out to save before the final Carbuncle & boss chamber!)."
        ]
      },
      {
        "heading": "All 5 Carbuncle Illusions (Auto-Reflect — Physical Attacks Only!)",
        "steps": [
          "Every Carbuncle carries permanent Auto-Reflect (weak to Dark physical hits like Eclipse Bite; do not cast spells!) and drops Arma Gems while revealing hidden structures:",
          "1. Ordeal 4 (climb block above Warp Crystal): Reveals the western path; walk behind its perch first for Chest #10 (Mega Phoenix).",
          "2. Ordeal 7 (from Save Crystal climb left structure → SW pipe → NE pinnacle): Reveals the NW path to Chests #14–#15 (Hi-Potion ×9 & Megalixir).",
          "3. Ordeal 8 (from Chest #22 X-Potion, descend the western side of the wall 3 levels): Reveals western structures + Chest #23 (Megalixir ×3).",
          "4. Ordeal 10 (first Carbuncle straight ahead): Reveals the 3rd Warp Crystal back to entrance.",
          "5. Ordeal 10 (elite, 9,480 HP, north past Warp Crystal): Drops Carbuncle Memento and unseals the pinnacle door to Ordeal 11 (Boss Chamber, 0 chests)."
        ]
      },
      {
        "heading": "Ordeal 8 — All 12 Chests (#16–#27) & 11 Wt / 125 Ice Switch",
        "steps": [
          "Enter from the south: north block (Hi-Ether ×6) → east dead end (Phoenix Pinion ×2) → climb center NE platforms (Shell Stone ×3 & Remedy ×2) → climb NW structure (Turbo Ether ×2) → continue north (X-Potion) and NE (Mega-Ether).",
          "Return to the X-Potion chest, descend the WEST side of the wall to defeat Carbuncle #3 and loot Megalixir ×3, then climb back up to the X-Potion chest.",
          "Go west across the pipe (Haste Stone ×2) to the Puzzle Switch (11 Wt / 125 Ice — e.g., Bablizz + Squidraken / Paleberry / Shiva★). Activating it reveals a central south drop 4 levels down to Chests #25–#27 (Mega-Potion ×2, Remedy+ ×2, Mega Phoenix ×2).",
          "Climb back up and follow the soul-filled pipe north into linear Ordeal 9."
        ]
      }
    ],
    "notoriousChests": "Largest chest cluster in the game (27 chests, 12 in Ordeal 8 alone; Ordeal 11 is the boss chamber with 0 chests). Defeat all 5 Auto-Reflect Carbuncles with physical hits and bring an 11 Wt / 125 Ice stack for Ordeal 8’s lower 3 chests.",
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
    "recommendedLevel": "12–13 (varies across guides)",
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
    "secretAreaName": "Secret Cavern (South Branch off Cavern 4)",
    "unlockMethod": "Take the boulder-blocked southern side branch in Cavern 4 (near the Save Crystal), Smash the rubble, and Flutter across the gap.",
    "requiredSupportOrSwitch": "Smash + Flutter",
    "notableRewards": "Wild Fritt, Bablizz & Zapt (the two unchosen starters!) + 3 chests (Mega-Potion, Mega-Ether ×2, Mega Phoenix ×2)",
    "chestCount": 3,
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
    "secretAreaName": "Secret Slip (Northwest of Slip 3)",
    "unlockMethod": "Smash the boulder and activate the Slip 3 Puzzle Switch (permanently transforms Slip 3 into Form 2) so you can slide to the northwest exit.",
    "requiredSupportOrSwitch": "Smash + Puzzle Switch: Weight 11+ & Earth Resistance 100+",
    "notableRewards": "Holy Dragon ×2 encounter/Memento (return Lv. 20–30+; Light attacks for Prismtunity; note the Elixir chest sits on Slip 3 Form 2)",
    "chestCount": 0,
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
    "secretAreaName": "Secret Scar (South Fork off Scar 3)",
    "unlockMethod": "Defeat the Red Dragon ×3 blockade on Scar 3’s southern path (mandatory along the Chapter 10 route to obtain Fluffiflower).",
    "requiredSupportOrSwitch": "None (defeat Red Dragon ×3 blockade)",
    "notableRewards": "Cerberus XL encounter/Memento + 1 chest (Fluffiflower — required for Scar 3’s Gimme Golem)",
    "chestCount": 1,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-07",
    "number": 7,
    "dungeon": "Valley Seven",
    "secretAreaName": "Secret Cauldron (West of Cauldron 3)",
    "unlockMethod": "Chill the western molten bridge in Cauldron 3, defeat the Lv. 30 Memecoleous ×3 Murkrift, and trigger the 12 Wt / 150 Fire switch.",
    "requiredSupportOrSwitch": "Chill + Puzzle Switch: Weight 12+ & Fire Resistance 150+",
    "notableRewards": "Phoenix encounter/Memento (X-Potion or Elixir for Prismtunity; 0 trophy chests; WOFF Apocrypha V sparkle in Maxima NG+)",
    "chestCount": 0,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-08",
    "number": 8,
    "dungeon": "The Windswept Mire",
    "secretAreaName": "Secret Fen (Off Fen 2)",
    "unlockMethod": "Step onto the Puzzle Switch west of Fen 2’s Save Crystal with a heavy Water-resistant stack.",
    "requiredSupportOrSwitch": "Puzzle Switch: Weight 14+ & Water Resistance 25+",
    "notableRewards": "Flan Princess & Malboro Menace encounters/Mementos (return Lv. 40–45; note Fen 3 holds the final Remedy ×2 chest)",
    "chestCount": 0,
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
    "secretAreaName": "Secret Ophion (East of Ophion 4)",
    "unlockMethod": "Glide across the eastern gap on Ophion 4’s bottom floor (near the Save Crystal) after regaining Mirage powers in Chapter 15.",
    "requiredSupportOrSwitch": "Flutter",
    "notableRewards": "Mist Dragon ×2 encounter/Memento + 2 chests (Occult Fan, Issue 4 & Girl’s Diary, Entry 5)",
    "chestCount": 2,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-11",
    "number": 11,
    "dungeon": "Mako Reactor 0",
    "secretAreaName": "Secret Sector / Sector 6 (East of Sector 4)",
    "unlockMethod": "Loot Dazzledisk behind Sector 4’s Mythril Giant Murkrift, trigger the 15:00 meltdown, appease Sector 4’s eastern Gimme Golem, and toggle its permanent deactivation switch.",
    "requiredSupportOrSwitch": "Dazzledisk (Sector 4 Murkrift) + 15:00 meltdown run",
    "notableRewards": "Gigantuar & Gigantrot encounters/Mementos (return Lv. 60–65; Treasure Hunter Mirajewel on Gigantuar’s board)",
    "chestCount": 0,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-12",
    "number": 12,
    "dungeon": "Big Bridge",
    "secretAreaName": "Secret Tower (Left Tower in Segment 4)",
    "unlockMethod": "Defeat every standing Mythril Giant across Segments 3 and 4 so Iron Giant crashes down left of Segment 4’s Save Crystal.",
    "requiredSupportOrSwitch": "Defeat all standing Segment 3 & 4 Mythril Giants",
    "notableRewards": "Iron Giant XL encounter/Memento (cast Protect/Shell/Haste or use Protect/Shell Stones for Prismtunity; note Stealth Mirajewel is at the bottom of Segment 2’s west path)",
    "chestCount": 0,
    "tags": [
      "base"
    ]
  },
  {
    "id": "sec-13",
    "number": 13,
    "dungeon": "The Train Graveyard",
    "secretAreaName": "Secret Necropolis (Southeast of Necropolis 5)",
    "unlockMethod": "Activate the Thunder Puzzle Switch in the southeast corner of Necropolis 5.",
    "requiredSupportOrSwitch": "Puzzle Switch: Weight 11+ & Thunder Resistance 100+",
    "notableRewards": "5 Murkrifts (Manticore, Korrigan, Reaver Mu, Red Cap → single-attempt Nightmare; 0 chests)",
    "chestCount": 0,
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
    "secretAreaName": "Ground Floor Secret Basement (Secret Respite)",
    "unlockMethod": "Collect all 4 Clearcrysts from fixed Kuza Beast / Kuza Kit encounters (2F optional, 4F NE optional, 5F mandatory bridge, 1F descending stairs), appease all 4 Gimme Golems on the Ground Floor stairwell, and ride the Orange Crystal.",
    "requiredSupportOrSwitch": "4 Clearcrysts (4 Gimme Golems)",
    "notableRewards": "Titan encounter/Memento (land a critical hit with Cross Slash / Helldiver for Prismtunity; bring a floating L Mirage to evade Gaia’s Wrath)",
    "chestCount": 0,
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
    "unlocks": "Mandatory bridge to Cavern 3’s central platform.",
    "recommendedMirages": "Single Copper Gnome (M) alone meets both Wt 5 and Earth 50",
    "routeNote": "Follow the southern path from the Cavern 3 entrance directly to this switch.",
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
    "unlocks": "Raises the north bridge to Phoenix Down and Earth Hammer (for Cornelia Miniventure #1).",
    "recommendedMirages": "Copper Gnome + Chocochick or Mini Golem",
    "routeNote": "Cross Switch 1’s bridge to the central platform, then head east.",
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
    "unlocks": "Permanently shifts Slip 3 to Form 2 (irreversible!) and unlocks the Elixir chest + NW Secret Slip (Holy Dragon ×2).",
    "recommendedMirages": "Copper Gnome + Mandragora + any L Mirage (0+ Earth Res); Smash required (Mythril Giant / Sky Dragon)",
    "routeNote": "From Slip 3’s upper Save Crystal platform, slide Down → Left → Down → Left → Down → Left, climb up, and Smash the boulder.",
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
    "unlocks": "Raises the bridge to Cauldron 1’s second Fire Puzzle Switch.",
    "recommendedMirages": "Fritt / Bomb / Flammantoise + Copper Gnome",
    "routeNote": "Take the west path from Cauldron 1’s central platform (west of the blocking Gimme Golem).",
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
    "unlocks": "Raises the NW bridge to the Jaggejaw key-item chest (appeases Cauldron 1’s Gimme Golem).",
    "recommendedMirages": "Fritt / Bomb + Red Dragon",
    "routeNote": "Immediately past Switch 1’s raised bridge on Cauldron 1’s western loop.",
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
    "unlocks": "Unlocks Secret Cauldron (Phoenix encounter; 0 trophy chests) past the Memecoleous Murkrift.",
    "recommendedMirages": "Red Dragon (6 Wt, 100 Fire) + Bomb (4 Wt, 50 Fire) + Fritt (2 Wt, 100 Fire) = 12 Wt / 250 Fire (or Red Dragon + Cockatrice 3 Wt + Flammantoise 3 Wt = 12 Wt / 225 Fire)",
    "routeNote": "West fork of Cauldron 3: Chill the molten bridge, defeat the Lv. 30 Memecoleous ×3 Murkrift, then step onto this switch.",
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
    "unlocks": "Unlocks Secret Fen (Flan Princess & Malboro Menace; return Lv. 40–45).",
    "recommendedMirages": "Mega Sharqual / Adamantoise + Water Toad + Jiant twin (sort Prism Case by weight)",
    "routeNote": "Immediately west of Fen 2’s Save Crystal beside the Remedy chest.",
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
    "unlocks": "Opens Secret Necropolis (4 outer Murkrifts → 5th Nightmare Murkrift).",
    "recommendedMirages": "Zapt + Zaphr / Right Claw / Kuza Kit / Magic Jar + Jiant twin",
    "routeNote": "Southeast corner of Necropolis 5 past the Save Crystal.",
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
    "unlocks": "Activates the nearby warp crystal to the SE platform, Orange Crystal (Mega Phoenix), and 4F ascent.",
    "recommendedMirages": "Wind Toad (2F) + Sylph / Valefor / Ahriman",
    "routeNote": "Directly south of the 3F Save Crystal & Blue Warp Crystal shortcut.",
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
    "unlocks": "Activates the warp crystal to the south platform (mandatory Kuza Kits for Clearcryst 3/4) and 6F–7F stairs.",
    "recommendedMirages": "Mythril Giant (5F, 50 Earth) + Mini Golem / Copper Gnome / Sand Worm",
    "routeNote": "Up the small southeast stairs on 5F (after Fluttering SW for the two Spellstones).",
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
    "unlocks": "Reveals central drop 4 levels down to Chests #25–#27 (Mega-Potion ×2, Remedy+ ×2, Mega Phoenix ×2).",
    "recommendedMirages": "Bablizz + Squidraken / Paleberry / Shiva★ (swap at Ordeal 7 Save Crystal or via Seraphone)",
    "routeNote": "From Ordeal 8’s X-Potion chest (#22), cross west over the pipe past Haste Stone ×2 (#24) to the western end.",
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
