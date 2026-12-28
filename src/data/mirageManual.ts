import type { MirageEntry } from '../types/guide';

export interface LegendaryCaretakerGuide {
  targetCount: number;
  silverStarRule: string;
  goldStarRule: string;
  bestGrindSpot: string;
  fastBoardPriorities: string[];
  inventoryWarning: string;
}

export const LEGENDARY_CARETAKER_TIPS: LegendaryCaretakerGuide = {
  "targetCount": 100,
  "silverStarRule": "Silver Stars COUNT as +1 mastered Mirage Board toward Legendary Caretaker: simply unlock every SP node across every form in one transfiguration line (for example, Chocochick → Chocobo → Mecha Chocobo).",
  "goldStarRule": "Gold Stars (100% Genus Sync across every split branch in a family) grant optional stat-sync bonuses (25/50/75/100%) and are NOT required for Legendary Caretaker.",
  "bestGrindSpot": "EX Dungeon Z Area 6 (Wellspring Woods save-crystal room): equip the EXP Boost Mirajewel (EX Dungeon A Chest #1) and Lure Mirajewel, clear waves with Bahamut★ Megaflare or Ramuh★ Judgement Bolt (Death Mirajewel one-shots Behemoth stacks), and heal free at the save crystal.",
  "fastBoardPriorities": [
    "All standalone ★ Sui Generis Mirages (Ifrit★, Shiva★, Ramuh★, Ifreeta★, Shivalry★, Ramewl★, Bahamut★, Odin★, Diabolos★, Leviathan★, Princess Goblin★, Undead Princess★, Quacho Queen★, Ultros★, Mecha Chocobo★, Syldra★) master around Lv. 53–59.",
    "Pre-Maxima DLC and Maxima standalone Mirages (Omega God at Lv. 45, White Chocobo, Glow Moogle, Red Bonnetberry, Cactuar Johnny, 2P Tama, 2P Serafie, Boko, Mo, Ponini, Dramut, Devil Wolf, Largebuncle, Marilith, Lich, Garland, Mel) count cleanly toward the 100-board total.",
    "Split lines in the same family count individually: mastering Moogle → Kupirate (+1 Silver Star), then transfiguring to Kupicaroon and completing its branch awards a second board (+2 total).",
    "Keep 6 reserve Mirages rotating in your active party at all times while your two Level 99 carry stacks clear EX Dungeon Z — every party slot earns full XP."
  ],
  "inventoryWarning": "Check your Mirajewels every 10–15 mastered boards and discard duplicates to stay well below the hard 99-Mirajewel inventory cap."
};

export const MIRAGE_MANUAL: MirageEntry[] = [
  {
    "id": "mir-001",
    "manualNumber": 1,
    "name": "Tama",
    "size": "S",
    "release": "Base",
    "family": "Tama Family",
    "boardLine": "Tama → Tamamohimé",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Available by default.",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Tamamohimé"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Poison, Blind, Sleep",
    "notes": "Lann and Reynn's trusty navigator. She's not a bunny rabbit, in case there's any confusion there.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-002",
    "manualNumber": 2,
    "name": "Tamamohimé",
    "spoilerSafeName": "Tama’s True Form",
    "size": "L",
    "release": "Base",
    "family": "Tama Family",
    "boardLine": "Tama → Tamamohimé",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Storyline, Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Tamamohimé Memento (Postscript: Vestiges of Life)",
    "notes": "You'll get the Memento as a reward, and can then transfigure Tama.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-003",
    "manualNumber": 3,
    "name": "Yurugu",
    "size": "S",
    "release": "Base",
    "family": "Yurugu Family",
    "boardLine": "Yurugu → Kyubi",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Kyubi"
    ],
    "weaknesses": "Poison, Blind, Sleep",
    "notes": "A fox-like Mirage that, for whatever reason, attacks with Foxfire. The celebrated artist Guildenbrandt once foolishly attempted to use a yurugu as a paintbrush...",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-004",
    "manualNumber": 4,
    "name": "Kyubi",
    "size": "L",
    "release": "Base",
    "family": "Yurugu Family",
    "boardLine": "Yurugu → Kyubi",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Inflict doom.",
    "mementoRequired": "Kyubi Memento (Postscript: Vestiges of Life)",
    "notes": "A nine-tailed terror also known as the \"black fox.\" Technically, it has one tail and eight butt-swords, but let's not nitpick.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-005",
    "manualNumber": 5,
    "name": "2P Tama",
    "size": "S",
    "release": "Pre-Maxima DLC",
    "family": "Unique Mirages",
    "boardLine": "2P Tama (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict sleep.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Earth, Sleep",
    "notes": "You can only imprism her in the Coliseum. Imprism: Inflict Sleep.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-006",
    "manualNumber": 6,
    "name": "Chocochick",
    "size": "S",
    "release": "Base",
    "family": "Chocobo Family",
    "boardLine": "Chocochick → Chocobo → Mecha Chocobo (Split: Black Chocochick → Hyperion)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Wellspring Woods, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Chocobo",
      "Black Chocochick"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Dark, Berserk, Death",
    "notes": "A little chocobo that loves to waddle around.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-007",
    "manualNumber": 7,
    "name": "Chocobo",
    "size": "M",
    "release": "Base",
    "family": "Chocobo Family",
    "boardLine": "Chocochick → Chocobo → Mecha Chocobo",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands, The Coliseum",
    "prismtunity": "Give gysahl greens.",
    "transfigInto": [
      "Mecha Chocobo",
      "Chocochick"
    ],
    "supportAbilities": [
      "Joyride"
    ],
    "notes": "One of the many birds valued throughout Grymoire as a mode of transport. Flightless, but fleet on their feet. The males are called \"chocobros\"...by no one, if there's any justice in the world.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-008",
    "manualNumber": 8,
    "name": "Mecha Chocobo",
    "size": "L",
    "release": "Base",
    "family": "Chocobo Family",
    "boardLine": "Chocochick → Chocobo → Mecha Chocobo",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict berserk.",
    "mementoRequired": "Mecha Chocobo Memento (Chocolatte's Master)",
    "supportAbilities": [
      "Zap",
      "Joyride"
    ],
    "weaknesses": "Thunder, Water, Confuse, Berserk",
    "notes": "You'll get the Memento as a reward, and can then transfigure Chocobo.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-009",
    "manualNumber": 9,
    "name": "Black Chocochick",
    "size": "S",
    "release": "Base",
    "family": "Chocobo Family",
    "boardLine": "Black Chocochick → Hyperion",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Watchplains (secret area), Memento",
    "prismtunity": "Restore the mirage's HP.",
    "transfigInto": [
      "Hyperion",
      "Chocochick"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Light, Berserk, Death",
    "notes": "You can imprism this from the secret Area. This opens a transfigure for the Chocochick.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-010",
    "manualNumber": 10,
    "name": "Hyperion",
    "size": "M",
    "release": "Base",
    "family": "Chocobo Family",
    "boardLine": "Black Chocochick → Hyperion",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Hyperion Memento (The Black Chocobo)",
    "supportAbilities": [
      "Joyride"
    ],
    "notes": "You'll get the Memento as a reward, and can then transfigure the Black Chocochick or Chocobo.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-011",
    "manualNumber": 11,
    "name": "White Chocobo",
    "size": "M",
    "release": "Pre-Maxima DLC",
    "family": "Chocobo Family",
    "boardLine": "White Chocobo (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Joyride"
    ],
    "weaknesses": "Fire, Ice, Thunder, Dark, Berserk, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-012",
    "manualNumber": 12,
    "name": "Sylph",
    "size": "S",
    "release": "Base",
    "family": "Sylph/Serafie Family",
    "boardLine": "Sylph → Siren / Sylphine",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Storyline",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Siren",
      "Sylphine"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Ice, Dark, Poison, Blind, Berserk, Slow",
    "notes": "A tiny wind pixie that makes its home in forests and other places of natural beauty.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-013",
    "manualNumber": 13,
    "name": "Siren",
    "size": "L",
    "release": "Base",
    "family": "Sylph/Serafie Family",
    "boardLine": "Sylph → Siren",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Siren Memento (A Smidge of Micro-Envy)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Ice, Dark, Poison, Blind, Berserk, Slow",
    "notes": "You'll get the Memento as a reward, and can then transfigure Sylph.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-014",
    "manualNumber": 14,
    "name": "Serafie",
    "size": "S",
    "release": "Base",
    "family": "Sylph/Serafie Family",
    "boardLine": "Serafie → Diva Serafie",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Storyline",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Diva Serafie"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Ice, Dark, Poison, Blind, Berserk, Slow",
    "notes": "A laid-back wind pixie who has been buddy-buddy with Enna Kros for who knows how long. She has a very...unique interpretation of the phrase \"trying hard.\" One of her greatest pleasures in life is playing tricks on poor Tama.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-015",
    "manualNumber": 15,
    "name": "Diva Serafie",
    "spoilerSafeName": "Serafie’s Postscript Form",
    "size": "L",
    "release": "Base",
    "family": "Sylph/Serafie Family",
    "boardLine": "Serafie → Diva Serafie",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Diva Serafie Memento (A Smidge of Micro-Envy)",
    "supportAbilities": [
      "Flutter"
    ],
    "notes": "You'll get the Memento as a reward, and can then transfigure Serafie.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-016",
    "manualNumber": 16,
    "name": "2P Serafie",
    "size": "S",
    "release": "Pre-Maxima DLC",
    "family": "Unique Mirages",
    "boardLine": "2P Serafie (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Evade the Mirage's attacks.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Fire, Thunder, Earth, Dark, Poison, Blind, Berserk, Slow",
    "notes": "You can only imprism her in the Coliseum. Imprism: Evade an attack.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-017",
    "manualNumber": 17,
    "name": "Mu",
    "size": "S",
    "release": "Base",
    "family": "Mu/Carbuncle Family",
    "boardLine": "Mu → Skull Eater → Carbuncle (Split: Reaver Mu → Nut Eater)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Wellspring Woods, Pyreglow Forest, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Skull Eater",
      "Reaver Mu"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Thunder, Oblivion, Berserk",
    "notes": "S-size Mu/Carbuncle Family Mirage (Mu → Skull Eater → Carbuncle (Split: Reaver Mu → Nut Eater)). Encountered in Wellspring Woods, Pyreglow Forest, The Coliseum. Field support: Stroll.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-018",
    "manualNumber": 18,
    "name": "Skull Eater",
    "size": "M",
    "release": "Base",
    "family": "Mu/Carbuncle Family",
    "boardLine": "Mu → Skull Eater → Carbuncle",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Train Graveyard, The Coliseum",
    "prismtunity": "Bestow regen on the mirage.",
    "transfigInto": [
      "Carbuncle",
      "Mu"
    ],
    "weaknesses": "Oblivion, Berserk",
    "notes": "A mu relative that's constantly munching on a skull. Cute, but don't let that fool you or you'll be next. Technically, it just nibbles skulls and doesn't actually eat them—but sadly, \"nibbler\" was already taken.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-019",
    "manualNumber": 19,
    "name": "Carbuncle",
    "size": "M",
    "release": "Base",
    "family": "Mu/Carbuncle Family",
    "boardLine": "Mu → Skull Eater → Carbuncle",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Reflect magic back.",
    "mementoRequired": "Carbuncle Memento (Castle Exnine 5th Carbuncle)",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Dark, Oblivion, Berserk",
    "notes": "The first place you can see a Carbuncle is in the Murkrift, otherwise you'll get the Memento from the boss in Castle Exnine.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-020",
    "manualNumber": 20,
    "name": "Reaver Mu",
    "size": "S",
    "release": "Base",
    "family": "Mu/Carbuncle Family",
    "boardLine": "Reaver Mu → Nut Eater",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest, The Coliseum",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Nut Eater",
      "Mu"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Thunder, Poison, Confuse, Berserk",
    "notes": "S-size Mu/Carbuncle Family Mirage (Reaver Mu → Nut Eater). Encountered in Pyreglow Forest, The Coliseum. Field support: Stroll.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-021",
    "manualNumber": 21,
    "name": "Nut Eater",
    "size": "M",
    "release": "Base",
    "family": "Mu/Carbuncle Family",
    "boardLine": "Reaver Mu → Nut Eater",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Windswept Mire, The Phantom Sands",
    "prismtunity": "Use magical enhancements on the mirage.",
    "transfigInto": [
      "Reaver Mu"
    ],
    "notes": "A relative of the mu that continually munches on skull-shaped nuts. Can heal itself with a nutty bite.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-022",
    "manualNumber": 22,
    "name": "Topaz Carbuncle",
    "size": "M",
    "release": "Pre-Maxima DLC",
    "family": "Mu/Carbuncle Family",
    "boardLine": "Topaz Carbuncle (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Wind, Poison, Confuse, Berserk",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-023",
    "manualNumber": 23,
    "name": "Goblin",
    "size": "M",
    "release": "Base",
    "family": "Goblin Family",
    "boardLine": "Goblin → Goblin Guard → Princess Goblin (Split: Red Cap → Red Captain)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Watchplains, Castle Exnine, The Coliseum",
    "prismtunity": "Reduce its HP.",
    "transfigInto": [
      "Goblin Guard",
      "Red Cap"
    ],
    "weaknesses": "Water, Light, Poison, Confuse, Berserk",
    "notes": "M-size Goblin Family Mirage (Goblin → Goblin Guard → Princess Goblin (Split: Red Cap → Red Captain)). Encountered in The Watchplains, Castle Exnine, The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-024",
    "manualNumber": 24,
    "name": "Goblin Guard",
    "size": "M",
    "release": "Base",
    "family": "Goblin Family",
    "boardLine": "Goblin → Goblin Guard → Princess Goblin",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Watchplains, Castle Exnine",
    "prismtunity": "Bestow protect on the mirage.",
    "transfigInto": [
      "Princess Goblin",
      "Goblin"
    ],
    "notes": "M-size Goblin Family Mirage (Goblin → Goblin Guard → Princess Goblin). Encountered in The Watchplains, Castle Exnine.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-025",
    "manualNumber": 25,
    "name": "Princess Goblin",
    "size": "M",
    "release": "Base",
    "family": "Goblin Family",
    "boardLine": "Goblin → Goblin Guard → Princess Goblin",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Princess Goblin Memento (Where Art Thou, Smoochy-Poo?)",
    "notes": "You'll get the Memento as a reward, and can then transfigure Goblin Guard.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-026",
    "manualNumber": 26,
    "name": "Red Cap",
    "size": "M",
    "release": "Base",
    "family": "Goblin Family",
    "boardLine": "Red Cap → Red Captain",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Watchplains, The Chainroad",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "Red Captain",
      "Goblin"
    ],
    "weaknesses": "Water, Light, Poison, Confuse, Berserk",
    "notes": "M-size Goblin Family Mirage (Red Cap → Red Captain). Encountered in The Watchplains, The Chainroad.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-027",
    "manualNumber": 27,
    "name": "Red Captain",
    "size": "M",
    "release": "Base",
    "family": "Goblin Family",
    "boardLine": "Red Cap → Red Captain",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Watchplains, The Chainroad",
    "prismtunity": "Inflict confusion.",
    "transfigInto": [
      "Red Cap"
    ],
    "notes": "A goblin commander capable of buffing all allies. That's why their armor is so shiny.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-028",
    "manualNumber": 28,
    "name": "Mandragora",
    "size": "S",
    "release": "Base",
    "family": "Mandragora Family",
    "boardLine": "Mandragora → Malboro (Split: Korrigan → Malboro Menace)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Nether Nebula, The Watchplains",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Malboro",
      "Korrigan"
    ],
    "weaknesses": "Fire, Wind, Oblivion, Slow, Death",
    "notes": "S-size Mandragora Family Mirage (Mandragora → Malboro (Split: Korrigan → Malboro Menace)). Encountered in The Nether Nebula, The Watchplains.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-029",
    "manualNumber": 29,
    "name": "Malboro",
    "size": "L",
    "release": "Base",
    "family": "Mandragora Family",
    "boardLine": "Mandragora → Malboro",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Windswept Mire, The Coliseum",
    "prismtunity": "Inflict status ailments.",
    "transfigInto": [
      "Mandragora"
    ],
    "weaknesses": "Fire, Oblivion, Slow, Death",
    "notes": "Covered with flailing tentacles, this malignant monstrosity really needs some mouthwash. The fumes it exudes from its mouth cause all sorts of maladies... Just how bad is its Bad Breath?!",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-030",
    "manualNumber": 30,
    "name": "Korrigan",
    "size": "S",
    "release": "Base",
    "family": "Mandragora Family",
    "boardLine": "Korrigan → Malboro Menace",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Valley Seven, Castle Exnine, The Coliseum",
    "prismtunity": "Inflict sleep.",
    "transfigInto": [
      "Malboro Menace",
      "Mandragora"
    ],
    "weaknesses": "Fire, Wind, Light, Oblivion, Slow, Death",
    "notes": "A dark-hued Mirage that uses plantlike attacks. Korrigans are absolutely inkorrigible to the...uh, kore.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-031",
    "manualNumber": 31,
    "name": "Malboro Menace",
    "size": "L",
    "release": "Base",
    "family": "Mandragora Family",
    "boardLine": "Korrigan → Malboro Menace",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Windswept Mire (secret area), Memento",
    "prismtunity": "Inflict status ailments.",
    "mementoRequired": "Malboro Menace Memento (Windswept Mire Secret Area)",
    "weaknesses": "Fire, Light, Oblivion, Slow, Death",
    "notes": "Defeat the Malboro Menace and Princess Flan in the secret area for the Memento, and then transfigure a Korrigan.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-032",
    "manualNumber": 32,
    "name": "Copper Gnome",
    "size": "M",
    "release": "Base",
    "family": "Gnome Family",
    "boardLine": "Copper Gnome → Mythril Giant → Iron Giant (Split: Lead Gnome → Chrome Giant)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Nether Nebula, The Dragon Scars, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Mythril Giant",
      "Lead Gnome"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Thunder, Wind, Sleep, Oblivion, Berserk",
    "notes": "M-size Gnome Family Mirage (Copper Gnome → Mythril Giant → Iron Giant (Split: Lead Gnome → Chrome Giant)). Encountered in The Nether Nebula, The Dragon Scars, The Coliseum. Field support: Smash.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-033",
    "manualNumber": 33,
    "name": "Mythril Giant",
    "size": "L",
    "release": "Base",
    "family": "Gnome Family",
    "boardLine": "Copper Gnome → Mythril Giant → Iron Giant",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Big Bridge, Castle Exnine, The Coliseum",
    "prismtunity": "Use magical enhancements on the mirage.",
    "transfigInto": [
      "Iron Giant",
      "Copper Gnome"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Thunder, Wind, Confuse, Sleep, Oblivion, Berserk",
    "notes": "A towering Mirage made of a rare metal. Capable of taking a beating, and strong as well. Mythril is harder than steel, so fist-bumping is not recommended.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-034",
    "manualNumber": 34,
    "name": "Iron Giant",
    "size": "XL",
    "release": "Base",
    "family": "Gnome Family",
    "boardLine": "Copper Gnome → Mythril Giant → Iron Giant",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Big Bridge (secret area), Memento",
    "prismtunity": "Use magical enhancements on the mirage.",
    "mementoRequired": "Iron Giant Memento (Big Bridge Secret Area)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Thunder, Wind, Sleep, Oblivion, Berserk",
    "notes": "If you don't imprism it, you'll get the Memento as a reward, and can then transfigure Mythril Giant.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-035",
    "manualNumber": 35,
    "name": "Lead Gnome",
    "size": "M",
    "release": "Base",
    "family": "Gnome Family",
    "boardLine": "Lead Gnome → Chrome Giant",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Valley Seven, The Chainroad",
    "prismtunity": "Bestow shell on the mirage.",
    "transfigInto": [
      "Chrome Giant",
      "Copper Gnome"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Fire, Thunder, Confuse, Sleep, Oblivion, Berserk",
    "notes": "A metallic Mirage with a toxic touch and a Body Slam ability that takes full advantage of its hardened body.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-036",
    "manualNumber": 36,
    "name": "Chrome Giant",
    "size": "L",
    "release": "Base",
    "family": "Gnome Family",
    "boardLine": "Lead Gnome → Chrome Giant",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Train Graveyard",
    "prismtunity": "Evade the mirage's attacks.",
    "transfigInto": [
      "Lead Gnome"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Thunder, Dark, Sleep, Oblivion, Berserk",
    "notes": "A Mirage with a menacing mace that delivers punishing blows. Takes less damage when unstacked. The burning question is, is it chrome-plated, or chrome all the way through?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-037",
    "manualNumber": 37,
    "name": "Mini Golem",
    "size": "S",
    "release": "Base",
    "family": "Golem Family",
    "boardLine": "Mini Golem → Water Golem / Golem Head",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Nether Nebula, The Dragon Scars, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Water Golem",
      "Golem Head"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Wind, Oblivion",
    "notes": "A Mirage that looks like someone stapled a set of arms and legs to a head.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-038",
    "manualNumber": 38,
    "name": "Water Golem",
    "size": "S",
    "release": "Base",
    "family": "Golem Family",
    "boardLine": "Mini Golem → Water Golem",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "Mini Golem"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Thunder, Oblivion",
    "notes": "An itty-bitty golem variant with a surprisingly high threshold for physical pain. Hit it with magic, however...",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-039",
    "manualNumber": 39,
    "name": "Golem Head",
    "size": "S",
    "release": "Base",
    "family": "Golem Family",
    "boardLine": "Mini Golem → Golem Head",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Inflict defense↓.",
    "mementoRequired": "Golem Head Memento (No One's Tools)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Wind, Oblivion, Berserk",
    "notes": "You'll get the Memento as a reward, and can then transfigure a Water Golem.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-040",
    "manualNumber": 40,
    "name": "Floating Eye",
    "size": "M",
    "release": "Base",
    "family": "Floating Eye Family",
    "boardLine": "Floating Eye → Ahriman (Split: Blood Eye → Buer)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Nether Nebula, Saronia Docks, The Coliseum",
    "prismtunity": "Once per battle: leave only this mirage standing.",
    "transfigInto": [
      "Ahriman",
      "Blood Eye"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Wind, Light, Poison, Blind, Slow, Death",
    "notes": "M-size Floating Eye Family Mirage (Floating Eye → Ahriman (Split: Blood Eye → Buer)). Encountered in The Nether Nebula, Saronia Docks, The Coliseum. Field support: Flutter.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-041",
    "manualNumber": 41,
    "name": "Ahriman",
    "size": "L",
    "release": "Base",
    "family": "Floating Eye Family",
    "boardLine": "Floating Eye → Ahriman",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Saronia Docks, The Coliseum",
    "prismtunity": "Inflict blind.",
    "transfigInto": [
      "Floating Eye"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "notes": "L-size Floating Eye Family Mirage (Floating Eye → Ahriman). Encountered in Saronia Docks, The Coliseum. Field support: Flutter.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-042",
    "manualNumber": 42,
    "name": "Blood Eye",
    "size": "M",
    "release": "Base",
    "family": "Floating Eye Family",
    "boardLine": "Blood Eye → Buer",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Dragon Scars, Valley Seven, The Coliseum",
    "prismtunity": "Once per battle: leave only this mirage standing.",
    "transfigInto": [
      "Buer",
      "Floating Eye"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Water, Light, Poison, Blind, Slow, Death",
    "notes": "M-size Floating Eye Family Mirage (Blood Eye → Buer). Encountered in The Dragon Scars, Valley Seven, The Coliseum. Field support: Flutter.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-043",
    "manualNumber": 43,
    "name": "Buer",
    "size": "L",
    "release": "Base",
    "family": "Floating Eye Family",
    "boardLine": "Blood Eye → Buer",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Inflict confusion.",
    "mementoRequired": "Buer Memento (Crystal Tower / Coliseum)",
    "supportAbilities": [
      "Flutter"
    ],
    "notes": "You'll get the Memento as a reward, and can then transfigure a Blood Eye or Ahriman.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-044",
    "manualNumber": 44,
    "name": "Fritt",
    "size": "S",
    "release": "Base",
    "family": "Ifrit Family",
    "boardLine": "Fritt → Affrite → Ifrit / Ifreeta (Parallel EX C: Weeglee → Gleed → Gleefrit)",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "The Nether Nebula (secret area)",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Affrite",
      "Weeglee"
    ],
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Water, Berserk",
    "notes": "S-size Ifrit Family Mirage (Fritt → Affrite → Ifrit / Ifreeta (Parallel EX C: Weeglee → Gleed → Gleefrit)). Encountered in The Nether Nebula (secret area). Field support: Sizzle.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-045",
    "manualNumber": 45,
    "name": "Affrite",
    "size": "M",
    "release": "Base",
    "family": "Ifrit Family",
    "boardLine": "Fritt → Affrite → Ifrit / Ifreeta",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Transfigure Fritt.",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Ifrit",
      "Ifreeta",
      "Gleed"
    ],
    "supportAbilities": [
      "Sizzle"
    ],
    "notes": "A fritt in the throes of adolescence. You can tell from the attitude and the fact that he desperately, desperately needs a haircut.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-046",
    "manualNumber": 46,
    "name": "Ifrit",
    "size": "L",
    "release": "Base",
    "family": "Ifrit Family",
    "boardLine": "Fritt → Affrite → Ifrit",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Ifrit Memento (Defeat Ifrit★ in Coliseum)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Water",
    "notes": "Defeating Ifrit★ gives you the Memento.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-047",
    "manualNumber": 47,
    "name": "Ifreeta",
    "size": "L",
    "release": "Base",
    "family": "Ifrit Family",
    "boardLine": "Fritt → Affrite → Ifreeta",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Ifreeta Memento (Fire Drill)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Water, Dark",
    "notes": "Defeating Ifreeta★ gives you the Memento.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-048",
    "manualNumber": 48,
    "name": "Weeglee",
    "size": "S",
    "release": "Base",
    "family": "Ifrit Family",
    "boardLine": "Weeglee → Gleed → Gleefrit",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "EX Dungeon C, Memento",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Gleed"
    ],
    "mementoRequired": "Weeglee Memento (EX Dungeon C)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Light, Berserk",
    "notes": "You get the Memento from EX Dungeon C. transfigure Fritt.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-049",
    "manualNumber": 49,
    "name": "Gleed",
    "size": "M",
    "release": "Base",
    "family": "Ifrit Family",
    "boardLine": "Weeglee → Gleed → Gleefrit",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Gleefrit"
    ],
    "mementoRequired": "Gleed Memento (EX Dungeon C)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Light",
    "notes": "You get the Memento from EX Dungeon C. transfigure Affrite.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-050",
    "manualNumber": 50,
    "name": "Gleefrit",
    "size": "L",
    "release": "Base",
    "family": "Ifrit Family",
    "boardLine": "Weeglee → Gleed → Gleefrit",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Gleefrit Memento (EX Dungeon C)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Light",
    "notes": "You get the Memento from EX Dungeon C. transfigure Ifrit.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-051",
    "manualNumber": 51,
    "name": "Bablizz",
    "size": "S",
    "release": "Base",
    "family": "Shiva Family",
    "boardLine": "Bablizz → Mishiva → Shiva / Shivalry (Parallel EX A: Brrblizz → Shivverina → Shivver)",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "The Nether Nebula (secret area)",
    "prismtunity": "Use ice attacks.",
    "transfigInto": [
      "Mishiva",
      "Brrblizz"
    ],
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Dark, Slow",
    "notes": "S-size Shiva Family Mirage (Bablizz → Mishiva → Shiva / Shivalry (Parallel EX A: Brrblizz → Shivverina → Shivver)). Encountered in The Nether Nebula (secret area). Field support: Chill.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-052",
    "manualNumber": 52,
    "name": "Mishiva",
    "size": "M",
    "release": "Base",
    "family": "Shiva Family",
    "boardLine": "Bablizz → Mishiva → Shiva / Shivalry",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Transfigure Bablizz",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Shiva",
      "Shivalry",
      "Shivverina"
    ],
    "supportAbilities": [
      "Chill"
    ],
    "notes": "A bablizz that's grown into a chilly little ice princess. Her magic arsenal has expanded to more than just ice attacks, but her vocabulary still needs some work.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-053",
    "manualNumber": 53,
    "name": "Shiva",
    "size": "L",
    "release": "Base",
    "family": "Shiva Family",
    "boardLine": "Bablizz → Mishiva → Shiva",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Shiva Memento (Defeat Shiva★ in Coliseum)",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Dark",
    "notes": "Defeating Shiva★ gives you the Memento.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-054",
    "manualNumber": 54,
    "name": "Shivalry",
    "size": "L",
    "release": "Base",
    "family": "Shiva Family",
    "boardLine": "Bablizz → Mishiva → Shivalry",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Shivalry Memento (Cold, Hard Justice)",
    "supportAbilities": [
      "Chill"
    ],
    "notes": "A rare male Shiva. Drives his female counterpart up the wall with lengthy \"superhero\" monologues. Cannot be defeated with space rocks or the color yellow.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-055",
    "manualNumber": 55,
    "name": "Brrblizz",
    "size": "S",
    "release": "Base",
    "family": "Shiva Family",
    "boardLine": "Brrblizz → Shivverina → Shivver",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "EX Dungeon A, Memento",
    "prismtunity": "Use ice attacks.",
    "transfigInto": [
      "Shivverina"
    ],
    "mementoRequired": "Brrblizz Memento (EX Dungeon A)",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Thunder, Light, Slow",
    "notes": "You get the Memento from EX Dungeon A. transfigure Bablizz.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-056",
    "manualNumber": 56,
    "name": "Shivverina",
    "size": "M",
    "release": "Base",
    "family": "Shiva Family",
    "boardLine": "Brrblizz → Shivverina → Shivver",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Shivver"
    ],
    "mementoRequired": "Shivverina Memento (EX Dungeon A)",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Thunder, Light",
    "notes": "You get the Memento from EX Dungeon A. transfigure Mishiva.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-057",
    "manualNumber": 57,
    "name": "Shivver",
    "size": "L",
    "release": "Base",
    "family": "Shiva Family",
    "boardLine": "Brrblizz → Shivverina → Shivver",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Shivver Memento (EX Dungeon A)",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Thunder, Water, Light, Slow",
    "notes": "You get the Memento from EX Dungeon A. transfigure Shiva.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-058",
    "manualNumber": 58,
    "name": "Zapt",
    "size": "S",
    "release": "Base",
    "family": "Ramuh Family",
    "boardLine": "Zapt → Zaphr → Ramuh / Ramewl (Parallel EX B: Joult → Voultr → Rairamuh)",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "The Nether Nebula (secret area)",
    "prismtunity": "Use thunder attacks.",
    "transfigInto": [
      "Zaphr",
      "Joult"
    ],
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Earth, Dark, Oblivion",
    "notes": "S-size Ramuh Family Mirage (Zapt → Zaphr → Ramuh / Ramewl (Parallel EX B: Joult → Voultr → Rairamuh)). Encountered in The Nether Nebula (secret area). Field support: Zap.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-059",
    "manualNumber": 59,
    "name": "Zaphr",
    "size": "M",
    "release": "Base",
    "family": "Ramuh Family",
    "boardLine": "Zapt → Zaphr → Ramuh / Ramewl",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Transfigure Zapt",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Ramuh",
      "Ramewl",
      "Voultr"
    ],
    "supportAbilities": [
      "Zap"
    ],
    "notes": "A Mirage that resembles a little boy. He's gotten the hang of summoning lightning with a snap of his fingers, and looks good doing it.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-060",
    "manualNumber": 60,
    "name": "Ramuh",
    "size": "L",
    "release": "Base",
    "family": "Ramuh Family",
    "boardLine": "Zapt → Zaphr → Ramuh",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Ramuh Memento (Defeat Ramuh★ in Coliseum)",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Earth, Dark",
    "notes": "Defeating Ramuh★ gives you the Memento.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-061",
    "manualNumber": 61,
    "name": "Ramewl",
    "size": "L",
    "release": "Base",
    "family": "Ramuh Family",
    "boardLine": "Zapt → Zaphr → Ramewl",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Ramewl Memento (Five Cogna Lords: Cornelia, Part I)",
    "supportAbilities": [
      "Zap"
    ],
    "notes": "Ramuh's granddaughter and a truly, er, eloquent speaker. Her hair spikes up when electrified, saving her hours of primping in front of the bathroom mirror every morning.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-062",
    "manualNumber": 62,
    "name": "Joult",
    "size": "S",
    "release": "Base",
    "family": "Ramuh Family",
    "boardLine": "Joult → Voultr → Rairamuh",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "EX Dungeon B, Memento",
    "prismtunity": "Use thunder attacks.",
    "transfigInto": [
      "Voultr"
    ],
    "mementoRequired": "Joult Memento (EX Dungeon B)",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Fire, Ice, Wind, Earth, Light, Oblivion",
    "notes": "You get the Memento from EX Dungeon B. transfigure Zapt.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-063",
    "manualNumber": 63,
    "name": "Voultr",
    "size": "M",
    "release": "Base",
    "family": "Ramuh Family",
    "boardLine": "Joult → Voultr → Rairamuh",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "transfigInto": [
      "Rairamuh"
    ],
    "mementoRequired": "Voultr Memento (EX Dungeon B)",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Fire, Ice, Wind, Earth, Light",
    "notes": "You get the Memento from EX Dungeon B. transfigure Zaphr.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-064",
    "manualNumber": 64,
    "name": "Rairamuh",
    "size": "L",
    "release": "Base",
    "family": "Ramuh Family",
    "boardLine": "Joult → Voultr → Rairamuh",
    "masteryLevel": 72,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Rairamuh Memento (EX Dungeon B)",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Fire, Ice, Wind, Earth, Light",
    "notes": "You get the Memento from EX Dungeon B. transfigure Ramuh.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-065",
    "manualNumber": 65,
    "name": "White Nakk",
    "size": "S",
    "release": "Base",
    "family": "Nakk Family",
    "boardLine": "White Nakk → Fenrir → Cerberus (Split: Black Nakk → Elefenrir)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Icicle Ridge, The Coliseum",
    "prismtunity": "Use ice attacks.",
    "transfigInto": [
      "Fenrir",
      "Black Nakk"
    ],
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Confuse",
    "notes": "A wolflike Mirage with sharp fangs and thick fur to protect against the cold.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-066",
    "manualNumber": 66,
    "name": "Fenrir",
    "size": "L",
    "release": "Base",
    "family": "Nakk Family",
    "boardLine": "White Nakk → Fenrir → Cerberus",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Cerberus"
    ],
    "mementoRequired": "Fenrir Memento (Icicle Ridge / Coliseum)",
    "supportAbilities": [
      "Chill",
      "Joyride"
    ],
    "weaknesses": "Fire, Dark",
    "notes": "You get the Memento for defeating Grandfenrir in the Icicle Ridge. transfigure White Nakk.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-067",
    "manualNumber": 67,
    "name": "Cerberus",
    "size": "XL",
    "release": "Base",
    "family": "Nakk Family",
    "boardLine": "White Nakk → Fenrir → Cerberus",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Dragon Scars (secret area), Memento",
    "prismtunity": "Use fire, ice, and thunder attacks.",
    "mementoRequired": "Cerberus Memento (Dragon Scars Secret Area)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Light, Confuse, Sleep, Berserk",
    "notes": "A huge Mirage that attacks with three elements from its three heads—two of which, strangely, don't seem to be attached. A certain Mr. Valentine packs a gun named after this Mirage, but neither he nor his weapon seem to be around.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-068",
    "manualNumber": 68,
    "name": "Black Nakk",
    "size": "S",
    "release": "Base",
    "family": "Nakk Family",
    "boardLine": "Black Nakk → Elefenrir",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Watchplains, Valley Seven",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Elefenrir",
      "White Nakk"
    ],
    "weaknesses": "Ice, Water, Light, Poison, Confuse, Oblivion",
    "notes": "S-size Nakk Family Mirage (Black Nakk → Elefenrir). Encountered in The Watchplains, Valley Seven.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-069",
    "manualNumber": 69,
    "name": "Elefenrir",
    "size": "L",
    "release": "Base",
    "family": "Nakk Family",
    "boardLine": "Black Nakk → Elefenrir",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Elefenrir Memento (Chosen by the Tribe)",
    "supportAbilities": [
      "Zap",
      "Joyride"
    ],
    "weaknesses": "Light, Poison, Confuse, Oblivion",
    "notes": "You get the Memento for completing the Intervention Quest. transfigure Black Nakk.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-070",
    "manualNumber": 70,
    "name": "Babyhemoth",
    "size": "M",
    "release": "Base",
    "family": "Behemoth Family",
    "boardLine": "Babyhemoth → Behemoth → Behemonster (Split: Kuza Kit → Kuza Beast)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest, Icicle Ridge, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Behemoth",
      "Kuza Kit"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Dark, Berserk",
    "notes": "Don't rock-a-bye this baby, or you'll be sorry when it counters. Those horns are plenty sharp!",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-071",
    "manualNumber": 71,
    "name": "Behemoth",
    "size": "L",
    "release": "Base",
    "family": "Behemoth Family",
    "boardLine": "Babyhemoth → Behemoth → Behemonster",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Valley Seven, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Behemonster",
      "Babyhemoth"
    ],
    "supportAbilities": [
      "Smash",
      "Joyride"
    ],
    "notes": "A hulking beast with large, powerful horns. Also a heavy mouth breather.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-072",
    "manualNumber": 72,
    "name": "Behemonster",
    "size": "XL",
    "release": "Base",
    "family": "Behemoth Family",
    "boardLine": "Babyhemoth → Behemoth → Behemonster",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Behemoth"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Dark, Poison, Berserk",
    "notes": "This legendary brute comes complete with twice the ferocity and thrice the anger management issues of its relatively calmer kin. Walks on two legs to show off its ripped abs.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-073",
    "manualNumber": 73,
    "name": "Kuza Kit",
    "size": "M",
    "release": "Base",
    "family": "Behemoth Family",
    "boardLine": "Kuza Kit → Kuza Beast",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Big Bridge",
    "prismtunity": "Land a counterattack.",
    "transfigInto": [
      "Kuza Beast",
      "Babyhemoth"
    ],
    "weaknesses": "Earth, Dark, Berserk",
    "notes": "A beast wreathed in lightning. It specializes in thunder attacks and packs a mean magical counter.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-074",
    "manualNumber": 74,
    "name": "Kuza Beast",
    "size": "L",
    "release": "Base",
    "family": "Behemoth Family",
    "boardLine": "Kuza Kit → Kuza Beast",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower, Castle Exnine, The Coliseum",
    "prismtunity": "Land a counterattack.",
    "transfigInto": [
      "Kuza Kit"
    ],
    "notes": "A formidable foe with large horns that positively crackle with electricity.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-075",
    "manualNumber": 75,
    "name": "Dark Behemoth",
    "size": "L",
    "release": "Pre-Maxima DLC",
    "family": "Behemoth Family",
    "boardLine": "Dark Behemoth (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use physical attacks.",
    "supportAbilities": [
      "Smash",
      "Joyride"
    ],
    "weaknesses": "Fire, Light, Berserk, Slow",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-076",
    "manualNumber": 76,
    "name": "Moogle",
    "size": "S",
    "release": "Base",
    "family": "Moogle Family",
    "boardLine": "Moogle → Kupirate (Split: Kupicaroon)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest, The Crystal Tower, The Coliseum",
    "prismtunity": "Restore the mirage's HP.",
    "transfigInto": [
      "Kupirate",
      "Kupicaroon"
    ],
    "supportAbilities": [
      "Flutter",
      "Stroll"
    ],
    "weaknesses": "Ice, Dark, Poison, Sleep, Oblivion, Sleep, Death",
    "notes": "S-size Moogle Family Mirage (Moogle → Kupirate (Split: Kupicaroon)). Encountered in Pyreglow Forest, The Crystal Tower, The Coliseum. Field support: Flutter, Stroll.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-077",
    "manualNumber": 77,
    "name": "Kupirate",
    "size": "S",
    "release": "Base",
    "family": "Moogle Family",
    "boardLine": "Moogle → Kupirate",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Saronia Docks, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Moogle"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Thunder, Wind, Poison, Sleep, Oblivion, Sleep, Death",
    "notes": "Marine moogles with a penchant for piracy. They spend their weekends relaxing on the beach. Through the wonders of Grymoirian magic (also known as \"budget limitations\"), they all share the same voice.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-078",
    "manualNumber": 78,
    "name": "Kupicaroon",
    "size": "S",
    "release": "Base",
    "family": "Moogle Family",
    "boardLine": "Moogle → Kupicaroon",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Saronia Docks (secret area), Memento",
    "prismtunity": "Inflict berserk.",
    "mementoRequired": "Kupicaroon Memento (Saronia Docks Secret Ghost Ship)",
    "supportAbilities": [
      "Flutter"
    ],
    "notes": "An expert at water attacks. These moogles roll with a different crowd than Faris's crew, but that story... will have to wait for another day. Watch out for their \"Kuparrr!\" ability, which causes berserk.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-079",
    "manualNumber": 79,
    "name": "Glow Moogle",
    "size": "S",
    "release": "Pre-Maxima DLC",
    "family": "Moogle Family",
    "boardLine": "Glow Moogle (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Restore the Mirage's HP.",
    "supportAbilities": [
      "Flutter",
      "Stroll"
    ],
    "weaknesses": "Ice, Dark, Poison, Sleep",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-080",
    "manualNumber": 80,
    "name": "Deathskull",
    "size": "M",
    "release": "Base",
    "family": "Deathskull Family",
    "boardLine": "Deathskull → Undead Princess (Split: Mordskull → Metalliskull)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest, Icicle Ridge, The Coliseum",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Undead Princess",
      "Mordskull"
    ],
    "weaknesses": "Fire, Wind, Light, Confuse, Sleep, Oblivion, Slow",
    "notes": "An undead Mirage that can unleash an entire spellbook's worth of magical attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-081",
    "manualNumber": 81,
    "name": "Undead Princess",
    "size": "L",
    "release": "Base",
    "family": "Deathskull Family",
    "boardLine": "Deathskull → Undead Princess",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Undead Princess Memento (Never Cross the Boss)",
    "weaknesses": "Fire, Light, Confuse, Sleep, Oblivion, Slow",
    "notes": "Earn the Undead Princess Memento by completing Intervention Quest #4 “Never Cross the Boss,” then transfigure Deathskull.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-082",
    "manualNumber": 82,
    "name": "Mordskull",
    "size": "M",
    "release": "Base",
    "family": "Deathskull Family",
    "boardLine": "Mordskull → Metalliskull",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Train Graveyard",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Metalliskull",
      "Deathskull"
    ],
    "weaknesses": "Fire, Wind, Light, Confuse, Sleep, Oblivion, Slow",
    "notes": "A Mirage that excels in earth magic, but don't forget that scythe leaves a nasty mark too.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-083",
    "manualNumber": 83,
    "name": "Metalliskull",
    "size": "M",
    "release": "Base",
    "family": "Deathskull Family",
    "boardLine": "Mordskull → Metalliskull",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Inflict oblivion.",
    "mementoRequired": "Metalliskull Memento (A Grudge That Won't Budge)",
    "weaknesses": "Fire, Wind, Light, Poison, Sleep, Blind, Oblivion, Slow",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-084",
    "manualNumber": 84,
    "name": "Right Claw",
    "size": "L",
    "release": "Base",
    "family": "Claw Family",
    "boardLine": "Right Claw ↔ Left Claw",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest, Icicle Ridge, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Left Claw"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Ice, Water, Earth, Dark, Oblivion, Berserk",
    "notes": "A Mirage that loves slicing and dicing. Dangerous when paired with the left claw.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-085",
    "manualNumber": 85,
    "name": "Left Claw",
    "size": "L",
    "release": "Base",
    "family": "Claw Family",
    "boardLine": "Right Claw ↔ Left Claw",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Icicle Ridge, Big Bridge, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Right Claw"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Fire, Thunder, Wind, Light, Oblivion, Berserk",
    "notes": "A Mirage that loves slicing and dicing. Dangerous when paired with the right claw.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-086",
    "manualNumber": 86,
    "name": "Cockatrice",
    "size": "M",
    "release": "Base",
    "family": "Cockatrice Family",
    "boardLine": "Cockatrice → Valefor (Split: Cocadrille → Nirvalefor)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Valefor",
      "Cocadrille"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Water, Dark, Confuse, Sleep, Slow",
    "notes": "A bird with a poisonous beak that sometimes insta-KO's its prey.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-087",
    "manualNumber": 87,
    "name": "Valefor",
    "size": "L",
    "release": "Base",
    "family": "Cockatrice Family",
    "boardLine": "Cockatrice → Valefor",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Use earth attacks.",
    "mementoRequired": "Valefor Memento (Defeat Valefor in Coliseum)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Ice, Dark, Slow",
    "notes": "You can only imprism it in the Coliseum. (Throw Stone is your best bet).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-088",
    "manualNumber": 88,
    "name": "Cocadrille",
    "size": "M",
    "release": "Base",
    "family": "Cockatrice Family",
    "boardLine": "Cocadrille → Nirvalefor",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Valley Seven, The Phantom Sands, The Coliseum",
    "prismtunity": "Inflict poison.",
    "transfigInto": [
      "Nirvalefor",
      "Cockatrice"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Wind, Dark, Sleep, Blind, Slow",
    "notes": "A bird that uses its stout beak to vent its frustrations. It pecks when it's peckish, and it pecks when it's not.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-089",
    "manualNumber": 89,
    "name": "Nirvalefor",
    "size": "L",
    "release": "Base",
    "family": "Cockatrice Family",
    "boardLine": "Cocadrille → Nirvalefor",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Nirvalefor Memento (The Sad Spiral)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Wind, Dark",
    "notes": "Whooosh!...Goes a flaming streak across the sky. It's a bird! It's a dragon! Nope, it's a nirvalefor! Fast as these Mirages are, they still can't outrun the burning sensation that they're late.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-090",
    "manualNumber": 90,
    "name": "Dualizard",
    "size": "M",
    "release": "Base",
    "family": "Dualizard/Hydra Family",
    "boardLine": "Dualizard → Trihyde → Tiamat (Split: Bihydra → Ghidra)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest, Saronia Docks",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Trihyde",
      "Bihydra"
    ],
    "weaknesses": "Ice, Earth, Blind, Death",
    "notes": "M-size Dualizard/Hydra Family Mirage (Dualizard → Trihyde → Tiamat (Split: Bihydra → Ghidra)). Encountered in Pyreglow Forest, Saronia Docks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-091",
    "manualNumber": 91,
    "name": "Trihyde",
    "size": "L",
    "release": "Base",
    "family": "Dualizard/Hydra Family",
    "boardLine": "Dualizard → Trihyde → Tiamat",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad, The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "Tiamat",
      "Dualizard"
    ],
    "notes": "Buy now, and get an extra head free! Just kidding; three's all you get. Try braiding its heads while it sleeps. If it doesn't destroy you with attack magic, that means you did a good job.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-092",
    "manualNumber": 92,
    "name": "Tiamat",
    "size": "L",
    "release": "Base",
    "family": "Dualizard/Hydra Family",
    "boardLine": "Dualizard → Trihyde → Tiamat",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Inflict oblivion.",
    "mementoRequired": "Tiamat Memento (Crystal Tower / Coliseum)",
    "weaknesses": "Blind, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-093",
    "manualNumber": 93,
    "name": "Bihydra",
    "size": "M",
    "release": "Base",
    "family": "Dualizard/Hydra Family",
    "boardLine": "Bihydra → Ghidra",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Dragon Scars, Mako Reactor 0, The Coliseum",
    "prismtunity": "Once per battle: leave only this mirage standing.",
    "transfigInto": [
      "Ghidra",
      "Dualizard"
    ],
    "weaknesses": "Blind, Death",
    "notes": "M-size Dualizard/Hydra Family Mirage (Bihydra → Ghidra). Encountered in The Dragon Scars, Mako Reactor 0, The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-094",
    "manualNumber": 94,
    "name": "Ghidra",
    "size": "L",
    "release": "Base",
    "family": "Dualizard/Hydra Family",
    "boardLine": "Bihydra → Ghidra",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Bihydra"
    ],
    "notes": "A dragon-like Mirage with three heads, each of which spits a different type of flame. Its name is not, in fact, short for Greg the Huge Industrially Designed Roasting Apparatus, but you can call it Greg if you want.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-095",
    "manualNumber": 95,
    "name": "Nidhogg",
    "size": "L",
    "release": "Pre-Maxima DLC",
    "family": "Dualizard/Hydra Family",
    "boardLine": "Nidhogg (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict oblivion.",
    "weaknesses": "Ice, Water, Blind, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-096",
    "manualNumber": 96,
    "name": "Cactuar",
    "size": "S",
    "release": "Base",
    "family": "Cactuar Family",
    "boardLine": "Cactuar → Gigantuar (Split: Cactrot → Gigantrot)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands, The Coliseum",
    "prismtunity": "Inflict slow.",
    "transfigInto": [
      "Gigantuar",
      "Cactrot"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Ice, Slow, Death",
    "notes": "A Mirage with a truly astounding ability to evade attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-097",
    "manualNumber": 97,
    "name": "Gigantuar",
    "size": "L",
    "release": "Base",
    "family": "Cactuar Family",
    "boardLine": "Cactuar → Gigantuar",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Mako Reactor 0 (secret area), Memento",
    "prismtunity": "Land a critical hit.",
    "mementoRequired": "Gigantuar Memento (Mako Reactor 0 Secret Area)",
    "notes": "A huge cactuar with a dignified mustache. Looks great in a top hat and monocle. Visualize the cactus on your desk growing this big. Okay, now visualize it with a mustache. Now smile.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-098",
    "manualNumber": 98,
    "name": "Cactrot",
    "size": "S",
    "release": "Base",
    "family": "Cactuar Family",
    "boardLine": "Cactrot → Gigantrot",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Gigantrot",
      "Cactuar"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "notes": "A cactuar that's quick to make a run for it. Chances are it'll zip away before you imprism it. Oh, and never fear. It's not rotting, it's trotting (at high speed).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-099",
    "manualNumber": 99,
    "name": "Gigantrot",
    "size": "L",
    "release": "Base",
    "family": "Cactuar Family",
    "boardLine": "Cactrot → Gigantrot",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Mako Reactor 0 (secret area), Memento",
    "prismtunity": "Bestow haste on the mirage.",
    "mementoRequired": "Gigantrot Memento (Mako Reactor 0 Secret Area)",
    "notes": "A stylish cactrot with an even more stylish 'stache. Its needles are razor sharp. Everyone knows the plural of cactus is cacti, but what's the plural of gigantrot? Gigantrotti?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-100",
    "manualNumber": 100,
    "name": "Cactuar Johnny",
    "size": "M",
    "release": "Pre-Maxima DLC",
    "family": "Cactuar Family",
    "boardLine": "Cactuar Johnny (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Ice, Slow, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-101",
    "manualNumber": 101,
    "name": "Magic Pot",
    "size": "S",
    "release": "Base",
    "family": "Mimic Family",
    "boardLine": "Magic Pot → Mimic → Mimic Queen (Split: Magic Jar → Mimic Jackpot)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Big Bridge",
    "prismtunity": "Give the mirage an elixir.",
    "transfigInto": [
      "Mimic",
      "Magic Jar"
    ],
    "weaknesses": "Dark, Blind, Oblivion, Slow",
    "notes": "Rumor has it that something nice will happen if you give this potted pal an elixir. Keep your ears open!",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-102",
    "manualNumber": 102,
    "name": "Mimic",
    "size": "M",
    "release": "Base",
    "family": "Mimic Family",
    "boardLine": "Magic Pot → Mimic → Mimic Queen",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Transfigure Magic Pot",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Mimic Queen",
      "Magic Pot"
    ],
    "weaknesses": "Blind, Oblivion, Slow",
    "notes": "A Mirage disguised as a treasure chest to surprise unwary treasure hunters.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-103",
    "manualNumber": 103,
    "name": "Mimic Queen",
    "size": "L",
    "release": "Base",
    "family": "Mimic Family",
    "boardLine": "Magic Pot → Mimic → Mimic Queen",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Mimic Queen Memento (I Hate Lightning!)",
    "weaknesses": "Light, Blind, Oblivion, Slow",
    "notes": "This opulent mimic miss is covered with expensive-looking gems. If there's a mimic queen, where's the mimic king? Hey, that's what she wants to know!",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-104",
    "manualNumber": 104,
    "name": "Magic Jar",
    "size": "S",
    "release": "Base",
    "family": "Mimic Family",
    "boardLine": "Magic Jar → Mimic Jackpot",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Pyreglow Forest (secret area), Memento",
    "prismtunity": "Give the mirage an elixir.",
    "transfigInto": [
      "Mimic Jackpot"
    ],
    "mementoRequired": "Magic Jar Memento (Pyreglow Forest Secret Area)",
    "weaknesses": "Light, Dark, Blind, Oblivion, Slow",
    "notes": "This crazy crockery excels at support, but its attacks leave something to be desired. the magic casserole dish, the magic dutch oven...",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-105",
    "manualNumber": 105,
    "name": "Mimic Jackpot",
    "size": "M",
    "release": "Base",
    "family": "Mimic Family",
    "boardLine": "Magic Jar → Mimic Jackpot",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Transfigure Magic Jar",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magic Jar"
    ],
    "weaknesses": "Blind, Oblivion, Slow",
    "notes": "This mimic relative gleams and glitters in the light. Its pigtails are actually extendable drills.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-106",
    "manualNumber": 106,
    "name": "Kobold Mimic",
    "size": "M",
    "release": "Pre-Maxima DLC",
    "family": "Mimic Family",
    "boardLine": "Kobold Mimic (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "weaknesses": "Blind",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-107",
    "manualNumber": 107,
    "name": "Quacho",
    "size": "S",
    "release": "Base",
    "family": "Quacho Family",
    "boardLine": "Quacho → Quacho Queen (Split: Quachacho)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Sunken Temple, The Coliseum",
    "prismtunity": "Restore the mirage's HP.",
    "transfigInto": [
      "Quacho Queen",
      "Quachacho"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Thunder, Dark, Poison, Confuse, Death",
    "notes": "A penguin-like Mirage. Specializes in water magic and counterattacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-108",
    "manualNumber": 108,
    "name": "Quacho Queen",
    "size": "L",
    "release": "Base",
    "family": "Quacho Family",
    "boardLine": "Quacho → Quacho Queen",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Restore the mirage's HP.",
    "mementoRequired": "Quacho Queen Memento (Sunken Temple / Coliseum)",
    "weaknesses": "Thunder, Dark, Poison, Confuse, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-109",
    "manualNumber": 109,
    "name": "Quachacho",
    "size": "S",
    "release": "Base",
    "family": "Quacho Family",
    "boardLine": "Quacho ↔ Quachacho",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Icicle Ridge, The Sunken Temple",
    "prismtunity": "Restore the mirage's HP.",
    "transfigInto": [
      "Quacho"
    ],
    "supportAbilities": [
      "Chill",
      "Stroll"
    ],
    "weaknesses": "Fire, Dark, Poison, Confuse, Death",
    "notes": "An inhabitant of colder areas that can target an area and put enemies inside it to sleep.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-110",
    "manualNumber": 110,
    "name": "Baby Tonberry",
    "size": "S",
    "release": "Base",
    "family": "Tonberry Family",
    "boardLine": "Baby Tonberry → Tonberry → Tonberry King (Split: Baby Paleberry → Paleberry → Paleberry King)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Big Bridge, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Tonberry",
      "Baby Paleberry"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Thunder, Light, Confuse, Death",
    "notes": "Baby or not, this tonberry has it out for you. Watch out for that Petty Grudge. Listen kid, we don't know where you got that, but put it down. Knives aren't toys.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-111",
    "manualNumber": 111,
    "name": "Tonberry",
    "size": "M",
    "release": "Base",
    "family": "Tonberry Family",
    "boardLine": "Baby Tonberry → Tonberry → Tonberry King",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Sunken Temple, The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "Tonberry King",
      "Baby Tonberry"
    ],
    "notes": "A Mirage that wields a lantern in one hand and a knife in the other. Seriously dangerous if you let them shuffle too close, so consider this your official warning.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-112",
    "manualNumber": 112,
    "name": "Tonberry King",
    "size": "L",
    "release": "Base",
    "family": "Tonberry Family",
    "boardLine": "Baby Tonberry → Tonberry → Tonberry King",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "mementoRequired": "Tonberry King Memento (Sunken Temple / Coliseum)",
    "weaknesses": "Thunder, Light, Confuse, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-113",
    "manualNumber": 113,
    "name": "Baby Paleberry",
    "size": "S",
    "release": "Base",
    "family": "Tonberry Family",
    "boardLine": "Baby Paleberry → Paleberry → Paleberry King",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Icicle Ridge",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Paleberry",
      "Baby Tonberry"
    ],
    "supportAbilities": [
      "Chill",
      "Stroll"
    ],
    "weaknesses": "Fire, Dark, Confuse, Death",
    "notes": "A wielder of light and ice magic. These guys have the same Petty Grudge as their cousins.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-114",
    "manualNumber": 114,
    "name": "Paleberry",
    "size": "M",
    "release": "Base",
    "family": "Tonberry Family",
    "boardLine": "Baby Paleberry → Paleberry → Paleberry King",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower, The Coliseum",
    "prismtunity": "Use light attacks.",
    "transfigInto": [
      "Paleberry King",
      "Baby Paleberry"
    ],
    "supportAbilities": [
      "Chill"
    ],
    "notes": "A white blight that wields fearsome light magic and an even fearsomer knife. \"I'm Not Pale, I'm Pigmentally Challenged.\"",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-115",
    "manualNumber": 115,
    "name": "Paleberry King",
    "size": "L",
    "release": "Base",
    "family": "Tonberry Family",
    "boardLine": "Baby Paleberry → Paleberry → Paleberry King",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad (secret area), Memento",
    "prismtunity": "Land a critical hit.",
    "mementoRequired": "Paleberry King Memento (The Chainroad Secret Ascent)",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Dark, Confuse, Death",
    "notes": "A king among paleberries, he brings to battle formidable light magic and special abilities. That crown isn't silver; it's platinum. The berry-conomy must be doing well.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-116",
    "manualNumber": 116,
    "name": "Red Bonnetberry",
    "size": "S",
    "release": "Pre-Maxima DLC",
    "family": "Tonberry Family",
    "boardLine": "Red Bonnetberry (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Earth, Dark, Confuse, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-117",
    "manualNumber": 117,
    "name": "Werebat",
    "size": "S",
    "release": "Base",
    "family": "Vampire Family",
    "boardLine": "Werebat → Vampire → Vampire Prime (Split: Ice Bat → Demivampire)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Mako Reactor 0, The Train Graveyard, The Coliseum",
    "prismtunity": "Inflict blindness.",
    "transfigInto": [
      "Vampire",
      "Ice Bat"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Water, Light, Confuse, Sleep",
    "notes": "S-size Vampire Family Mirage (Werebat → Vampire → Vampire Prime (Split: Ice Bat → Demivampire)). Encountered in Mako Reactor 0, The Train Graveyard, The Coliseum. Field support: Flutter.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-118",
    "manualNumber": 118,
    "name": "Vampire",
    "size": "M",
    "release": "Base",
    "family": "Vampire Family",
    "boardLine": "Werebat → Vampire → Vampire Prime",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Train Graveyard, The Coliseum",
    "prismtunity": "Use dark attacks.",
    "transfigInto": [
      "Vampire Prime",
      "Werebat"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Water, Light, Sleep, Slow",
    "notes": "A Mirage with sharp fangs that don't just suck blood; they drip venom too. One great reason to never get bitten by a vampire is because you'll end up looking like this.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-119",
    "manualNumber": 119,
    "name": "Vampire Prime",
    "size": "L",
    "release": "Base",
    "family": "Vampire Family",
    "boardLine": "Werebat → Vampire → Vampire Prime",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Use light attacks.",
    "mementoRequired": "Vampire Prime Memento (Train Graveyard / Coliseum)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Water, Light",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-120",
    "manualNumber": 120,
    "name": "Ice Bat",
    "size": "S",
    "release": "Base",
    "family": "Vampire Family",
    "boardLine": "Ice Bat → Demivampire",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Icicle Ridge, The Train Graveyard",
    "prismtunity": "Inflict blindness.",
    "transfigInto": [
      "Demivampire",
      "Werebat"
    ],
    "supportAbilities": [
      "Chill",
      "Flutter"
    ],
    "weaknesses": "Fire, Light, Confuse, Sleep",
    "notes": "A Mirage that lives in cold climates. Wields ice magic in addition to its vampiric powers.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-121",
    "manualNumber": 121,
    "name": "Demivampire",
    "size": "M",
    "release": "Base",
    "family": "Vampire Family",
    "boardLine": "Ice Bat → Demivampire",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Train Graveyard, Castle Exnine, The Coliseum",
    "prismtunity": "Reflect magic back.",
    "transfigInto": [
      "Ice Bat"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Fire, Light, Sleep, Slow",
    "notes": "An icy vampire lord. Has the ability to absorb life from those foolish enough to attack it.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-122",
    "manualNumber": 122,
    "name": "Mini Flan",
    "size": "S",
    "release": "Base",
    "family": "Flan Family",
    "boardLine": "Mini Flan → Flan → Flan Princess",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Saronia Docks, The Windswept Mire, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Flan"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Fire, Confuse, Death",
    "notes": "S-size Flan Family Mirage (Mini Flan → Flan → Flan Princess). Encountered in Saronia Docks, The Windswept Mire, The Coliseum. Field support: Stroll.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-123",
    "manualNumber": 123,
    "name": "Flan",
    "size": "M",
    "release": "Base",
    "family": "Flan Family",
    "boardLine": "Mini Flan → Flan → Flan Princess",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Windswept Mire",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Flan Princess",
      "Mini Flan"
    ],
    "weaknesses": "Thunder, Confuse, Death",
    "notes": "Highly resistant to physical damage, so magic is your best bet.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-124",
    "manualNumber": 124,
    "name": "Flan Princess",
    "size": "M",
    "release": "Base",
    "family": "Flan Family",
    "boardLine": "Mini Flan → Flan → Flan Princess",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Windswept Mire (secret area), Memento",
    "prismtunity": "Face the mirage with only one party member.",
    "mementoRequired": "Flan Princess Memento (Windswept Mire Secret Area)",
    "weaknesses": "Water, Confuse, Sleep, Blind, Slow",
    "notes": "Her royal flanliness. She loves to dance, but her moves are more jiggle than wiggle. All the same, they can put you in hot water if you let yourself be captivated.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-125",
    "manualNumber": 125,
    "name": "Kaguya Flan",
    "size": "M",
    "release": "Pre-Maxima DLC",
    "family": "Flan Family",
    "boardLine": "Kaguya Flan (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use physical attacks.",
    "weaknesses": "Dark, Confuse, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-126",
    "manualNumber": 126,
    "name": "Sharqual",
    "size": "M",
    "release": "Base",
    "family": "Sharqual Family",
    "boardLine": "Sharqual → Mega Sharqual → Bismarck (Split: Nightsqual → Mega Nightsqual)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Saronia Docks, The Sunken Temple, The Coliseum",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Mega Sharqual",
      "Nightsqual"
    ],
    "weaknesses": "Thunder, Wind, Sleep, Berserk",
    "notes": "M-size Sharqual Family Mirage (Sharqual → Mega Sharqual → Bismarck (Split: Nightsqual → Mega Nightsqual)). Encountered in Saronia Docks, The Sunken Temple, The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-127",
    "manualNumber": 127,
    "name": "Mega Sharqual",
    "size": "L",
    "release": "Base",
    "family": "Sharqual Family",
    "boardLine": "Sharqual → Mega Sharqual → Bismarck",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Low Seas, The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "Bismarck",
      "Sharqual"
    ],
    "notes": "A souped-up sharqual that excels at critical attacks. Its massive fangs and frame are the stuff of nightmares. Watch out for its...megabites?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-128",
    "manualNumber": 128,
    "name": "Bismarck",
    "size": "XL",
    "release": "Base",
    "family": "Sharqual Family",
    "boardLine": "Sharqual → Mega Sharqual → Bismarck",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Use physical attacks.",
    "mementoRequired": "Bismarck Memento (Finger-Whistle Crisis)",
    "weaknesses": "Thunder, Wind, Poison, Confuse, Sleep",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-129",
    "manualNumber": 129,
    "name": "Nightsqual",
    "size": "M",
    "release": "Base",
    "family": "Sharqual Family",
    "boardLine": "Nightsqual → Mega Nightsqual",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Sunken Temple",
    "prismtunity": "Inflict sleep.",
    "transfigInto": [
      "Mega Nightsqual",
      "Sharqual"
    ],
    "weaknesses": "Thunder, Light, Sleep, Berserk",
    "notes": "M-size Sharqual Family Mirage (Nightsqual → Mega Nightsqual). Encountered in The Sunken Temple.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-130",
    "manualNumber": 130,
    "name": "Mega Nightsqual",
    "size": "L",
    "release": "Base",
    "family": "Sharqual Family",
    "boardLine": "Nightsqual → Mega Nightsqual",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Sunken Temple",
    "prismtunity": "Bestow bravery on the mirage.",
    "transfigInto": [
      "Nightsqual"
    ],
    "notes": "A nightsqual grown to mega proportions. One might wonder why he'd even bother with camouflage when he's that big, but hey—fashion doesn't have to make sense.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-131",
    "manualNumber": 131,
    "name": "Sea Snake",
    "size": "M",
    "release": "Base",
    "family": "Sea Snake Family",
    "boardLine": "Sea Snake → Leviathan (Split: Sea Serpent → Elasmos)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Low Seas, The Sunken Temple",
    "prismtunity": "Use water attacks.",
    "transfigInto": [
      "Leviathan",
      "Sea Serpent"
    ],
    "weaknesses": "Thunder, Confuse, Oblivion",
    "notes": "M-size Sea Snake Family Mirage (Sea Snake → Leviathan (Split: Sea Serpent → Elasmos)). Encountered in The Low Seas, The Sunken Temple.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-132",
    "manualNumber": 132,
    "name": "Leviathan",
    "size": "XL",
    "release": "Base",
    "family": "Sea Snake Family",
    "boardLine": "Sea Snake → Leviathan",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Leviathan Memento (Ancestral Acrimony)",
    "weaknesses": "Thunder, Light, Poison, Blind, Slow",
    "notes": "Even mountains bow before this Mirage's mighty Tidal Wave. Bahamut frequently steals her spotlight these days. Maybe she just needs to get out of the water more?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-133",
    "manualNumber": 133,
    "name": "Sea Serpent",
    "size": "M",
    "release": "Base",
    "family": "Sea Snake Family",
    "boardLine": "Sea Serpent → Elasmos",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Sunken Temple",
    "prismtunity": "Use water attacks.",
    "transfigInto": [
      "Elasmos",
      "Sea Snake"
    ],
    "weaknesses": "Thunder, Poison, Blind, Oblivion",
    "notes": "M-size Sea Snake Family Mirage (Sea Serpent → Elasmos). Encountered in The Sunken Temple.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-134",
    "manualNumber": 134,
    "name": "Elasmos",
    "size": "L",
    "release": "Base",
    "family": "Sea Snake Family",
    "boardLine": "Sea Serpent → Elasmos",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine (secret area), Memento",
    "prismtunity": "Deal a lot of damage at once.",
    "mementoRequired": "Elasmos Memento (Castle Exnine Secret Ordeal)",
    "weaknesses": "Ice, Confuse",
    "notes": "Syldra's Mirage kin. Watch out when they attack all their foes at once with Thunderstorm.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-135",
    "manualNumber": 135,
    "name": "Minimantoise",
    "size": "S",
    "release": "Base",
    "family": "Adamantoise Family",
    "boardLine": "Minimantoise → Adamantoise (Split: Flammantoise)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Low Seas, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Adamantoise",
      "Flammantoise"
    ],
    "weaknesses": "Ice, Thunder, Sleep, Blind, Oblivion",
    "notes": "A Mirage that uses its hard shell to protect companions from attack. But flip these sheldons over and they will shed soft turtle tears.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-136",
    "manualNumber": 136,
    "name": "Adamantoise",
    "size": "XL",
    "release": "Base",
    "family": "Adamantoise Family",
    "boardLine": "Minimantoise → Adamantoise",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Low Seas, The Coliseum, EX Dungeon A, Memento",
    "prismtunity": "Inflict defense ↓.",
    "mementoRequired": "Adamantoise Memento (Treasure Island, Ahoy!)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Ice, Thunder, Wind, Dark, Sleep, Blind, Oblivion",
    "notes": "Any minimantoise that lives long enough can grow this big. As you might expect, weak attacks will simply bounce off an adamantoise's incredibly hard shell.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-137",
    "manualNumber": 137,
    "name": "Flammantoise",
    "size": "S",
    "release": "Base",
    "family": "Adamantoise Family",
    "boardLine": "Minimantoise ↔ Flammantoise",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Valley Seven, The Coliseum",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Minimantoise"
    ],
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Thunder, Water, Sleep, Blind, Oblivion",
    "notes": "A minimantoise variant that uses fire attacks. Its Bask ability allows it to heal during combat.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-138",
    "manualNumber": 138,
    "name": "Spark Dragon",
    "size": "M",
    "release": "Base",
    "family": "Dragon Family",
    "boardLine": "Spark Dragon → Red Dragon (Split: Mist Dragon → Holy Dragon)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Dragon Scars, Valley Seven, The Coliseum",
    "prismtunity": "Inflict status ailments.",
    "transfigInto": [
      "Red Dragon",
      "Mist Dragon"
    ],
    "supportAbilities": [
      "Sizzle",
      "Zap"
    ],
    "weaknesses": "Wind, Earth, Confuse, Sleep",
    "notes": "A dragon with a storm cloud for legs. Naturally, it uses thunder abilities.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-139",
    "manualNumber": 139,
    "name": "Red Dragon",
    "size": "L",
    "release": "Base",
    "family": "Dragon Family",
    "boardLine": "Spark Dragon → Red Dragon",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Dragon Scars, Valley Seven, The Coliseum",
    "prismtunity": "Land a critical hit.",
    "transfigInto": [
      "Spark Dragon"
    ],
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Water, Confuse, Sleep",
    "notes": "A type of dragon found all throughout the Dragon Scars. It may look slim, but that's all muscle.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-140",
    "manualNumber": 140,
    "name": "Mist Dragon",
    "size": "M",
    "release": "Base",
    "family": "Dragon Family",
    "boardLine": "Mist Dragon → Holy Dragon",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Underground Prison (secret area), Memento",
    "prismtunity": "Restore a lot of the mirage's HP at once.",
    "transfigInto": [
      "Holy Dragon"
    ],
    "mementoRequired": "Mist Dragon Memento (Underground Prison Secret Area)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Wind, Confuse, Death",
    "notes": "A dragon with a body that's half mist. So cute! Just look at that face! Who couldn't love that face? Rydia's familiar here in Grymoire is a mist dragon, and a gentle soul at that.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-141",
    "manualNumber": 141,
    "name": "Holy Dragon",
    "size": "L",
    "release": "Base",
    "family": "Dragon Family",
    "boardLine": "Mist Dragon → Holy Dragon",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Icicle Ridge (secret area), Memento",
    "prismtunity": "Use light attacks.",
    "mementoRequired": "Holy Dragon Memento (Icicle Ridge Secret Area)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Dark, Confuse, Death",
    "notes": "An enormous, regal Mirage that is, of course, wholly dragon. It has been sighted deep in Icicle Ridge. This creature is able to cast a classic and powerful spell.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-142",
    "manualNumber": 142,
    "name": "Sky Dragon",
    "size": "L",
    "release": "Pre-Maxima DLC",
    "family": "Dragon Family",
    "boardLine": "Sky Dragon (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict status ailments.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Fire, Water, Earth, Dark, Poison, Blind, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-143",
    "manualNumber": 143,
    "name": "Bombino",
    "size": "S",
    "release": "Base",
    "family": "Bomb Family",
    "boardLine": "Bombino → Bomb → King Bomb",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Mako Reactor 0, Big Bridge, The Coliseum",
    "prismtunity": "Inflict confusion.",
    "transfigInto": [
      "Bomb"
    ],
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Water, Confuse, Berserk, Death",
    "notes": "S-size Bomb Family Mirage (Bombino → Bomb → King Bomb). Encountered in Mako Reactor 0, Big Bridge, The Coliseum. Field support: Sizzle.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-144",
    "manualNumber": 144,
    "name": "Bomb",
    "size": "M",
    "release": "Base",
    "family": "Bomb Family",
    "boardLine": "Bombino → Bomb → King Bomb",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Valley Seven, The Crystal Tower, The Coliseum",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "King Bomb",
      "Bombino"
    ],
    "supportAbilities": [
      "Sizzle"
    ],
    "notes": "M-size Bomb Family Mirage (Bombino → Bomb → King Bomb). Encountered in Valley Seven, The Crystal Tower, The Coliseum. Field support: Sizzle.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-145",
    "manualNumber": 145,
    "name": "King Bomb",
    "size": "L",
    "release": "Base",
    "family": "Bomb Family",
    "boardLine": "Bombino → Bomb → King Bomb",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "mementoRequired": "King Bomb Memento (Valley Seven / Coliseum)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Water, Confuse, Berserk, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-146",
    "manualNumber": 146,
    "name": "Phoenix",
    "size": "L",
    "release": "Base",
    "family": "Phoenix Family",
    "boardLine": "Phoenix (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Valley Seven (secret area)",
    "prismtunity": "Restore a lot of the mirage's HP at once.",
    "supportAbilities": [
      "Sizzle",
      "Flutter"
    ],
    "weaknesses": "Water, Dark, Poison, Sleep, Blind, Slow",
    "notes": "A legendary firebird with miraculous regenerative powers. As you may have noticed, these Mirages' down feathers and pinions are used to create precious items.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-147",
    "manualNumber": 147,
    "name": "Iris",
    "size": "L",
    "release": "Pre-Maxima DLC",
    "family": "Phoenix Family",
    "boardLine": "Iris (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Sizzle",
      "Flutter"
    ],
    "weaknesses": "Wind, Dark, Poison, Sleep, Slow",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-148",
    "manualNumber": 148,
    "name": "Water Toad",
    "size": "S",
    "release": "Base",
    "family": "Toad Family",
    "boardLine": "Water Toad → Lucky Toad / Wind Toad",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Windswept Mire, The Coliseum",
    "prismtunity": "Inflict berserk.",
    "transfigInto": [
      "Lucky Toad",
      "Wind Toad"
    ],
    "weaknesses": "Ice, Thunder, Sleep, Death",
    "notes": "\"Ribbit ribbit,\" this crooner sings from the swamp—then blam! You Got Status Ailment!",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-149",
    "manualNumber": 149,
    "name": "Lucky Toad",
    "size": "S",
    "release": "Base",
    "family": "Toad Family",
    "boardLine": "Water Toad → Lucky Toad",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Water Toad"
    ],
    "weaknesses": "Light, Sleep, Oblivion",
    "notes": "Anyone lucky enough to chance upon this toad will be blessed with good fortune. Unless, of course, you hate amphibians, in which case there's nothing fortunate about it at all.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-150",
    "manualNumber": 150,
    "name": "Wind Toad",
    "size": "S",
    "release": "Base",
    "family": "Toad Family",
    "boardLine": "Water Toad → Wind Toad",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Water Toad"
    ],
    "weaknesses": "Ice, Sleep, Death",
    "notes": "A toad that favors windy places. But you've already figured that much out, haven't you?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-151",
    "manualNumber": 151,
    "name": "Manticore",
    "size": "S",
    "release": "Base",
    "family": "Manticore Family",
    "boardLine": "Manticore → Sphinx (Split: Sandicore → Memecoleous)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad",
    "prismtunity": "Inflict poison.",
    "transfigInto": [
      "Sphinx",
      "Sandicore"
    ],
    "weaknesses": "Water, Oblivion",
    "notes": "It may look like a cat, but what feline has a poisonous scorpion tail? This one. Now, manticores are usually more lionlike, but this is Grymoire. And here, cats get around.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-152",
    "manualNumber": 152,
    "name": "Sphinx",
    "size": "L",
    "release": "Base",
    "family": "Manticore Family",
    "boardLine": "Manticore → Sphinx",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands (secret area), Memento",
    "prismtunity": "Deal a lot of damage at once.",
    "mementoRequired": "Sphinx Memento (Phantom Sands Secret Area)",
    "weaknesses": "Water, Dark, Sleep, Oblivion",
    "notes": "Also known as the guardian of the desert, this Mirage skillfully wields both earth and enhancement magic. Lately, the sphinxes have gotten bored of just riddles, so they've been doing a lot of sudoku.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-153",
    "manualNumber": 153,
    "name": "Sandicore",
    "size": "S",
    "release": "Base",
    "family": "Manticore Family",
    "boardLine": "Sandicore → Memecoleous",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands, The Coliseum",
    "prismtunity": "Once per battle: leave only this mirage standing.",
    "transfigInto": [
      "Memecoleous",
      "Manticore"
    ],
    "weaknesses": "Wind, Water, Sleep, Blind, Oblivion, Slow",
    "notes": "This is one gritty kitty—it almost looks like it's made of sand.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-154",
    "manualNumber": 154,
    "name": "Memecoleous",
    "size": "L",
    "release": "Base",
    "family": "Manticore Family",
    "boardLine": "Sandicore → Memecoleous",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands",
    "prismtunity": "Inflict poison.",
    "transfigInto": [
      "Sandicore"
    ],
    "weaknesses": "Wind, Water, Sleep, Oblivion",
    "notes": "L-size Manticore Family Mirage (Sandicore → Memecoleous). Encountered in The Phantom Sands.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-155",
    "manualNumber": 155,
    "name": "Sand Worm",
    "size": "L",
    "release": "Base",
    "family": "Sand Worm Family",
    "boardLine": "Sand Worm ↔ Sea Worm",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands, The Crystal Tower, The Coliseum",
    "prismtunity": "Land a counterattack.",
    "transfigInto": [
      "Sea Worm"
    ],
    "weaknesses": "Ice, Wind, Water, Oblivion, Death",
    "notes": "L-size Sand Worm Family Mirage (Sand Worm ↔ Sea Worm). Encountered in The Phantom Sands, The Crystal Tower, The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-156",
    "manualNumber": 156,
    "name": "Sea Worm",
    "size": "L",
    "release": "Base",
    "family": "Sand Worm Family",
    "boardLine": "Sand Worm ↔ Sea Worm",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Sunken Temple, The Crystal Tower",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Sand Worm"
    ],
    "weaknesses": "Thunder, Oblivion, Death",
    "notes": "A marine menace that lurks near Grymoire's shores. Some say that it looks as graceful as an angel when it swims...but we prefer to describe it as a nightmarish sock puppet with teeth. Also, cancel this thing's gym membership right now.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-157",
    "manualNumber": 157,
    "name": "Searcher",
    "size": "S",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Searcher → Magitek Armor → Death Machine (Split: Security Eye → Magitek Armor A → War Machine / Death Searcher)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Underground Prison, Mako Reactor 0, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Magitek Armor",
      "Security Eye",
      "Death Searcher"
    ],
    "weaknesses": "Thunder, Water",
    "notes": "S-size Magitek Family Mirage (Searcher → Magitek Armor → Death Machine (Split: Security Eye → Magitek Armor A → War Machine / Death Searcher)). Encountered in Underground Prison, Mako Reactor 0, The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-158",
    "manualNumber": 158,
    "name": "Magitek Armor",
    "size": "L",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Searcher → Magitek Armor → Death Machine",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Underground Prison, Mako Reactor 0, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Death Machine",
      "Searcher"
    ],
    "supportAbilities": [
      "Smash",
      "Joyride"
    ],
    "notes": "L-size Magitek Family Mirage (Searcher → Magitek Armor → Death Machine). Encountered in Underground Prison, Mako Reactor 0, The Coliseum. Field support: Smash, Joyride.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-159",
    "manualNumber": 159,
    "name": "Death Machine",
    "size": "L",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Searcher → Magitek Armor → Death Machine",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Mako Reactor 0, The Coliseum",
    "prismtunity": "Land a critical hit.",
    "transfigInto": [
      "Magitek Armor"
    ],
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Thunder, Water, Confuse, Oblivion",
    "notes": "L-size Magitek Family Mirage (Searcher → Magitek Armor → Death Machine). Encountered in Mako Reactor 0, The Coliseum. Field support: Zap.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-160",
    "manualNumber": 160,
    "name": "Security Eye",
    "size": "S",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Security Eye → Magitek Armor A → War Machine",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad",
    "prismtunity": "Once per battle: leave only this mirage standing.",
    "transfigInto": [
      "Magitek Armor A",
      "Searcher"
    ],
    "weaknesses": "Thunder, Water",
    "notes": "This floating ball of justice circles the skies, keeping an eye out for any suspicious activity below.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-161",
    "manualNumber": 161,
    "name": "Magitek Armor A",
    "size": "L",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Security Eye → Magitek Armor A → War Machine",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "War Machine",
      "Security Eye"
    ],
    "supportAbilities": [
      "Smash",
      "Joyride"
    ],
    "notes": "An amalgam of magic and technology, this magical machine has been modded for extra physical power...",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-162",
    "manualNumber": 162,
    "name": "War Machine",
    "size": "L",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Security Eye → Magitek Armor A → War Machine",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Land a critical hit.",
    "mementoRequired": "War Machine Memento (Five Cogna Lords: Tometown, Part II)",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Thunder, Water",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-163",
    "manualNumber": 163,
    "name": "Death Searcher",
    "size": "S",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Searcher ↔ Death Searcher",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Reflect magic back.",
    "transfigInto": [
      "Searcher"
    ],
    "weaknesses": "Thunder, Water, Poison, Sleep",
    "notes": "Sure, it seems pretty harmless as it floats through the air. But the second it spots anything suspicious, it's \"Death! Death! Death!\" And while it may look drowsy, that droopy eyelid isn't due to a lack of sleep.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-164",
    "manualNumber": 164,
    "name": "Magitek Armor P",
    "size": "L",
    "release": "Pre-Maxima DLC",
    "family": "Magitek Family",
    "boardLine": "Magitek Armor P (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Smash",
      "Joyride"
    ],
    "weaknesses": "Ice, Thunder, Water",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-165",
    "manualNumber": 165,
    "name": "Crimson Armor",
    "size": "L",
    "release": "Pre-Maxima DLC",
    "family": "Magitek Family",
    "boardLine": "Crimson Armor (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Smash",
      "Joyride"
    ],
    "weaknesses": "Water, Earth",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-166",
    "manualNumber": 166,
    "name": "Imp",
    "size": "S",
    "release": "Base",
    "family": "Imp Family",
    "boardLine": "Imp → Diabolos (Split: Garchimacera)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Big Bridge, The Train Graveyard, The Coliseum",
    "prismtunity": "Inflict confusion.",
    "transfigInto": [
      "Diabolos",
      "Garchimacera"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Water, Light, Poison, Blind, Slow",
    "notes": "That face just screams, \"I'm up to no good.\" Some of you might have lingering traumatic memories of a little ability called Confuse XVI.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-167",
    "manualNumber": 167,
    "name": "Diabolos",
    "size": "XL",
    "release": "Base",
    "family": "Imp Family",
    "boardLine": "Imp → Diabolos",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Diabolos Memento (When the Past Still Haunts)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Light, Poison",
    "notes": "Through the power of fantasy, this Mirage can take your mind on truly frightful flights.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-168",
    "manualNumber": 168,
    "name": "Garchimacera",
    "size": "S",
    "release": "Base",
    "family": "Imp Family",
    "boardLine": "Imp ↔ Garchimacera",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Mako Reactor 0",
    "prismtunity": "Inflict confusion.",
    "transfigInto": [
      "Imp"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Light, Poison, Blind, Death",
    "notes": "This Mirage is just a little monster. The absolute worst guy on the block....No, really.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-169",
    "manualNumber": 169,
    "name": "Brothertaur",
    "size": "M",
    "release": "Base",
    "family": "Minotaur Family",
    "boardLine": "Brothertaur → Minotaur (Split: Sistertaur → Asterius)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Big Bridge",
    "prismtunity": "Use earth attacks.",
    "transfigInto": [
      "Minotaur",
      "Sistertaur"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Wind, Dark, Confuse, Blind, Death",
    "notes": "A bovine bully who specializes in topple attacks. That club he's swinging is a force to be reckoned with. Wandered out a labyrinth one day and never looked back.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-170",
    "manualNumber": 170,
    "name": "Minotaur",
    "size": "L",
    "release": "Base",
    "family": "Minotaur Family",
    "boardLine": "Brothertaur → Minotaur",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad, Castle Exnine",
    "prismtunity": "Inflict confusion.",
    "transfigInto": [
      "Brothertaur"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "notes": "A Mirage that uses a giga-sized hammer to clobber its foes.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-171",
    "manualNumber": 171,
    "name": "Sistertaur",
    "size": "M",
    "release": "Base",
    "family": "Minotaur Family",
    "boardLine": "Sistertaur → Asterius",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Asterius",
      "Brothertaur"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Wind, Water, Light, Confuse, Blind, Death",
    "notes": "This \"little\" lady likes to arm-wrestle her brothers, and you'd better believe she holds her own.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-172",
    "manualNumber": 172,
    "name": "Asterius",
    "size": "L",
    "release": "Base",
    "family": "Minotaur Family",
    "boardLine": "Sistertaur → Asterius",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Inflict berserk.",
    "mementoRequired": "Asterius Memento (Crystal Tower / Coliseum)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Wind, Water, Dark, Confuse, Blind, Death",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-173",
    "manualNumber": 173,
    "name": "Gilgamesh",
    "size": "M",
    "release": "Base",
    "family": "Gilgamesh Family",
    "boardLine": "Gilgamesh (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict berserk.",
    "weaknesses": "Confuse, Sleep",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-174",
    "manualNumber": 174,
    "name": "Unicorn",
    "size": "M",
    "release": "Base",
    "family": "Unicorn Family",
    "boardLine": "Unicorn → Odin (Split: Nightmare)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Inflict status ailments.",
    "transfigInto": [
      "Odin",
      "Nightmare"
    ],
    "supportAbilities": [
      "Joyride"
    ],
    "weaknesses": "Thunder, Dark, Poison, Blind, Slow",
    "notes": "A most legendary beast with a single corn—er, horn adorning its forehead. Also known as the \"spear horse.\" Insane, but—if you can get close enough, the horn doubles as a coat rack in an emergency.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-175",
    "manualNumber": 175,
    "name": "Odin",
    "size": "XL",
    "release": "Base",
    "family": "Unicorn Family",
    "boardLine": "Unicorn → Odin",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Odin Memento (A Clash of Swords)",
    "weaknesses": "Thunder, Poison, Blind, Berserk, Slow",
    "notes": "A Mirage who hates thunderstorms. His \"Zantetsuken\" literally means \"sword that sunders iron\"...but it pretty much sunders everything.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-176",
    "manualNumber": 176,
    "name": "Nightmare",
    "size": "M",
    "release": "Base",
    "family": "Unicorn Family",
    "boardLine": "Unicorn → Nightmare",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Train Graveyard, Memento",
    "prismtunity": "Use dark attacks.",
    "mementoRequired": "Nightmare Memento (Train Graveyard Secret Area 5th Murkrift)",
    "supportAbilities": [
      "Joyride"
    ],
    "weaknesses": "Light, Poison, Confuse, Blind, Oblivion",
    "notes": "A demonic horse that puts you to sleep, then gallops through the dark corners of your dreams, hooves aflame and eyes wild. If you manage to tame one and saddle up, does that make you a knight-mare?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-177",
    "manualNumber": 177,
    "name": "Mindflayer",
    "size": "M",
    "release": "Base",
    "family": "Kraken Family",
    "boardLine": "Mindflayer → Kraken / Ultros (Split: Squidraken → Cenchos)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Reflect magic back.",
    "transfigInto": [
      "Kraken",
      "Ultros",
      "Squidraken"
    ],
    "weaknesses": "Fire, Thunder, Blind, Death",
    "notes": "A wizard with a squid head. No, wait...is it a squid with a wizard's body? Anyway.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-178",
    "manualNumber": 178,
    "name": "Kraken",
    "size": "L",
    "release": "Base",
    "family": "Kraken Family",
    "boardLine": "Mindflayer → Kraken",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Inflict poison.",
    "mementoRequired": "Kraken Memento (Crystal Tower / Coliseum)",
    "weaknesses": "Thunder, Light, Slow",
    "notes": "You can only imprism it in the Coliseum. Imprism: Inflict Poison.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-179",
    "manualNumber": 179,
    "name": "Ultros",
    "size": "L",
    "release": "Base",
    "family": "Kraken Family",
    "boardLine": "Mindflayer → Ultros",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Ultros Memento (Freak of Nature)",
    "weaknesses": "Fire, Poison, Confuse",
    "notes": "Seriously strong, seriously annoying. For better or worse, and for all the wrong reasons, he's a legend.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-180",
    "manualNumber": 180,
    "name": "Squidraken",
    "size": "M",
    "release": "Base",
    "family": "Kraken Family",
    "boardLine": "Squidraken → Cenchos",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Reflect magic back.",
    "transfigInto": [
      "Cenchos",
      "Mindflayer"
    ],
    "weaknesses": "Fire, Blind, Death",
    "notes": "Part squid, part mage, and all style. Evil though it may look, it actually knows a bit of light magic.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-181",
    "manualNumber": 181,
    "name": "Cenchos",
    "size": "L",
    "release": "Base",
    "family": "Kraken Family",
    "boardLine": "Squidraken → Cenchos",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Reflect magic back.",
    "mementoRequired": "Cenchos Memento (The Sunken Temple's Secret)",
    "weaknesses": "Fire, Slow",
    "notes": "You can only imprism it in the Coliseum. Imprism: Reflect Magic back.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-182",
    "manualNumber": 182,
    "name": "Titan",
    "size": "L",
    "release": "Base",
    "family": "Titan Family",
    "boardLine": "Titan → Maduin / Iron Muscles",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Land a critical hit.",
    "transfigInto": [
      "Maduin",
      "Iron Muscles"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Wind, Dark, Blind, Oblivion",
    "notes": "A Mirage made of rock. Its mighty fists can shatter mountains...which seems kind of self-loathing, but whatever. Sheds a single tear each time it sees a sign saying, \"No shirt, no shoes, no service.\"",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-183",
    "manualNumber": 183,
    "name": "Maduin",
    "size": "L",
    "release": "Base",
    "family": "Titan Family",
    "boardLine": "Titan → Maduin",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "mementoRequired": "Maduin Memento (Win Sandstalker in Five Cogna Lords: Figaro with 0 casualties)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Earth, Dark, Blind, Oblivion",
    "notes": "Requires winning Sandstalker in The Five Cogna Lords: Figaro with 0 player unit deaths (<20 total turns in Base / <20 player turns in Maxima).",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mir-184",
    "manualNumber": 184,
    "name": "Iron Muscles",
    "size": "L",
    "release": "Base",
    "family": "Titan Family",
    "boardLine": "Titan → Iron Muscles",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Inflict defense ↓.",
    "mementoRequired": "Iron Muscles Memento (For Friends or Vengeance)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Blind, Oblivion",
    "notes": "A Mirage with a body of solid iron. These guys spend most of their free time at the gym...lifting each other. Taking a punch from one of these is like... Well, you're not going to escape with just a bruise, that's for sure.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-185",
    "manualNumber": 185,
    "name": "Magna Roader (Purple)",
    "size": "L",
    "release": "Base",
    "family": "Roader Family",
    "boardLine": "Magna Roader (Purple ↔ Yellow ↔ Red)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad, Castle Exnine",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magna Roader (Yellow)",
      "Magna Roader (Red)"
    ],
    "weaknesses": "Ice, Confuse, Berserk",
    "notes": "A three-wheeled Cogna with a bad case of road rage. A perfectionist when it comes to parallel parking. Somehow, it got its driver's license on the first try.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-186",
    "manualNumber": 186,
    "name": "Magna Roader (Yellow)",
    "size": "L",
    "release": "Base",
    "family": "Roader Family",
    "boardLine": "Magna Roader (Purple ↔ Yellow ↔ Red)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magna Roader (Purple)",
      "Magna Roader (Red)"
    ],
    "weaknesses": "Fire, Confuse, Berserk",
    "notes": "A three-wheeled Cogna with a bad case of road rage. All the magna roaders' paint jobs are based on the original models. Give FINAL FANTASY VI a spin if you're curious!",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-187",
    "manualNumber": 187,
    "name": "Magna Roader (Red)",
    "size": "L",
    "release": "Base",
    "family": "Roader Family",
    "boardLine": "Magna Roader (Purple ↔ Yellow ↔ Red)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magna Roader (Purple)",
      "Magna Roader (Yellow)"
    ],
    "weaknesses": "Ice, Water, Confuse, Berserk",
    "notes": "A three-wheeled Cogna with a bad case of road rage. Although there are three of these that share the same exact name, don't worry.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-188",
    "manualNumber": 188,
    "name": "Entom Guard",
    "size": "M",
    "release": "Base",
    "family": "Entom Family",
    "boardLine": "Entom Guard → Omega (Split: Entom Soldier → Omega Bane / Elite Entom)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Omega",
      "Entom Soldier",
      "Elite Entom"
    ],
    "weaknesses": "Thunder, Water, Berserk",
    "notes": "Cogna. Has six legs and is tough as nails. Its defenses definitely live up to the name. Don't confuse those claws for watermelons, or else even the world's best dentist won't be able to save you.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-189",
    "manualNumber": 189,
    "name": "Omega",
    "size": "L",
    "release": "Base",
    "family": "Entom Family",
    "boardLine": "Entom Guard → Omega",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Deal a lot of damage at once.",
    "mementoRequired": "Omega Memento (Five Cogna Lords: Cornelia, Part II)",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Thunder, Water",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-190",
    "manualNumber": 190,
    "name": "Entom Soldier",
    "size": "L",
    "release": "Base",
    "family": "Entom Family",
    "boardLine": "Entom Soldier → Omega Bane",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Omega Bane"
    ],
    "mementoRequired": "Entom Soldier Memento (Five Cogna Lords: Figaro)",
    "weaknesses": "Thunder, Water",
    "notes": "Hunts down and exterminates all who oppose the Cogna's will.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-191",
    "manualNumber": 191,
    "name": "Omega Bane",
    "size": "L",
    "release": "Base",
    "family": "Entom Family",
    "boardLine": "Entom Soldier → Omega Bane",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Deal a lot of damage at once.",
    "mementoRequired": "Omega Bane Memento (The Eye of the Desert)",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Thunder, Water",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-192",
    "manualNumber": 192,
    "name": "Elite Entom",
    "size": "L",
    "release": "Base",
    "family": "Entom Family",
    "boardLine": "Entom Guard → Elite Entom",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Use fire attacks.",
    "mementoRequired": "Elite Entom Memento (Steel That Forges Destinies)",
    "weaknesses": "Thunder, Water",
    "notes": "You can only imprism it in the Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-193",
    "manualNumber": 193,
    "name": "Ultima Weapon",
    "size": "XL",
    "release": "Base",
    "family": "Ultima Weapon Family",
    "boardLine": "Ultima Weapon (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "weaknesses": "Sleep, Blind, Slow",
    "notes": "You can only imprism it in the Coliseum. Imprism: Deal a lot of damage at once.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-194",
    "manualNumber": 194,
    "name": "Supraltima Weapon",
    "size": "XL",
    "release": "Base",
    "family": "Ultima Weapon Family",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable.",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-195",
    "manualNumber": 195,
    "name": "Einhänder",
    "size": "L",
    "release": "Base",
    "family": "Einhänder Family",
    "boardLine": "Einhänder (Standalone Board)",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict evasion ↓.",
    "mementoRequired": "Einhänder Memento (Five Cogna Lords: Port Besaid)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Thunder, Water",
    "notes": "You can only imprism it in the Coliseum. Imprism: Inflict Evasion ↓ (Use Were Bat or Ice Bat).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-196",
    "manualNumber": 196,
    "name": "Astraea",
    "size": "L",
    "release": "Pre-Maxima DLC",
    "family": "Einhänder Family",
    "boardLine": "Astraea (Standalone Board)",
    "masteryLevel": 56,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Thunder, Water",
    "notes": "You can only imprism it in the Coliseum. Imprism: Reduce HP.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-197",
    "manualNumber": 197,
    "name": "XG",
    "size": "XL",
    "release": "Base",
    "family": "Unique Mirages",
    "boardLine": "XG (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "EX Dungeon Z",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "weaknesses": "Berserk",
    "notes": "Defeat XL boss XG at the end of EX Dungeon Z to earn its Memento and unlock its standalone Mirage Board — transforms between flight mode and humanoid mode!",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-198",
    "manualNumber": 198,
    "name": "Omega God",
    "size": "XL",
    "release": "Pre-Maxima DLC",
    "family": "Unique Mirages",
    "boardLine": "Omega God (Standalone Board)",
    "masteryLevel": 45,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "\"A Bridge's Woes\" Intervention quest",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Thunder, Water, Light",
    "notes": "A titanic, humanoid Cogna. Originally manifested in a world outside of Grymoire. True to its name, it's likely to be the last thing you ever see. Its abdomen looks like it wants to eat you.",
    "tags": [
      "dlc",
      "postgame"
    ]
  },
  {
    "id": "mir-199",
    "manualNumber": 199,
    "name": "Ifrit★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Ifrit★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use fire attacks.",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Water, Berserk",
    "notes": "You can only imprism it in the Coliseum. Imprism: Use Fire Attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-200",
    "manualNumber": 200,
    "name": "Shiva★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Shiva★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use ice attacks.",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Dark, Slow",
    "notes": "You can only imprism it in the Coliseum. Imprism: Use Ice Attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-201",
    "manualNumber": 201,
    "name": "Ramuh★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Ramuh★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use thunder attacks.",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Earth, Dark, Oblivion",
    "notes": "You can only imprism it in the Coliseum. Imprism: Use Thunder Attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-202",
    "manualNumber": 202,
    "name": "Leviathan★",
    "size": "XL",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Leviathan★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Storyline",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "weaknesses": "Thunder, Light, Dark",
    "notes": "One of the Pleiad's seven. Even mountains bow before her mighty Tidal Wave. Bahamut frequently steals her spotlight these days. Maybe she just needs to get out of the water more?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-203",
    "manualNumber": 203,
    "name": "Bahamut★",
    "size": "XL",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Bahamut★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Storyline",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "weaknesses": "Light, Berserk, Slow",
    "notes": "One of the Pleiad's seven. Self-proclaimed king of pretty much whatever he feels like. Has a bit of an anger management problem, so be sure to take a few steps back when his temper megaflares.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-204",
    "manualNumber": 204,
    "name": "Odin★",
    "size": "XL",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Odin★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Storyline",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "weaknesses": "Thunder, Poison, Blind, Berserk, Slow",
    "notes": "One of the Pleiad's seven. Hates thunderstorms. His \"Zantetsuken\" literally means \"sword that sunders iron\"...but it pretty much sunders everything.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-205",
    "manualNumber": 205,
    "name": "Diabolos★",
    "size": "XL",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Diabolos★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Storyline",
    "prismtunity": "Obtained via storyline, Memento, or transfiguration.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Light, Poison",
    "notes": "One of the Pleiad's seven. Through the power of fantasy, he can take your mind on truly frightful flights.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-206",
    "manualNumber": 206,
    "name": "Master Moogle",
    "size": "S",
    "release": "Base",
    "family": "Unique Mirages",
    "boardLine": "Master Moogle (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use magical enhancements on the mirage.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Water",
    "notes": "You can only imprism it in the Coliseum. Imprism: Use Magical Enhancements.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-207",
    "manualNumber": 207,
    "name": "Master Cactuar",
    "size": "S",
    "release": "Base",
    "family": "Unique Mirages",
    "boardLine": "Master Cactuar (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict evasion ↓.",
    "weaknesses": "Fire, Slow, Death",
    "notes": "You can only imprism it in the Coliseum. Imprism: Inflict Evasion ↓ (Use Ice Bat or Werebat).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-208",
    "manualNumber": 208,
    "name": "Master Tonberry",
    "size": "M",
    "release": "Base",
    "family": "Unique Mirages",
    "boardLine": "Master Tonberry (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "weaknesses": "Earth, Confuse, Death",
    "notes": "You can only imprism it in the Coliseum. Imprism: Deal a lot of damage at once.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "mir-209",
    "manualNumber": 209,
    "name": "Mecha Chocobo★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Mecha Chocobo★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Inflict berserk.",
    "supportAbilities": [
      "Zap",
      "Joyride"
    ],
    "weaknesses": "Fire, Thunder, Berserk, Death",
    "notes": "You can only imprism it in the Coliseum. Imprism: Inflict Berserk.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-210",
    "manualNumber": 210,
    "name": "Boko",
    "size": "M",
    "release": "Pre-Maxima DLC",
    "family": "Unique Mirages",
    "boardLine": "Boko (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Give the mirage gysahl greens.",
    "supportAbilities": [
      "Joyride"
    ],
    "weaknesses": "Ice, Dark, Berserk, Death",
    "notes": "You can only imprism her in the Coliseum. Imprism: Give Gysahl Greens.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-211",
    "manualNumber": 211,
    "name": "Ifreeta★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Ifreeta★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use fire attacks.",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Water, Dark, Berserk",
    "notes": "You can only imprism her in the Coliseum. Imprism: Use Fire Attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-212",
    "manualNumber": 212,
    "name": "Shivalry★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Shivalry★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use ice attacks.",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Thunder, Earth, Dark, Slow",
    "notes": "You can only imprism him in the Coliseum. Imprism: Use Ice Attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-213",
    "manualNumber": 213,
    "name": "Ramewl★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Ramewl★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use thunder attacks.",
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Fire, Earth, Light, Dark, Oblivion",
    "notes": "You can only imprism her in the Coliseum. Imprism: Use thunder attacks.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-214",
    "manualNumber": 214,
    "name": "Quacho Queen★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Quacho Queen★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Sunken Temple",
    "prismtunity": "Restore the mirage's HP.",
    "weaknesses": "Thunder, Earth, Dark, Poison, Confuse, Death",
    "notes": "A ruler who aspires to greatness, but falls apart in the presence of human males. There is no quacho king. She's a bit arrogant, and rarely addresses people in the second person, but try not to hold it against her.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mir-215",
    "manualNumber": 215,
    "name": "Miney",
    "size": "S",
    "release": "Base",
    "family": "Unique Mirages",
    "boardLine": "Miney (Standalone Board)",
    "masteryLevel": 65,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Sunken Temple, The Coliseum",
    "prismtunity": "Restore the mirage's HP.",
    "supportAbilities": [
      "Stroll"
    ],
    "notes": "A penguin-like Mirage. Specializes in water magic and counterattacks. Miney is determined to become queen...but will she be the quachosen one?",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-216",
    "manualNumber": 216,
    "name": "Mo",
    "size": "S",
    "release": "Pre-Maxima DLC",
    "family": "Unique Mirages",
    "boardLine": "Mo (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Sunken Temple, The Coliseum",
    "prismtunity": "Restore the mirage's HP.",
    "supportAbilities": [
      "Stroll"
    ],
    "notes": "A penguin-like Mirage. Specializes in water magic and counterattacks. If you're wondering if there's an Eenie and a Meenie, too, well...that's a very good question.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "mir-217",
    "manualNumber": 217,
    "name": "Princess Goblin★",
    "size": "M",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Princess Goblin★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Cornelia Region",
    "prismtunity": "Inflict blindness.",
    "weaknesses": "Ice, Wind, Water, Light, Poison, Confuse, Berserk",
    "notes": "Clear Intervention Quest #2 “Where Art Thou, Smoochy-Poo?” in the Girl’s Tearoom to spawn this one-time ★ field boss on the Cornelia Region overworld map (she cannot be imprismed inside the Intervention battle itself; if defeated on the overworld, rematch her in the Coliseum). Imprism: Inflict Blindness.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mir-218",
    "manualNumber": 218,
    "name": "Ultros★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Ultros★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Face the mirage with only one party member.",
    "weaknesses": "Fire, Thunder, Light, Poison",
    "notes": "You can only imprism it in the Coliseum. Imprism: Face the Mirage with only one party member. Means you must engage the fight with either Reynn or Lann alone. Then the imprism is guaranteed.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-219",
    "manualNumber": 219,
    "name": "Undead Princess★",
    "size": "L",
    "release": "Base",
    "family": "Sui Generis (★)",
    "boardLine": "Undead Princess★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Ice Region",
    "prismtunity": "Use light attacks.",
    "weaknesses": "Fire, Wind, Light, Confuse, Sleep, Oblivion, Slow",
    "notes": "Clear Intervention Quest #4 “Never Cross the Boss” in the Girl’s Tearoom to spawn this one-time ★ field boss on the Ice Region overworld map outside Icicle Ridge (if defeated on the overworld, rematch her in the Coliseum). Imprism: Use Light attacks.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mir-220",
    "manualNumber": 220,
    "name": "Giant Goblin",
    "size": "L",
    "release": "Base",
    "family": "Goblin Family",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-221",
    "manualNumber": 221,
    "name": "Syldra",
    "size": "L",
    "release": "Base",
    "family": "Storyline / Boss",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-222",
    "manualNumber": 222,
    "name": "Grandfenrir",
    "size": "L",
    "release": "Base",
    "family": "Nakk Family",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "weaknesses": "Fire",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-223",
    "manualNumber": 223,
    "name": "Mega Red Dragon",
    "size": "L",
    "release": "Base",
    "family": "Dragon Family",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "weaknesses": "Ice, Water",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-224",
    "manualNumber": 224,
    "name": "Golden Flan",
    "size": "L",
    "release": "Base",
    "family": "Flan Family",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "weaknesses": "All Elements",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-225",
    "manualNumber": 225,
    "name": "Black Mage",
    "size": "M",
    "release": "Base",
    "family": "Storyline / Boss",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-226",
    "manualNumber": 226,
    "name": "Magitek Armor B",
    "size": "L",
    "release": "Base",
    "family": "Magitek Family",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-227",
    "manualNumber": 227,
    "name": "Bahamutian Soldier",
    "size": "L",
    "release": "Base",
    "family": "Storyline / Boss",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-228",
    "manualNumber": 228,
    "name": "Bahamutian Commander",
    "size": "L",
    "release": "Base",
    "family": "Storyline / Boss",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-229",
    "manualNumber": 229,
    "name": "Federation Guard",
    "size": "L",
    "release": "Base",
    "family": "Storyline / Boss",
    "boardLine": "Storyline / Boss Entry (No Mirage Board)",
    "imprismable": false,
    "location": "Storyline",
    "prismtunity": "Unimprismable",
    "notes": "Auto-recorded in the Mirage Manual upon story encounter (unimprismable; no Mirage Board).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "mir-230",
    "manualNumber": 230,
    "name": "Mecha Choco",
    "size": "M",
    "release": "Maxima",
    "family": "Unique Mirages",
    "boardLine": "Mecha Choco (Standalone Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Airship Murkrift, The Coliseum",
    "prismtunity": "Use fire attacks.",
    "supportAbilities": [
      "Zap",
      "Joyride"
    ],
    "weaknesses": "Thunder, Water, Berserk, Death",
    "notes": "Encountered first inside a Chapter 21 Airship World Map Murkrift, where she can be imprismed using Fire attacks; encountering or defeating her there unlocks Coliseum bout #99 “Cyber Bird” for rematches.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "mir-231",
    "manualNumber": 231,
    "name": "Ponini",
    "size": "S",
    "release": "Maxima",
    "family": "Unicorn Family",
    "boardLine": "Ponini (Standalone Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Ice Region, The Coliseum",
    "prismtunity": "Land a critical hit.",
    "supportAbilities": [
      "Joyride"
    ],
    "weaknesses": "Thunder, Dark, Poison, Blind, Slow",
    "notes": "A Mirage with the compassion to help friends and the courage to overcome enemies. And a fast runner to boot.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "mir-232",
    "manualNumber": 232,
    "name": "Dramut",
    "size": "S",
    "release": "Maxima",
    "family": "Unique Mirages",
    "boardLine": "Dramut (Standalone Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Rainbow Shore, The Coliseum",
    "prismtunity": "Use fire, ice, and thunder attacks.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Wind, Water, Earth, Light, Berserk, Slow",
    "notes": "If you don't imprism in the Murkrift, you can imprism in the Coliseum.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "mir-233",
    "manualNumber": 233,
    "name": "Sylphine",
    "size": "M",
    "release": "Maxima",
    "family": "Sylph/Serafie Family",
    "boardLine": "Sylph → Sylphine",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "Hidden Dungeon (Dragon Scars)",
    "prismtunity": "Use earth attacks",
    "transfigInto": [
      "Sylph"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Earth",
    "notes": "M-size Sylph/Serafie Family Mirage (Sylph → Sylphine). Encountered in Hidden Dungeon (Dragon Scars). Field support: Flutter.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-234",
    "manualNumber": 234,
    "name": "Devil Wolf",
    "size": "M",
    "release": "Maxima",
    "family": "Unique Mirages",
    "boardLine": "Devil Wolf (Standalone Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Big Bridge, The Coliseum",
    "prismtunity": "Inflict berserk",
    "weaknesses": "Ice, Water, Light, Poison, Confuse, Oblivion",
    "notes": "If you don't imprism in the Murkrift, you can imprism in the Coliseum.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "mir-235",
    "manualNumber": 235,
    "name": "Lesser Coeurl",
    "size": "S",
    "release": "Maxima",
    "family": "Coeurl Family",
    "boardLine": "Lesser Coeurl → Moomba → Coeurl",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "Hidden Dungeon",
    "prismtunity": "Inflict confusion.",
    "transfigInto": [
      "Moomba",
      "Coeurl"
    ],
    "supportAbilities": [
      "Zap"
    ],
    "weaknesses": "Fire, Earth, Confuse, Blind, Slow",
    "notes": "A natural hunter with an instant death ability. Much more aggressive than its graceful appearance.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-236",
    "manualNumber": 236,
    "name": "Moomba",
    "size": "M",
    "release": "Maxima",
    "family": "Coeurl Family",
    "boardLine": "Lesser Coeurl → Moomba → Coeurl",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "Phantom Sands, The Coliseum",
    "prismtunity": "Restore the mirage's HP.",
    "transfigInto": [
      "Lesser Coeurl",
      "Coeurl"
    ],
    "supportAbilities": [
      "Joyride"
    ],
    "notes": "M-size Coeurl Family Mirage (Lesser Coeurl → Moomba → Coeurl). Encountered in Phantom Sands, The Coliseum. Field support: Joyride.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "mir-237",
    "manualNumber": 237,
    "name": "Coeurl",
    "size": "L",
    "release": "Maxima",
    "family": "Coeurl Family",
    "boardLine": "Lesser Coeurl → Moomba → Coeurl",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "Hidden Dungeon",
    "prismtunity": "Inflict doom.",
    "transfigInto": [
      "Lesser Coeurl",
      "Moomba"
    ],
    "supportAbilities": [
      "Zap",
      "Joyride"
    ],
    "weaknesses": "Fire, Confuse, Blind, Slow",
    "notes": "A fully matured coeurl, or as some call it, a middle-aged nightmare. It is just as powerful as it looks.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-238",
    "manualNumber": 238,
    "name": "Daigoro",
    "size": "S",
    "release": "Maxima",
    "family": "Canine/Yojimbo Family",
    "boardLine": "Daigoro → Gamit → Yojimbo",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "Hidden Dungeon",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Gamit"
    ],
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Water, Light, Poison, Oblivion, Berserk",
    "notes": "This Mirage's quickness and \"Gilfinder\" ability make it ideal for Keepers on a budget.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-239",
    "manualNumber": 239,
    "name": "Gamit",
    "size": "M",
    "release": "Maxima",
    "family": "Canine/Yojimbo Family",
    "boardLine": "Daigoro → Gamit → Yojimbo",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "Hidden Dungeon",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Yojimbo",
      "Daigoro"
    ],
    "notes": "Yet another hound companion of Yojimbo's, blessed with powerful physical attacks.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-240",
    "manualNumber": 240,
    "name": "Yojimbo",
    "size": "L",
    "release": "Maxima",
    "family": "Canine/Yojimbo Family",
    "boardLine": "Daigoro → Gamit → Yojimbo",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "Hidden Dungeon",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Gamit"
    ],
    "supportAbilities": [
      "Joyride"
    ],
    "notes": "A born mercenary that never does anything for free. His ability \"Zanmato\" only sometimes causes instant death, but it is still highly effective.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-241",
    "manualNumber": 241,
    "name": "Marilith",
    "size": "L",
    "release": "Maxima",
    "family": "Hidden Dungeon Boss",
    "boardLine": "Marilith (Standalone Prismarium Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": false,
    "location": "Hidden Dungeon (Fire route)",
    "prismtunity": "Unimprismable",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Water, Sleep",
    "notes": "Defeat on the Maxima Hidden Dungeon Fire Route to earn the Marilith Prismarium and unlock its standalone Mirage Board (awards Fire Resistance++ Mirajewel).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-242",
    "manualNumber": 242,
    "name": "Lich",
    "size": "L",
    "release": "Maxima",
    "family": "Hidden Dungeon Boss",
    "boardLine": "Lich (Standalone Prismarium Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": false,
    "location": "Hidden Dungeon (Earth route)",
    "prismtunity": "Unimprismable",
    "weaknesses": "Wind, Light, Oblivion",
    "notes": "Defeat on the Maxima Hidden Dungeon Earth Route (an X-Potion deals massive undead damage!) to earn the Lich Prismarium and unlock its standalone Mirage Board (awards Dark Resistance++ Mirajewel).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-243",
    "manualNumber": 243,
    "name": "Largebuncle",
    "size": "L",
    "release": "Maxima",
    "family": "Mu/Carbuncle Family",
    "boardLine": "Largebuncle (Standalone Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Library of the Ancients, The Coliseum",
    "prismtunity": "Inflict oblivion.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Dark, Poison, Blind, Oblivion, Berserk",
    "notes": "A portly carbuncle that is said to journey around many worlds providing stout support.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "mir-244",
    "manualNumber": 244,
    "name": "Syldra★",
    "size": "L",
    "release": "Maxima",
    "family": "Sui Generis (★)",
    "boardLine": "Syldra★ (Standalone Board)",
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Fire, Ice, Confuse, Sleep, Slow",
    "notes": "You can only imprism it in the Coliseum. Imprism: Deal a lot of damage at once. Maxima-exclusive imprismable Coliseum entry (#244), distinct from base unimprismable #221 Syldra.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-245",
    "manualNumber": 245,
    "name": "Shiva-Ixion",
    "size": "L",
    "release": "Maxima",
    "family": "Unique Mirages",
    "boardLine": "Shiva-Ixion (Standalone Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use ice attacks.",
    "supportAbilities": [
      "Chill",
      "Zap",
      "Joyride"
    ],
    "weaknesses": "Fire, Thunder, Dark, Berserk, Slow",
    "notes": "You can only imprism her in the Coliseum. Imprism: Use Ice Attacks.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-246",
    "manualNumber": 246,
    "name": "Garland",
    "size": "M",
    "release": "Maxima",
    "family": "Hidden Dungeon Boss",
    "boardLine": "Garland (Standalone Prismarium Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": false,
    "location": "Hidden Dungeon",
    "prismtunity": "Unimprismable",
    "supportAbilities": [
      "Smash"
    ],
    "notes": "Defeat at the end of the Maxima Hidden Dungeon Central Route alongside the Four Fiends to earn the Garland Prismarium and unlock its standalone Mirage Board (awards Dark Resistance++ Mirajewel).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "mir-247",
    "manualNumber": 247,
    "name": "Mel",
    "size": "S",
    "release": "Maxima",
    "family": "Unique Mirages",
    "boardLine": "Mel (Standalone Board)",
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Restore the Mirage's HP.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Earth, Light, Confuse, Sleep, Blind, Berserk",
    "notes": "Mel is to the right of the Coliseum desk. Speak to Mel to the right of the Coliseum counter to initiate the battle; heal Mel with Potions to trigger the Prismtunity.",
    "tags": [
      "maxima"
    ]
  }
];
