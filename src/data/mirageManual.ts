import type { MirageBoardEntry, MirageEntry } from '../types/guide';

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
  "bestGrindSpot": "EX Dungeon Z Area 6 (Wellspring Woods save-crystal room): equip the EXP Boost Mirajewel (EX Dungeon A Chest #1) and Lure Mirajewel. Try Death on Behemoth stacks (instant KO if it lands; odds not confirmed) or clear waves with Bahamut★ Megaflare or Ramuh★ Judgement Bolt. Heal free at the save crystal.",
  "fastBoardPriorities": [
    "Fastest 1-Box Base & DLC Boards (Lv. 24–53): Topaz Carbuncle (Lv. 24), Nidhogg (Lv. 27), Crimson Armor (Lv. 29), Glow Moogle (Lv. 30), Death Searcher (Lv. 30), Kupicaroon (Lv. 35), Elite Entom (Lv. 35), Omega God (Lv. 35), Bihydra → Ghidra (Lv. 46), Quachacho (Lv. 47), Reaver Mu → Nut Eater (Lv. 48), Wind Toad (Lv. 48), all three Mini Golem / Water Golem / Golem Head 1-box boards (Lv. 48–49), Right Claw & Left Claw (Lv. 48–50, +2 total), all three Magna Roader color boards (Lv. 48–52, +3 total), Metalliskull & Mordskull (Lv. 50–53), Flammantoise, Garchimacera, Nightmare & Iron Muscles (Lv. 50 each), Sand Worm & Sea Worm (Lv. 51–52, +2 total), Phoenix, Gilgamesh & Miney (Lv. 52 each).",
    "All standalone ★ Sui Generis Mirages (Ifrit★, Shiva★, Ramuh★, Ifreeta★, Shivalry★, Ramewl★, Bahamut★, Odin★, Diabolos★, Leviathan★, Princess Goblin★, Undead Princess★, Quacho Queen★, Ultros★, Mecha Chocobo★, Syldra★) and Master Moogle / Cactuar / Tonberry master around Lv. 53–60.",
    "Pre-Maxima DLC and Maxima standalone Mirages (2P Tama, White Chocobo, 2P Serafie, Dark Behemoth, Cactuar Johnny, Kobold Mimic, Red Bonnetberry, Kaguya Flan, Sky Dragon, Iris, Magitek Armor P, Astraea, Boko, Mo, Mecha Choco, Ponini, Dramut, Sylphine, Devil Wolf, Marilith, Lich, Largebuncle, Shiva-Ixion, Garland, Mel) each have their own 1-box board (Lv. 48–56) and count +1 toward 100.",
    "Skip the three 4-box starter families (Fritt → Affrite → Ifrit / Ifreeta at Lv. 91, Bablizz → Mishiva → Shiva / Shivalry at Lv. 93, and Zapt → Zaphr → Ramuh / Ramewl at Lv. 95) unless one is already riding in your Lv. 99 carry stack — with 82 boards mastering at or below Lv. 60 across Grymoire, you hit 100 boards well before Lv. 75!"
  ],
  "inventoryWarning": "Check your Mirajewels every 10–15 mastered boards and discard duplicates to stay well below the hard 99-Mirajewel inventory cap."
};

export const MIRAGE_BOARDS: MirageBoardEntry[] = [
  {
    "id": "board-001",
    "number": 1,
    "title": "Tama → Tamamohimé",
    "spoilerSafeTitle": "Tama → Tama’s True Form",
    "release": "Base",
    "memberIds": [
      "mir-001",
      "mir-002"
    ],
    "memberNames": [
      "Tama",
      "Tamamohimé"
    ],
    "masteryLevel": 61,
    "isSuiGeneris": true,
    "notes": "Complete every SP node across Tama → Tamamohimé (82 SP total, ~Lv. 61) for +1 Silver Star mastered board. Requires Tamamohimé Memento (Postscript: Vestiges of Life).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-002",
    "number": 2,
    "title": "Yurugu → Kyubi",
    "release": "Base",
    "memberIds": [
      "mir-003",
      "mir-004"
    ],
    "memberNames": [
      "Yurugu",
      "Kyubi"
    ],
    "masteryLevel": 63,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Yurugu → Kyubi (84 SP total, ~Lv. 63) for +1 Silver Star mastered board. Requires Kyubi Memento (Postscript: Vestiges of Life).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-003",
    "number": 3,
    "title": "2P Tama (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-005"
    ],
    "memberNames": [
      "2P Tama"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (65 SP, ~Lv. 50) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-004",
    "number": 4,
    "title": "Chocochick → Chocobo → Mecha Chocobo",
    "release": "Base",
    "memberIds": [
      "mir-006",
      "mir-007",
      "mir-008"
    ],
    "memberNames": [
      "Chocochick",
      "Chocobo",
      "Mecha Chocobo"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Chocochick → Chocobo → Mecha Chocobo (87 SP total, ~Lv. 65) for +1 Silver Star mastered board. Requires Mecha Chocobo Memento (Chocolatte's Master).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-005",
    "number": 5,
    "title": "Black Chocochick → Hyperion",
    "release": "Base",
    "memberIds": [
      "mir-009",
      "mir-010"
    ],
    "memberNames": [
      "Black Chocochick",
      "Hyperion"
    ],
    "masteryLevel": 63,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Black Chocochick → Hyperion (84 SP total, ~Lv. 63) for +1 Silver Star mastered board. Requires Hyperion Memento (The Black Chocobo).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-006",
    "number": 6,
    "title": "White Chocobo (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-011"
    ],
    "memberNames": [
      "White Chocobo"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (63 SP, ~Lv. 48) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-007",
    "number": 7,
    "title": "Sylph → Siren",
    "release": "Base",
    "memberIds": [
      "mir-012",
      "mir-013"
    ],
    "memberNames": [
      "Sylph",
      "Siren"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Sylph → Siren (89 SP total, ~Lv. 66) for +1 Silver Star mastered board. Requires Siren Memento (A Smidge of Micro-Envy).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-008",
    "number": 8,
    "title": "Serafie → Diva Serafie",
    "spoilerSafeTitle": "Serafie → Serafie’s Postscript Form",
    "release": "Base",
    "memberIds": [
      "mir-014",
      "mir-015"
    ],
    "memberNames": [
      "Serafie",
      "Diva Serafie"
    ],
    "masteryLevel": 68,
    "isSuiGeneris": true,
    "notes": "Complete every SP node across Serafie → Diva Serafie (91 SP total, ~Lv. 68) for +1 Silver Star mastered board. Requires Diva Serafie Memento (A Smidge of Micro-Envy).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-009",
    "number": 9,
    "title": "2P Serafie (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-016"
    ],
    "memberNames": [
      "2P Serafie"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (67 SP, ~Lv. 50) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-010",
    "number": 10,
    "title": "Mu → Skull Eater → Carbuncle",
    "release": "Base",
    "memberIds": [
      "mir-017",
      "mir-018",
      "mir-019"
    ],
    "memberNames": [
      "Mu",
      "Skull Eater",
      "Carbuncle"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Mu → Skull Eater → Carbuncle (95 SP total, ~Lv. 70) for +1 Silver Star mastered board. Requires Carbuncle Memento (Castle Exnine 5th Carbuncle).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-011",
    "number": 11,
    "title": "Reaver Mu → Nut Eater",
    "release": "Base",
    "memberIds": [
      "mir-020",
      "mir-021"
    ],
    "memberNames": [
      "Reaver Mu",
      "Nut Eater"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Reaver Mu → Nut Eater (63 SP total, ~Lv. 48) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-012",
    "number": 12,
    "title": "Topaz Carbuncle (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-022"
    ],
    "memberNames": [
      "Topaz Carbuncle"
    ],
    "masteryLevel": 24,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (30 SP, ~Lv. 24) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-013",
    "number": 13,
    "title": "Goblin → Goblin Guard → Princess Goblin",
    "release": "Base",
    "memberIds": [
      "mir-023",
      "mir-024",
      "mir-025"
    ],
    "memberNames": [
      "Goblin",
      "Goblin Guard",
      "Princess Goblin"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Goblin → Goblin Guard → Princess Goblin (96 SP total, ~Lv. 70) for +1 Silver Star mastered board. Requires Princess Goblin Memento (Where Art Thou, Smoochy-Poo?).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-014",
    "number": 14,
    "title": "Red Cap → Red Captain",
    "release": "Base",
    "memberIds": [
      "mir-026",
      "mir-027"
    ],
    "memberNames": [
      "Red Cap",
      "Red Captain"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Red Cap → Red Captain (88 SP total, ~Lv. 65) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-015",
    "number": 15,
    "title": "Mandragora → Malboro",
    "release": "Base",
    "memberIds": [
      "mir-028",
      "mir-029"
    ],
    "memberNames": [
      "Mandragora",
      "Malboro"
    ],
    "masteryLevel": 60,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Mandragora → Malboro (81 SP total, ~Lv. 60) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-016",
    "number": 16,
    "title": "Korrigan → Malboro Menace",
    "release": "Base",
    "memberIds": [
      "mir-030",
      "mir-031"
    ],
    "memberNames": [
      "Korrigan",
      "Malboro Menace"
    ],
    "masteryLevel": 59,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Korrigan → Malboro Menace (78 SP total, ~Lv. 59) for +1 Silver Star mastered board. Requires Malboro Menace Memento (Windswept Mire Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-017",
    "number": 17,
    "title": "Copper Gnome → Mythril Giant → Iron Giant",
    "release": "Base",
    "memberIds": [
      "mir-032",
      "mir-033",
      "mir-034"
    ],
    "memberNames": [
      "Copper Gnome",
      "Mythril Giant",
      "Iron Giant"
    ],
    "masteryLevel": 71,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Copper Gnome → Mythril Giant → Iron Giant (97 SP total, ~Lv. 71) for +1 Silver Star mastered board. Requires Iron Giant Memento (Big Bridge Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-018",
    "number": 18,
    "title": "Lead Gnome → Chrome Giant",
    "release": "Base",
    "memberIds": [
      "mir-035",
      "mir-036"
    ],
    "memberNames": [
      "Lead Gnome",
      "Chrome Giant"
    ],
    "masteryLevel": 68,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Lead Gnome → Chrome Giant (91 SP total, ~Lv. 68) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-019",
    "number": 19,
    "title": "Mini Golem (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-037"
    ],
    "memberNames": [
      "Mini Golem"
    ],
    "masteryLevel": 49,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (64 SP, ~Lv. 49) — counts as its own +1 mastery separate from genus cross-transfigurations (The Nether Nebula, The Dragon Scars, The Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-020",
    "number": 20,
    "title": "Water Golem (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-038"
    ],
    "memberNames": [
      "Water Golem"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (63 SP, ~Lv. 48) — counts as its own +1 mastery separate from genus cross-transfigurations (The Crystal Tower).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-021",
    "number": 21,
    "title": "Golem Head (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-039"
    ],
    "memberNames": [
      "Golem Head"
    ],
    "masteryLevel": 49,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (64 SP, ~Lv. 49) — counts as its own +1 mastery separate from genus cross-transfigurations (The Coliseum, Memento). Requires Golem Head Memento (No One's Tools).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-022",
    "number": 22,
    "title": "Floating Eye → Ahriman",
    "release": "Base",
    "memberIds": [
      "mir-040",
      "mir-041"
    ],
    "memberNames": [
      "Floating Eye",
      "Ahriman"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Floating Eye → Ahriman (89 SP total, ~Lv. 66) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-023",
    "number": 23,
    "title": "Blood Eye → Buer",
    "release": "Base",
    "memberIds": [
      "mir-042",
      "mir-043"
    ],
    "memberNames": [
      "Blood Eye",
      "Buer"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Blood Eye → Buer (89 SP total, ~Lv. 66) for +1 Silver Star mastered board. Requires Buer Memento (Crystal Tower / Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-024",
    "number": 24,
    "title": "Fritt → Affrite → Ifrit / Ifreeta",
    "release": "Base",
    "memberIds": [
      "mir-044",
      "mir-045",
      "mir-046",
      "mir-047"
    ],
    "memberNames": [
      "Fritt",
      "Affrite",
      "Ifrit",
      "Ifreeta"
    ],
    "masteryLevel": 91,
    "isSuiGeneris": false,
    "notes": "4-form starter family (129 SP across all 4 boxes, ~Lv. 91) — skip for Legendary Caretaker unless already in your main Lv. 90+ carry stack. Requires Ifrit Memento (Defeat Ifrit★ in Coliseum); Ifreeta Memento (Fire Drill).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-025",
    "number": 25,
    "title": "Weeglee → Gleed → Gleefrit",
    "release": "Base",
    "memberIds": [
      "mir-048",
      "mir-049",
      "mir-050"
    ],
    "memberNames": [
      "Weeglee",
      "Gleed",
      "Gleefrit"
    ],
    "masteryLevel": 72,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Weeglee → Gleed → Gleefrit (98 SP total, ~Lv. 72) for +1 Silver Star mastered board. Requires Weeglee Memento (EX Dungeon C); Gleed Memento (EX Dungeon C); Gleefrit Memento (EX Dungeon C).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-026",
    "number": 26,
    "title": "Bablizz → Mishiva → Shiva / Shivalry",
    "release": "Base",
    "memberIds": [
      "mir-051",
      "mir-052",
      "mir-053",
      "mir-054"
    ],
    "memberNames": [
      "Bablizz",
      "Mishiva",
      "Shiva",
      "Shivalry"
    ],
    "masteryLevel": 93,
    "isSuiGeneris": false,
    "notes": "4-form starter family (131 SP across all 4 boxes, ~Lv. 93) — skip for Legendary Caretaker unless already in your main Lv. 90+ carry stack. Requires Shiva Memento (Defeat Shiva★ in Coliseum); Shivalry Memento (Cold, Hard Justice).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-027",
    "number": 27,
    "title": "Brrblizz → Shivverina → Shivver",
    "release": "Base",
    "memberIds": [
      "mir-055",
      "mir-056",
      "mir-057"
    ],
    "memberNames": [
      "Brrblizz",
      "Shivverina",
      "Shivver"
    ],
    "masteryLevel": 71,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Brrblizz → Shivverina → Shivver (97 SP total, ~Lv. 71) for +1 Silver Star mastered board. Requires Brrblizz Memento (EX Dungeon A); Shivverina Memento (EX Dungeon A); Shivver Memento (EX Dungeon A).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-028",
    "number": 28,
    "title": "Zapt → Zaphr → Ramuh / Ramewl",
    "release": "Base",
    "memberIds": [
      "mir-058",
      "mir-059",
      "mir-060",
      "mir-061"
    ],
    "memberNames": [
      "Zapt",
      "Zaphr",
      "Ramuh",
      "Ramewl"
    ],
    "masteryLevel": 95,
    "isSuiGeneris": false,
    "notes": "4-form starter family (133 SP across all 4 boxes, ~Lv. 95) — skip for Legendary Caretaker unless already in your main Lv. 90+ carry stack. Requires Ramuh Memento (Defeat Ramuh★ in Coliseum); Ramewl Memento (Five Cogna Lords: Cornelia, Part I).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-029",
    "number": 29,
    "title": "Joult → Voultr → Rairamuh",
    "release": "Base",
    "memberIds": [
      "mir-062",
      "mir-063",
      "mir-064"
    ],
    "memberNames": [
      "Joult",
      "Voultr",
      "Rairamuh"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Joult → Voultr → Rairamuh (95 SP total, ~Lv. 70) for +1 Silver Star mastered board. Requires Joult Memento (EX Dungeon B); Voultr Memento (EX Dungeon B); Rairamuh Memento (EX Dungeon B).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-030",
    "number": 30,
    "title": "White Nakk → Fenrir → Cerberus",
    "release": "Base",
    "memberIds": [
      "mir-065",
      "mir-066",
      "mir-067"
    ],
    "memberNames": [
      "White Nakk",
      "Fenrir",
      "Cerberus"
    ],
    "masteryLevel": 69,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across White Nakk → Fenrir → Cerberus (92 SP total, ~Lv. 69) for +1 Silver Star mastered board. Requires Fenrir Memento (Icicle Ridge / Coliseum); Cerberus Memento (Dragon Scars Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-031",
    "number": 31,
    "title": "Black Nakk → Elefenrir",
    "release": "Base",
    "memberIds": [
      "mir-068",
      "mir-069"
    ],
    "memberNames": [
      "Black Nakk",
      "Elefenrir"
    ],
    "masteryLevel": 63,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Black Nakk → Elefenrir (84 SP total, ~Lv. 63) for +1 Silver Star mastered board. Requires Elefenrir Memento (Chosen by the Tribe).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-032",
    "number": 32,
    "title": "Babyhemoth → Behemoth → Behemonster",
    "release": "Base",
    "memberIds": [
      "mir-070",
      "mir-071",
      "mir-072"
    ],
    "memberNames": [
      "Babyhemoth",
      "Behemoth",
      "Behemonster"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Babyhemoth → Behemoth → Behemonster (94 SP total, ~Lv. 70) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-033",
    "number": 33,
    "title": "Kuza Kit → Kuza Beast",
    "release": "Base",
    "memberIds": [
      "mir-073",
      "mir-074"
    ],
    "memberNames": [
      "Kuza Kit",
      "Kuza Beast"
    ],
    "masteryLevel": 69,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Kuza Kit → Kuza Beast (92 SP total, ~Lv. 69) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-034",
    "number": 34,
    "title": "Dark Behemoth (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-075"
    ],
    "memberNames": [
      "Dark Behemoth"
    ],
    "masteryLevel": 47,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (62 SP, ~Lv. 47) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-035",
    "number": 35,
    "title": "Moogle → Kupirate",
    "release": "Base",
    "memberIds": [
      "mir-076",
      "mir-077"
    ],
    "memberNames": [
      "Moogle",
      "Kupirate"
    ],
    "masteryLevel": 57,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Moogle → Kupirate (76 SP total, ~Lv. 57) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-036",
    "number": 36,
    "title": "Kupicaroon (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-078"
    ],
    "memberNames": [
      "Kupicaroon"
    ],
    "masteryLevel": 35,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (46 SP, ~Lv. 35) — counts as its own +1 mastery separate from genus cross-transfigurations (Saronia Docks (secret area), Memento). Requires Kupicaroon Memento (Saronia Docks Secret Ghost Ship).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-037",
    "number": 37,
    "title": "Glow Moogle (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-079"
    ],
    "memberNames": [
      "Glow Moogle"
    ],
    "masteryLevel": 30,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (38 SP, ~Lv. 30) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-038",
    "number": 38,
    "title": "Deathskull → Undead Princess",
    "release": "Base",
    "memberIds": [
      "mir-080",
      "mir-081"
    ],
    "memberNames": [
      "Deathskull",
      "Undead Princess"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Deathskull → Undead Princess (93 SP total, ~Lv. 70) for +1 Silver Star mastered board. Requires Undead Princess Memento (Never Cross the Boss).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-039",
    "number": 39,
    "title": "Mordskull (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-082"
    ],
    "memberNames": [
      "Mordskull"
    ],
    "masteryLevel": 53,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (70 SP, ~Lv. 53) — counts as its own +1 mastery separate from genus cross-transfigurations (The Train Graveyard).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-040",
    "number": 40,
    "title": "Metalliskull (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-083"
    ],
    "memberNames": [
      "Metalliskull"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (65 SP, ~Lv. 50) — counts as its own +1 mastery separate from genus cross-transfigurations (The Coliseum, Memento). Requires Metalliskull Memento (A Grudge That Won't Budge).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-041",
    "number": 41,
    "title": "Right Claw (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-084"
    ],
    "memberNames": [
      "Right Claw"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (63 SP, ~Lv. 48) — counts as its own +1 mastery separate from genus cross-transfigurations (Pyreglow Forest, Icicle Ridge, The Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-042",
    "number": 42,
    "title": "Left Claw (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-085"
    ],
    "memberNames": [
      "Left Claw"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (66 SP, ~Lv. 50) — counts as its own +1 mastery separate from genus cross-transfigurations (Icicle Ridge, Big Bridge, The Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-043",
    "number": 43,
    "title": "Cockatrice → Valefor",
    "release": "Base",
    "memberIds": [
      "mir-086",
      "mir-087"
    ],
    "memberNames": [
      "Cockatrice",
      "Valefor"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Cockatrice → Valefor (87 SP total, ~Lv. 65) for +1 Silver Star mastered board. Requires Valefor Memento (Defeat Valefor in Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-044",
    "number": 44,
    "title": "Cocadrille → Nirvalefor",
    "release": "Base",
    "memberIds": [
      "mir-088",
      "mir-089"
    ],
    "memberNames": [
      "Cocadrille",
      "Nirvalefor"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Cocadrille → Nirvalefor (89 SP total, ~Lv. 66) for +1 Silver Star mastered board. Requires Nirvalefor Memento (The Sad Spiral).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-045",
    "number": 45,
    "title": "Dualizard → Trihyde → Tiamat",
    "release": "Base",
    "memberIds": [
      "mir-090",
      "mir-091",
      "mir-092"
    ],
    "memberNames": [
      "Dualizard",
      "Trihyde",
      "Tiamat"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Dualizard → Trihyde → Tiamat (96 SP total, ~Lv. 70) for +1 Silver Star mastered board. Requires Tiamat Memento (Crystal Tower / Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-046",
    "number": 46,
    "title": "Bihydra → Ghidra",
    "release": "Base",
    "memberIds": [
      "mir-093",
      "mir-094"
    ],
    "memberNames": [
      "Bihydra",
      "Ghidra"
    ],
    "masteryLevel": 46,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Bihydra → Ghidra (61 SP total, ~Lv. 46) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-047",
    "number": 47,
    "title": "Nidhogg (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-095"
    ],
    "memberNames": [
      "Nidhogg"
    ],
    "masteryLevel": 27,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (34 SP, ~Lv. 27) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-048",
    "number": 48,
    "title": "Cactuar → Gigantuar",
    "release": "Base",
    "memberIds": [
      "mir-096",
      "mir-097"
    ],
    "memberNames": [
      "Cactuar",
      "Gigantuar"
    ],
    "masteryLevel": 67,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Cactuar → Gigantuar (90 SP total, ~Lv. 67) for +1 Silver Star mastered board. Requires Gigantuar Memento (Mako Reactor 0 Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-049",
    "number": 49,
    "title": "Cactrot → Gigantrot",
    "release": "Base",
    "memberIds": [
      "mir-098",
      "mir-099"
    ],
    "memberNames": [
      "Cactrot",
      "Gigantrot"
    ],
    "masteryLevel": 69,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Cactrot → Gigantrot (92 SP total, ~Lv. 69) for +1 Silver Star mastered board. Requires Gigantrot Memento (Mako Reactor 0 Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-050",
    "number": 50,
    "title": "Cactuar Johnny (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-100"
    ],
    "memberNames": [
      "Cactuar Johnny"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (65 SP, ~Lv. 48) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-051",
    "number": 51,
    "title": "Magic Pot → Mimic → Mimic Queen",
    "release": "Base",
    "memberIds": [
      "mir-101",
      "mir-102",
      "mir-103"
    ],
    "memberNames": [
      "Magic Pot",
      "Mimic",
      "Mimic Queen"
    ],
    "masteryLevel": 75,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Magic Pot → Mimic → Mimic Queen (101 SP total, ~Lv. 75) for +1 Silver Star mastered board. Requires Mimic Queen Memento (I Hate Lightning!).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-052",
    "number": 52,
    "title": "Magic Jar → Mimic Jackpot",
    "release": "Base",
    "memberIds": [
      "mir-104",
      "mir-105"
    ],
    "memberNames": [
      "Magic Jar",
      "Mimic Jackpot"
    ],
    "masteryLevel": 69,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Magic Jar → Mimic Jackpot (92 SP total, ~Lv. 69) for +1 Silver Star mastered board. Requires Magic Jar Memento (Pyreglow Forest Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-053",
    "number": 53,
    "title": "Kobold Mimic (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-106"
    ],
    "memberNames": [
      "Kobold Mimic"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (67 SP, ~Lv. 50) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-054",
    "number": 54,
    "title": "Quacho → Quacho Queen",
    "release": "Base",
    "memberIds": [
      "mir-107",
      "mir-108"
    ],
    "memberNames": [
      "Quacho",
      "Quacho Queen"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Quacho → Quacho Queen (86 SP total, ~Lv. 65) for +1 Silver Star mastered board. Requires Quacho Queen Memento (Sunken Temple / Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-055",
    "number": 55,
    "title": "Quachacho (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-109"
    ],
    "memberNames": [
      "Quachacho"
    ],
    "masteryLevel": 47,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (62 SP, ~Lv. 47) — counts as its own +1 mastery separate from genus cross-transfigurations (Icicle Ridge, The Sunken Temple).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-056",
    "number": 56,
    "title": "Baby Tonberry → Tonberry → Tonberry King",
    "release": "Base",
    "memberIds": [
      "mir-110",
      "mir-111",
      "mir-112"
    ],
    "memberNames": [
      "Baby Tonberry",
      "Tonberry",
      "Tonberry King"
    ],
    "masteryLevel": 72,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Baby Tonberry → Tonberry → Tonberry King (98 SP total, ~Lv. 72) for +1 Silver Star mastered board. Requires Tonberry King Memento (Sunken Temple / Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-057",
    "number": 57,
    "title": "Baby Paleberry → Paleberry → Paleberry King",
    "release": "Base",
    "memberIds": [
      "mir-113",
      "mir-114",
      "mir-115"
    ],
    "memberNames": [
      "Baby Paleberry",
      "Paleberry",
      "Paleberry King"
    ],
    "masteryLevel": 73,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Baby Paleberry → Paleberry → Paleberry King (99 SP total, ~Lv. 73) for +1 Silver Star mastered board. Requires Paleberry King Memento (The Chainroad Secret Ascent).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-058",
    "number": 58,
    "title": "Red Bonnetberry (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-116"
    ],
    "memberNames": [
      "Red Bonnetberry"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (63 SP, ~Lv. 48) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-059",
    "number": 59,
    "title": "Werebat → Vampire → Vampire Prime",
    "release": "Base",
    "memberIds": [
      "mir-117",
      "mir-118",
      "mir-119"
    ],
    "memberNames": [
      "Werebat",
      "Vampire",
      "Vampire Prime"
    ],
    "masteryLevel": 71,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Werebat → Vampire → Vampire Prime (97 SP total, ~Lv. 71) for +1 Silver Star mastered board. Requires Vampire Prime Memento (Train Graveyard / Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-060",
    "number": 60,
    "title": "Ice Bat → Demivampire",
    "release": "Base",
    "memberIds": [
      "mir-120",
      "mir-121"
    ],
    "memberNames": [
      "Ice Bat",
      "Demivampire"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Ice Bat → Demivampire (89 SP total, ~Lv. 66) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-061",
    "number": 61,
    "title": "Mini Flan → Flan → Flan Princess",
    "release": "Base",
    "memberIds": [
      "mir-122",
      "mir-123",
      "mir-124"
    ],
    "memberNames": [
      "Mini Flan",
      "Flan",
      "Flan Princess"
    ],
    "masteryLevel": 75,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Mini Flan → Flan → Flan Princess (102 SP total, ~Lv. 75) for +1 Silver Star mastered board. Requires Flan Princess Memento (Windswept Mire Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-062",
    "number": 62,
    "title": "Kaguya Flan (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-125"
    ],
    "memberNames": [
      "Kaguya Flan"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (74 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-063",
    "number": 63,
    "title": "Sharqual → Mega Sharqual → Bismarck",
    "release": "Base",
    "memberIds": [
      "mir-126",
      "mir-127",
      "mir-128"
    ],
    "memberNames": [
      "Sharqual",
      "Mega Sharqual",
      "Bismarck"
    ],
    "masteryLevel": 71,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Sharqual → Mega Sharqual → Bismarck (97 SP total, ~Lv. 71) for +1 Silver Star mastered board. Requires Bismarck Memento (Finger-Whistle Crisis).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-064",
    "number": 64,
    "title": "Nightsqual → Mega Nightsqual",
    "release": "Base",
    "memberIds": [
      "mir-129",
      "mir-130"
    ],
    "memberNames": [
      "Nightsqual",
      "Mega Nightsqual"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Nightsqual → Mega Nightsqual (87 SP total, ~Lv. 65) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-065",
    "number": 65,
    "title": "Sea Snake → Leviathan",
    "release": "Base",
    "memberIds": [
      "mir-131",
      "mir-132"
    ],
    "memberNames": [
      "Sea Snake",
      "Leviathan"
    ],
    "masteryLevel": 64,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Sea Snake → Leviathan (85 SP total, ~Lv. 64) for +1 Silver Star mastered board. Requires Leviathan Memento (Ancestral Acrimony).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-066",
    "number": 66,
    "title": "Sea Serpent → Elasmos",
    "release": "Base",
    "memberIds": [
      "mir-133",
      "mir-134"
    ],
    "memberNames": [
      "Sea Serpent",
      "Elasmos"
    ],
    "masteryLevel": 67,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Sea Serpent → Elasmos (90 SP total, ~Lv. 67) for +1 Silver Star mastered board. Requires Elasmos Memento (Castle Exnine Secret Ordeal).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-067",
    "number": 67,
    "title": "Minimantoise → Adamantoise",
    "release": "Base",
    "memberIds": [
      "mir-135",
      "mir-136"
    ],
    "memberNames": [
      "Minimantoise",
      "Adamantoise"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Minimantoise → Adamantoise (89 SP total, ~Lv. 66) for +1 Silver Star mastered board. Requires Adamantoise Memento (Treasure Island, Ahoy!).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-068",
    "number": 68,
    "title": "Flammantoise (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-137"
    ],
    "memberNames": [
      "Flammantoise"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (67 SP, ~Lv. 50) — counts as its own +1 mastery separate from genus cross-transfigurations (Valley Seven, The Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-069",
    "number": 69,
    "title": "Spark Dragon → Red Dragon",
    "release": "Base",
    "memberIds": [
      "mir-138",
      "mir-139"
    ],
    "memberNames": [
      "Spark Dragon",
      "Red Dragon"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Spark Dragon → Red Dragon (88 SP total, ~Lv. 65) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-070",
    "number": 70,
    "title": "Mist Dragon → Holy Dragon",
    "release": "Base",
    "memberIds": [
      "mir-140",
      "mir-141"
    ],
    "memberNames": [
      "Mist Dragon",
      "Holy Dragon"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Mist Dragon → Holy Dragon (95 SP total, ~Lv. 70) for +1 Silver Star mastered board. Requires Mist Dragon Memento (Underground Prison Secret Area); Holy Dragon Memento (Icicle Ridge Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-071",
    "number": 71,
    "title": "Sky Dragon (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-142"
    ],
    "memberNames": [
      "Sky Dragon"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (65 SP, ~Lv. 50) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-072",
    "number": 72,
    "title": "Bombino → Bomb → King Bomb",
    "release": "Base",
    "memberIds": [
      "mir-143",
      "mir-144",
      "mir-145"
    ],
    "memberNames": [
      "Bombino",
      "Bomb",
      "King Bomb"
    ],
    "masteryLevel": 67,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Bombino → Bomb → King Bomb (90 SP total, ~Lv. 67) for +1 Silver Star mastered board. Requires King Bomb Memento (Valley Seven / Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-073",
    "number": 73,
    "title": "Phoenix (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-146"
    ],
    "memberNames": [
      "Phoenix"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (69 SP, ~Lv. 52) — Valley Seven (secret area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-074",
    "number": 74,
    "title": "Iris (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-147"
    ],
    "memberNames": [
      "Iris"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (73 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-075",
    "number": 75,
    "title": "Water Toad → Lucky Toad",
    "release": "Base",
    "memberIds": [
      "mir-148",
      "mir-149"
    ],
    "memberNames": [
      "Water Toad",
      "Lucky Toad"
    ],
    "masteryLevel": 60,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Water Toad → Lucky Toad (81 SP total, ~Lv. 60) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-076",
    "number": 76,
    "title": "Wind Toad (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-150"
    ],
    "memberNames": [
      "Wind Toad"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (63 SP, ~Lv. 48) — counts as its own +1 mastery separate from genus cross-transfigurations (The Crystal Tower).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-077",
    "number": 77,
    "title": "Manticore → Sphinx",
    "release": "Base",
    "memberIds": [
      "mir-151",
      "mir-152"
    ],
    "memberNames": [
      "Manticore",
      "Sphinx"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Manticore → Sphinx (88 SP total, ~Lv. 65) for +1 Silver Star mastered board. Requires Sphinx Memento (Phantom Sands Secret Area).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-078",
    "number": 78,
    "title": "Sandicore → Memecoleous",
    "release": "Base",
    "memberIds": [
      "mir-153",
      "mir-154"
    ],
    "memberNames": [
      "Sandicore",
      "Memecoleous"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Sandicore → Memecoleous (88 SP total, ~Lv. 65) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-079",
    "number": 79,
    "title": "Sand Worm (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-155"
    ],
    "memberNames": [
      "Sand Worm"
    ],
    "masteryLevel": 51,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (68 SP, ~Lv. 51) — counts as its own +1 mastery separate from genus cross-transfigurations (The Phantom Sands, The Crystal Tower, The Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-080",
    "number": 80,
    "title": "Sea Worm (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-156"
    ],
    "memberNames": [
      "Sea Worm"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (69 SP, ~Lv. 52) — counts as its own +1 mastery separate from genus cross-transfigurations (The Sunken Temple, The Crystal Tower).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-081",
    "number": 81,
    "title": "Searcher → Magitek Armor → Death Machine",
    "release": "Base",
    "memberIds": [
      "mir-157",
      "mir-158",
      "mir-159"
    ],
    "memberNames": [
      "Searcher",
      "Magitek Armor",
      "Death Machine"
    ],
    "masteryLevel": 67,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Searcher → Magitek Armor → Death Machine (90 SP total, ~Lv. 67) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-082",
    "number": 82,
    "title": "Security Eye → Magitek Armor A → War Machine",
    "release": "Base",
    "memberIds": [
      "mir-160",
      "mir-161",
      "mir-162"
    ],
    "memberNames": [
      "Security Eye",
      "Magitek Armor A",
      "War Machine"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Security Eye → Magitek Armor A → War Machine (86 SP total, ~Lv. 65) for +1 Silver Star mastered board. Requires War Machine Memento (Five Cogna Lords: Tometown, Part II).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-083",
    "number": 83,
    "title": "Death Searcher (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-163"
    ],
    "memberNames": [
      "Death Searcher"
    ],
    "masteryLevel": 30,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (38 SP, ~Lv. 30) — counts as its own +1 mastery separate from genus cross-transfigurations (Castle Exnine).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-084",
    "number": 84,
    "title": "Magitek Armor P (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-164"
    ],
    "memberNames": [
      "Magitek Armor P"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (69 SP, ~Lv. 52) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-085",
    "number": 85,
    "title": "Crimson Armor (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-165"
    ],
    "memberNames": [
      "Crimson Armor"
    ],
    "masteryLevel": 29,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (36 SP, ~Lv. 29) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-086",
    "number": 86,
    "title": "Imp → Diabolos",
    "release": "Base",
    "memberIds": [
      "mir-166",
      "mir-167"
    ],
    "memberNames": [
      "Imp",
      "Diabolos"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Imp → Diabolos (89 SP total, ~Lv. 66) for +1 Silver Star mastered board. Requires Diabolos Memento (When the Past Still Haunts).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-087",
    "number": 87,
    "title": "Garchimacera (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-168"
    ],
    "memberNames": [
      "Garchimacera"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (65 SP, ~Lv. 50) — counts as its own +1 mastery separate from genus cross-transfigurations (Mako Reactor 0).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-088",
    "number": 88,
    "title": "Brothertaur → Minotaur",
    "release": "Base",
    "memberIds": [
      "mir-169",
      "mir-170"
    ],
    "memberNames": [
      "Brothertaur",
      "Minotaur"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Brothertaur → Minotaur (88 SP total, ~Lv. 65) for +1 Silver Star mastered board.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-089",
    "number": 89,
    "title": "Sistertaur → Asterius",
    "release": "Base",
    "memberIds": [
      "mir-171",
      "mir-172"
    ],
    "memberNames": [
      "Sistertaur",
      "Asterius"
    ],
    "masteryLevel": 66,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Sistertaur → Asterius (89 SP total, ~Lv. 66) for +1 Silver Star mastered board. Requires Asterius Memento (Crystal Tower / Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-090",
    "number": 90,
    "title": "Gilgamesh (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-173"
    ],
    "memberNames": [
      "Gilgamesh"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (69 SP, ~Lv. 52) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-091",
    "number": 91,
    "title": "Unicorn → Odin",
    "release": "Base",
    "memberIds": [
      "mir-174",
      "mir-175"
    ],
    "memberNames": [
      "Unicorn",
      "Odin"
    ],
    "masteryLevel": 64,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Unicorn → Odin (85 SP total, ~Lv. 64) for +1 Silver Star mastered board. Requires Odin Memento (A Clash of Swords).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-092",
    "number": 92,
    "title": "Nightmare (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-176"
    ],
    "memberNames": [
      "Nightmare"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (67 SP, ~Lv. 50) — counts as its own +1 mastery separate from genus cross-transfigurations (The Train Graveyard, Memento). Requires Nightmare Memento (Train Graveyard Secret Area 5th Murkrift).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-093",
    "number": 93,
    "title": "Mindflayer → Kraken → Ultros",
    "release": "Base",
    "memberIds": [
      "mir-177",
      "mir-178",
      "mir-179"
    ],
    "memberNames": [
      "Mindflayer",
      "Kraken",
      "Ultros"
    ],
    "masteryLevel": 71,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Mindflayer → Kraken → Ultros (97 SP total, ~Lv. 71) for +1 Silver Star mastered board. Requires Kraken Memento (Crystal Tower / Coliseum); Ultros Memento (Freak of Nature).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-094",
    "number": 94,
    "title": "Squidraken → Cenchos",
    "release": "Base",
    "memberIds": [
      "mir-180",
      "mir-181"
    ],
    "memberNames": [
      "Squidraken",
      "Cenchos"
    ],
    "masteryLevel": 65,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Squidraken → Cenchos (88 SP total, ~Lv. 65) for +1 Silver Star mastered board. Requires Cenchos Memento (The Sunken Temple's Secret).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-095",
    "number": 95,
    "title": "Titan → Maduin",
    "release": "Base",
    "memberIds": [
      "mir-182",
      "mir-183"
    ],
    "memberNames": [
      "Titan",
      "Maduin"
    ],
    "masteryLevel": 68,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Titan → Maduin (91 SP total, ~Lv. 68) for +1 Silver Star mastered board. Requires Maduin Memento (Win Sandstalker in Five Cogna Lords: Figaro with 0 casualties).",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "board-096",
    "number": 96,
    "title": "Iron Muscles (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-184"
    ],
    "memberNames": [
      "Iron Muscles"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (67 SP, ~Lv. 50) — counts as its own +1 mastery separate from genus cross-transfigurations (Memento). Requires Iron Muscles Memento (For Friends or Vengeance).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-097",
    "number": 97,
    "title": "Magna Roader (Purple) (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-185"
    ],
    "memberNames": [
      "Magna Roader (Purple)"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (69 SP, ~Lv. 52) — counts as its own +1 mastery separate from genus cross-transfigurations (The Chainroad, Castle Exnine).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-098",
    "number": 98,
    "title": "Magna Roader (Yellow) (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-186"
    ],
    "memberNames": [
      "Magna Roader (Yellow)"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (65 SP, ~Lv. 50) — counts as its own +1 mastery separate from genus cross-transfigurations (Castle Exnine).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-099",
    "number": 99,
    "title": "Magna Roader (Red) (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-187"
    ],
    "memberNames": [
      "Magna Roader (Red)"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (63 SP, ~Lv. 48) — counts as its own +1 mastery separate from genus cross-transfigurations (Castle Exnine).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-100",
    "number": 100,
    "title": "Entom Guard → Omega",
    "release": "Base",
    "memberIds": [
      "mir-188",
      "mir-189"
    ],
    "memberNames": [
      "Entom Guard",
      "Omega"
    ],
    "masteryLevel": 68,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Entom Guard → Omega (91 SP total, ~Lv. 68) for +1 Silver Star mastered board. Requires Omega Memento (Five Cogna Lords: Cornelia, Part II).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-101",
    "number": 101,
    "title": "Entom Soldier → Omega Bane",
    "release": "Base",
    "memberIds": [
      "mir-190",
      "mir-191"
    ],
    "memberNames": [
      "Entom Soldier",
      "Omega Bane"
    ],
    "masteryLevel": 69,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Entom Soldier → Omega Bane (92 SP total, ~Lv. 69) for +1 Silver Star mastered board. Requires Entom Soldier Memento (Five Cogna Lords: Figaro); Omega Bane Memento (The Eye of the Desert).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-102",
    "number": 102,
    "title": "Elite Entom (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-192"
    ],
    "memberNames": [
      "Elite Entom"
    ],
    "masteryLevel": 35,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (46 SP, ~Lv. 35) — counts as its own +1 mastery separate from genus cross-transfigurations (The Coliseum, Memento). Requires Elite Entom Memento (Steel That Forges Destinies).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-103",
    "number": 103,
    "title": "Ultima Weapon (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-193"
    ],
    "memberNames": [
      "Ultima Weapon"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-104",
    "number": 104,
    "title": "Einhänder (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-195"
    ],
    "memberNames": [
      "Einhänder"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": false,
    "notes": "Standalone 1-box Mirage Board (74 SP, ~Lv. 55) — counts as its own +1 mastery separate from genus cross-transfigurations (The Coliseum). Requires Einhänder Memento (Five Cogna Lords: Port Besaid).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-105",
    "number": 105,
    "title": "Astraea (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-196"
    ],
    "memberNames": [
      "Astraea"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": false,
    "notes": "Standalone Pre-Maxima DLC board (72 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-106",
    "number": 106,
    "title": "XG (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-197"
    ],
    "memberNames": [
      "XG"
    ],
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (79 SP, ~Lv. 60) — EX Dungeon Z.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-107",
    "number": 107,
    "title": "Omega God (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-198"
    ],
    "memberNames": [
      "Omega God"
    ],
    "masteryLevel": 35,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (46 SP, ~Lv. 35) — \"A Bridge's Woes\" Intervention quest.",
    "tags": [
      "dlc",
      "postgame"
    ]
  },
  {
    "id": "board-108",
    "number": 108,
    "title": "Ifrit★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-199"
    ],
    "memberNames": [
      "Ifrit★"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-109",
    "number": 109,
    "title": "Shiva★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-200"
    ],
    "memberNames": [
      "Shiva★"
    ],
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (71 SP, ~Lv. 54) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-110",
    "number": 110,
    "title": "Ramuh★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-201"
    ],
    "memberNames": [
      "Ramuh★"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (74 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-111",
    "number": 111,
    "title": "Leviathan★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-202"
    ],
    "memberNames": [
      "Leviathan★"
    ],
    "masteryLevel": 57,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (76 SP, ~Lv. 57) — Storyline.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-112",
    "number": 112,
    "title": "Bahamut★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-203"
    ],
    "memberNames": [
      "Bahamut★"
    ],
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (81 SP, ~Lv. 60) — Storyline.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-113",
    "number": 113,
    "title": "Odin★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-204"
    ],
    "memberNames": [
      "Odin★"
    ],
    "masteryLevel": 60,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (79 SP, ~Lv. 60) — Storyline.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-114",
    "number": 114,
    "title": "Diabolos★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-205"
    ],
    "memberNames": [
      "Diabolos★"
    ],
    "masteryLevel": 57,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (76 SP, ~Lv. 57) — Storyline.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-115",
    "number": 115,
    "title": "Master Moogle (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-206"
    ],
    "memberNames": [
      "Master Moogle"
    ],
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (71 SP, ~Lv. 54) — The Coliseum.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-116",
    "number": 116,
    "title": "Master Cactuar (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-207"
    ],
    "memberNames": [
      "Master Cactuar"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-117",
    "number": 117,
    "title": "Master Tonberry (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-208"
    ],
    "memberNames": [
      "Master Tonberry"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (74 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "board-118",
    "number": 118,
    "title": "Mecha Chocobo★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-209"
    ],
    "memberNames": [
      "Mecha Chocobo★"
    ],
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (71 SP, ~Lv. 54) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-119",
    "number": 119,
    "title": "Boko (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-210"
    ],
    "memberNames": [
      "Boko"
    ],
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (71 SP, ~Lv. 54) — The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-120",
    "number": 120,
    "title": "Ifreeta★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-211"
    ],
    "memberNames": [
      "Ifreeta★"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-121",
    "number": 121,
    "title": "Shivalry★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-212"
    ],
    "memberNames": [
      "Shivalry★"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (72 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-122",
    "number": 122,
    "title": "Ramewl★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-213"
    ],
    "memberNames": [
      "Ramewl★"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-123",
    "number": 123,
    "title": "Quacho Queen★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-214"
    ],
    "memberNames": [
      "Quacho Queen★"
    ],
    "masteryLevel": 58,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (77 SP, ~Lv. 58) — The Sunken Temple.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "board-124",
    "number": 124,
    "title": "Miney (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-215"
    ],
    "memberNames": [
      "Miney"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (69 SP, ~Lv. 52) — The Sunken Temple, The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-125",
    "number": 125,
    "title": "Mo (Standalone Board)",
    "release": "Pre-Maxima DLC",
    "memberIds": [
      "mir-216"
    ],
    "memberNames": [
      "Mo"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (69 SP, ~Lv. 52) — The Sunken Temple, The Coliseum.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "board-126",
    "number": 126,
    "title": "Princess Goblin★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-217"
    ],
    "memberNames": [
      "Princess Goblin★"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — Cornelia Region.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "board-127",
    "number": 127,
    "title": "Ultros★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-218"
    ],
    "memberNames": [
      "Ultros★"
    ],
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (71 SP, ~Lv. 54) — The Coliseum.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "board-128",
    "number": 128,
    "title": "Undead Princess★ (Standalone Board)",
    "release": "Base",
    "memberIds": [
      "mir-219"
    ],
    "memberNames": [
      "Undead Princess★"
    ],
    "masteryLevel": 53,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (70 SP, ~Lv. 53) — Ice Region.",
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "board-129",
    "number": 129,
    "title": "Mecha Choco (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-230"
    ],
    "memberNames": [
      "Mecha Choco"
    ],
    "masteryLevel": 52,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (69 SP, ~Lv. 52) — Airship Murkrift, The Coliseum.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "board-130",
    "number": 130,
    "title": "Ponini (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-231"
    ],
    "memberNames": [
      "Ponini"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (67 SP, ~Lv. 50) — Ice Region, The Coliseum.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "board-131",
    "number": 131,
    "title": "Dramut (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-232"
    ],
    "memberNames": [
      "Dramut"
    ],
    "masteryLevel": 48,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (63 SP, ~Lv. 48) — Rainbow Shore, The Coliseum.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "board-132",
    "number": 132,
    "title": "Sylphine (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-233"
    ],
    "memberNames": [
      "Sylphine"
    ],
    "masteryLevel": 53,
    "isSuiGeneris": false,
    "notes": "Standalone Maxima board (70 SP, ~Lv. 53) — Hidden Dungeon (Dragon Scars).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-133",
    "number": 133,
    "title": "Devil Wolf (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-234"
    ],
    "memberNames": [
      "Devil Wolf"
    ],
    "masteryLevel": 53,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (70 SP, ~Lv. 53) — Big Bridge, The Coliseum.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "board-134",
    "number": 134,
    "title": "Lesser Coeurl → Moomba → Coeurl",
    "release": "Maxima",
    "memberIds": [
      "mir-235",
      "mir-236",
      "mir-237"
    ],
    "memberNames": [
      "Lesser Coeurl",
      "Moomba",
      "Coeurl"
    ],
    "masteryLevel": 70,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Lesser Coeurl → Moomba → Coeurl (95 SP total, ~Lv. 70) for +1 Silver Star mastered board.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-135",
    "number": 135,
    "title": "Daigoro → Gamit → Yojimbo",
    "release": "Maxima",
    "memberIds": [
      "mir-238",
      "mir-239",
      "mir-240"
    ],
    "memberNames": [
      "Daigoro",
      "Gamit",
      "Yojimbo"
    ],
    "masteryLevel": 71,
    "isSuiGeneris": false,
    "notes": "Complete every SP node across Daigoro → Gamit → Yojimbo (97 SP total, ~Lv. 71) for +1 Silver Star mastered board.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-136",
    "number": 136,
    "title": "Marilith (Standalone Prismarium Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-241"
    ],
    "memberNames": [
      "Marilith"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — Hidden Dungeon (Fire route).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-137",
    "number": 137,
    "title": "Lich (Standalone Prismarium Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-242"
    ],
    "memberNames": [
      "Lich"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (72 SP, ~Lv. 55) — Hidden Dungeon (Earth route).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-138",
    "number": 138,
    "title": "Largebuncle (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-243"
    ],
    "memberNames": [
      "Largebuncle"
    ],
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (71 SP, ~Lv. 54) — Library of the Ancients, The Coliseum.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "board-139",
    "number": 139,
    "title": "Syldra★ (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-244"
    ],
    "memberNames": [
      "Syldra★"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (73 SP, ~Lv. 55) — The Coliseum.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-140",
    "number": 140,
    "title": "Shiva-Ixion (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-245"
    ],
    "memberNames": [
      "Shiva-Ixion"
    ],
    "masteryLevel": 56,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (75 SP, ~Lv. 56) — The Coliseum.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-141",
    "number": 141,
    "title": "Garland (Standalone Prismarium Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-246"
    ],
    "memberNames": [
      "Garland"
    ],
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (72 SP, ~Lv. 55) — Hidden Dungeon.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "board-142",
    "number": 142,
    "title": "Mel (Standalone Board)",
    "release": "Maxima",
    "memberIds": [
      "mir-247"
    ],
    "memberNames": [
      "Mel"
    ],
    "masteryLevel": 50,
    "isSuiGeneris": true,
    "notes": "Standalone ★ Sui Generis board (67 SP, ~Lv. 50) — The Coliseum.",
    "tags": [
      "maxima"
    ]
  }
];

export const MIRAGE_MANUAL: MirageEntry[] = [
  {
    "id": "mir-001",
    "manualNumber": 1,
    "name": "Tama",
    "size": "S",
    "release": "Base",
    "family": "Tama Family",
    "boardId": "board-001",
    "boardLine": "Tama → Tamamohimé",
    "masteryLevel": 61,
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
    "boardId": "board-001",
    "boardLine": "Tama → Tamamohimé",
    "masteryLevel": 61,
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
    "boardId": "board-002",
    "boardLine": "Yurugu → Kyubi",
    "masteryLevel": 63,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Kyubi"
    ],
    "weaknesses": "Poison, Blind, Sleep",
    "drops": [
      "X-Potion",
      "Holy Torch"
    ],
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
    "boardId": "board-002",
    "boardLine": "Yurugu → Kyubi",
    "masteryLevel": 63,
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
    "boardId": "board-003",
    "boardLine": "2P Tama (Standalone Board)",
    "masteryLevel": 50,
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
    "boardId": "board-004",
    "boardLine": "Chocochick → Chocobo → Mecha Chocobo",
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
    "drops": [
      "Potion",
      "Gysahl Greens",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-004",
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
    "drops": [
      "Phoenix Down",
      "Gysahl Greens"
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
    "boardId": "board-004",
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
    "boardId": "board-005",
    "boardLine": "Black Chocochick → Hyperion",
    "masteryLevel": 63,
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
    "drops": [
      "Ether",
      "Turbo Ether",
      "Hi-Ether (Nightmare)",
      "Half Mega-Ether (Nightmare)"
    ],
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
    "boardId": "board-005",
    "boardLine": "Black Chocochick → Hyperion",
    "masteryLevel": 63,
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
    "boardId": "board-006",
    "boardLine": "White Chocobo (Standalone Board)",
    "masteryLevel": 48,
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
    "boardId": "board-007",
    "boardLine": "Sylph → Siren",
    "masteryLevel": 66,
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
    "drops": [
      "Elixir",
      "Remedy+"
    ],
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
    "boardId": "board-007",
    "boardLine": "Sylph → Siren",
    "masteryLevel": 66,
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
    "boardId": "board-008",
    "boardLine": "Serafie → Diva Serafie",
    "masteryLevel": 68,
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
    "boardId": "board-008",
    "boardLine": "Serafie → Diva Serafie",
    "masteryLevel": 68,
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
    "boardId": "board-009",
    "boardLine": "2P Serafie (Standalone Board)",
    "masteryLevel": 50,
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
    "boardId": "board-010",
    "boardLine": "Mu → Skull Eater → Carbuncle",
    "masteryLevel": 70,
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
    "drops": [
      "Potion",
      "Rememb Herbs",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-010",
    "boardLine": "Mu → Skull Eater → Carbuncle",
    "masteryLevel": 70,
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
    "boardId": "board-010",
    "boardLine": "Mu → Skull Eater → Carbuncle",
    "masteryLevel": 70,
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
    "boardId": "board-011",
    "boardLine": "Reaver Mu → Nut Eater",
    "masteryLevel": 48,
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
    "drops": [
      "Potion",
      "Rememb Herbs",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-011",
    "boardLine": "Reaver Mu → Nut Eater",
    "masteryLevel": 48,
    "imprismable": true,
    "location": "The Windswept Mire, The Phantom Sands",
    "prismtunity": "Use magical enhancements on the mirage.",
    "transfigInto": [
      "Reaver Mu"
    ],
    "drops": [
      "Tranquilizer",
      "Wobblestopper",
      "Remedy+ (Nightmare)"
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
    "boardId": "board-012",
    "boardLine": "Topaz Carbuncle (Standalone Board)",
    "masteryLevel": 24,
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
    "boardId": "board-013",
    "boardLine": "Goblin → Goblin Guard → Princess Goblin",
    "masteryLevel": 70,
    "imprismable": true,
    "location": "The Watchplains, Castle Exnine, The Coliseum",
    "prismtunity": "Reduce its HP.",
    "transfigInto": [
      "Goblin Guard",
      "Red Cap"
    ],
    "weaknesses": "Water, Light, Poison, Confuse, Berserk",
    "drops": [
      "Potion",
      "Eye Drops",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-013",
    "boardLine": "Goblin → Goblin Guard → Princess Goblin",
    "masteryLevel": 70,
    "imprismable": true,
    "location": "The Watchplains, Castle Exnine",
    "prismtunity": "Bestow protect on the mirage.",
    "transfigInto": [
      "Princess Goblin",
      "Goblin"
    ],
    "drops": [
      "Potion",
      "Eye Drops",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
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
    "boardId": "board-013",
    "boardLine": "Goblin → Goblin Guard → Princess Goblin",
    "masteryLevel": 70,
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
    "boardId": "board-014",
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
    "drops": [
      "Potion",
      "Eye Drops",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-014",
    "boardLine": "Red Cap → Red Captain",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Watchplains, The Chainroad",
    "prismtunity": "Inflict confusion.",
    "transfigInto": [
      "Red Cap"
    ],
    "drops": [
      "Ether",
      "Phoenix Down",
      "Hi-Ether (Nightmare)"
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
    "boardId": "board-015",
    "boardLine": "Mandragora → Malboro",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "The Nether Nebula, The Watchplains",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Malboro",
      "Korrigan"
    ],
    "weaknesses": "Fire, Wind, Oblivion, Slow, Death",
    "drops": [
      "Potion",
      "Antidote",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-015",
    "boardLine": "Mandragora → Malboro",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "The Windswept Mire, The Coliseum",
    "prismtunity": "Inflict status ailments.",
    "transfigInto": [
      "Mandragora"
    ],
    "weaknesses": "Fire, Oblivion, Slow, Death",
    "drops": [
      "Remedy"
    ],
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
    "boardId": "board-016",
    "boardLine": "Korrigan → Malboro Menace",
    "masteryLevel": 59,
    "imprismable": true,
    "location": "Valley Seven, Castle Exnine, The Coliseum",
    "prismtunity": "Inflict sleep.",
    "transfigInto": [
      "Malboro Menace",
      "Mandragora"
    ],
    "weaknesses": "Fire, Wind, Light, Oblivion, Slow, Death",
    "drops": [
      "Remedy",
      "Bomb Fragment",
      "Bomb Core (Nightmare)"
    ],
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
    "boardId": "board-016",
    "boardLine": "Korrigan → Malboro Menace",
    "masteryLevel": 59,
    "imprismable": true,
    "location": "The Windswept Mire (secret area), Memento",
    "prismtunity": "Inflict status ailments.",
    "mementoRequired": "Malboro Menace Memento (Windswept Mire Secret Area)",
    "weaknesses": "Fire, Light, Oblivion, Slow, Death",
    "drops": [
      "Phoenix Down"
    ],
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
    "boardId": "board-017",
    "boardLine": "Copper Gnome → Mythril Giant → Iron Giant",
    "masteryLevel": 71,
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
    "drops": [
      "Potion",
      "Antidote",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-017",
    "boardLine": "Copper Gnome → Mythril Giant → Iron Giant",
    "masteryLevel": 71,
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
    "drops": [
      "X-Potion",
      "Shell Stone"
    ],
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
    "boardId": "board-017",
    "boardLine": "Copper Gnome → Mythril Giant → Iron Giant",
    "masteryLevel": 71,
    "imprismable": true,
    "location": "Big Bridge (secret area), Memento",
    "prismtunity": "Use magical enhancements on the mirage.",
    "mementoRequired": "Iron Giant Memento (Big Bridge Secret Area)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Thunder, Wind, Sleep, Oblivion, Berserk",
    "drops": [
      "Mega Phoenix"
    ],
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
    "boardId": "board-018",
    "boardLine": "Lead Gnome → Chrome Giant",
    "masteryLevel": 68,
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
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-018",
    "boardLine": "Lead Gnome → Chrome Giant",
    "masteryLevel": 68,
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
    "drops": [
      "Wobblestopper"
    ],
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
    "boardId": "board-019",
    "boardLine": "Mini Golem (Standalone Board)",
    "masteryLevel": 49,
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
    "drops": [
      "Potion",
      "Wobblestopper",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-020",
    "boardLine": "Water Golem (Standalone Board)",
    "masteryLevel": 48,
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
    "drops": [
      "Hi-Ether",
      "Turbo Ether (Nightmare)"
    ],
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
    "boardId": "board-021",
    "boardLine": "Golem Head (Standalone Board)",
    "masteryLevel": 49,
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
    "boardId": "board-022",
    "boardLine": "Floating Eye → Ahriman",
    "masteryLevel": 66,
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
    "drops": [
      "Potion",
      "Smelling Salts",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-022",
    "boardLine": "Floating Eye → Ahriman",
    "masteryLevel": 66,
    "imprismable": true,
    "location": "Saronia Docks, The Coliseum",
    "prismtunity": "Inflict blind.",
    "transfigInto": [
      "Floating Eye"
    ],
    "supportAbilities": [
      "Flutter"
    ],
    "drops": [
      "Potion",
      "Smelling Salts",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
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
    "boardId": "board-023",
    "boardLine": "Blood Eye → Buer",
    "masteryLevel": 66,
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
    "drops": [
      "Smelling Salts",
      "Rememb Herbs",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-023",
    "boardLine": "Blood Eye → Buer",
    "masteryLevel": 66,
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
    "boardId": "board-024",
    "boardLine": "Fritt → Affrite → Ifrit / Ifreeta",
    "masteryLevel": 91,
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
    "drops": [
      "Potion",
      "Smelling Salts",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-024",
    "boardLine": "Fritt → Affrite → Ifrit / Ifreeta",
    "masteryLevel": 91,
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
    "boardId": "board-024",
    "boardLine": "Fritt → Affrite → Ifrit / Ifreeta",
    "masteryLevel": 91,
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
    "boardId": "board-024",
    "boardLine": "Fritt → Affrite → Ifrit / Ifreeta",
    "masteryLevel": 91,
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
    "boardId": "board-025",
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
    "boardId": "board-025",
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
    "boardId": "board-025",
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
    "boardId": "board-026",
    "boardLine": "Bablizz → Mishiva → Shiva / Shivalry",
    "masteryLevel": 93,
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
    "drops": [
      "Potion",
      "Smelling Salts",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-026",
    "boardLine": "Bablizz → Mishiva → Shiva / Shivalry",
    "masteryLevel": 93,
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
    "boardId": "board-026",
    "boardLine": "Bablizz → Mishiva → Shiva / Shivalry",
    "masteryLevel": 93,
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
    "boardId": "board-026",
    "boardLine": "Bablizz → Mishiva → Shiva / Shivalry",
    "masteryLevel": 93,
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
    "boardId": "board-027",
    "boardLine": "Brrblizz → Shivverina → Shivver",
    "masteryLevel": 71,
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
    "boardId": "board-027",
    "boardLine": "Brrblizz → Shivverina → Shivver",
    "masteryLevel": 71,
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
    "boardId": "board-027",
    "boardLine": "Brrblizz → Shivverina → Shivver",
    "masteryLevel": 71,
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
    "boardId": "board-028",
    "boardLine": "Zapt → Zaphr → Ramuh / Ramewl",
    "masteryLevel": 95,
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
    "drops": [
      "Potion",
      "Smelling Salts",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-028",
    "boardLine": "Zapt → Zaphr → Ramuh / Ramewl",
    "masteryLevel": 95,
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
    "boardId": "board-028",
    "boardLine": "Zapt → Zaphr → Ramuh / Ramewl",
    "masteryLevel": 95,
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
    "boardId": "board-028",
    "boardLine": "Zapt → Zaphr → Ramuh / Ramewl",
    "masteryLevel": 95,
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
    "boardId": "board-029",
    "boardLine": "Joult → Voultr → Rairamuh",
    "masteryLevel": 70,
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
    "boardId": "board-029",
    "boardLine": "Joult → Voultr → Rairamuh",
    "masteryLevel": 70,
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
    "boardId": "board-029",
    "boardLine": "Joult → Voultr → Rairamuh",
    "masteryLevel": 70,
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
    "boardId": "board-030",
    "boardLine": "White Nakk → Fenrir → Cerberus",
    "masteryLevel": 69,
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
    "drops": [
      "Potion",
      "Wobblestopper",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-030",
    "boardLine": "White Nakk → Fenrir → Cerberus",
    "masteryLevel": 69,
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
    "boardId": "board-030",
    "boardLine": "White Nakk → Fenrir → Cerberus",
    "masteryLevel": 69,
    "imprismable": true,
    "location": "The Dragon Scars (secret area), Memento",
    "prismtunity": "Use fire, ice, and thunder attacks.",
    "mementoRequired": "Cerberus Memento (Dragon Scars Secret Area)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Light, Confuse, Sleep, Berserk",
    "drops": [
      "Mega Phoenix"
    ],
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
    "boardId": "board-031",
    "boardLine": "Black Nakk → Elefenrir",
    "masteryLevel": 63,
    "imprismable": true,
    "location": "The Watchplains, Valley Seven",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Elefenrir",
      "White Nakk"
    ],
    "weaknesses": "Ice, Water, Light, Poison, Confuse, Oblivion",
    "drops": [
      "Potion",
      "Eye Drops",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-031",
    "boardLine": "Black Nakk → Elefenrir",
    "masteryLevel": 63,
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
    "boardId": "board-032",
    "boardLine": "Babyhemoth → Behemoth → Behemonster",
    "masteryLevel": 70,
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
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-032",
    "boardLine": "Babyhemoth → Behemoth → Behemonster",
    "masteryLevel": 70,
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
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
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
    "boardId": "board-032",
    "boardLine": "Babyhemoth → Behemoth → Behemonster",
    "masteryLevel": 70,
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
    "drops": [
      "X-Potion",
      "Earth Spellstone"
    ],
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
    "boardId": "board-033",
    "boardLine": "Kuza Kit → Kuza Beast",
    "masteryLevel": 69,
    "imprismable": true,
    "location": "Big Bridge",
    "prismtunity": "Land a counterattack.",
    "transfigInto": [
      "Kuza Beast",
      "Babyhemoth"
    ],
    "weaknesses": "Earth, Dark, Berserk",
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-033",
    "boardLine": "Kuza Kit → Kuza Beast",
    "masteryLevel": 69,
    "imprismable": true,
    "location": "The Crystal Tower, Castle Exnine, The Coliseum",
    "prismtunity": "Land a counterattack.",
    "transfigInto": [
      "Kuza Kit"
    ],
    "drops": [
      "Lightning Spellstone"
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
    "boardId": "board-034",
    "boardLine": "Dark Behemoth (Standalone Board)",
    "masteryLevel": 47,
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
    "boardId": "board-035",
    "boardLine": "Moogle → Kupirate",
    "masteryLevel": 57,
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
    "drops": [
      "Potion",
      "Hi-Potion",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-035",
    "boardLine": "Moogle → Kupirate",
    "masteryLevel": 57,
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
    "drops": [
      "Phoenix Down",
      "Wobblestopper"
    ],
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
    "boardId": "board-036",
    "boardLine": "Kupicaroon (Standalone Board)",
    "masteryLevel": 35,
    "imprismable": true,
    "location": "Saronia Docks (secret area), Memento",
    "prismtunity": "Inflict berserk.",
    "mementoRequired": "Kupicaroon Memento (Saronia Docks Secret Ghost Ship)",
    "supportAbilities": [
      "Flutter"
    ],
    "drops": [
      "Phoenix Down"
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
    "boardId": "board-037",
    "boardLine": "Glow Moogle (Standalone Board)",
    "masteryLevel": 30,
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
    "boardId": "board-038",
    "boardLine": "Deathskull → Undead Princess",
    "masteryLevel": 70,
    "imprismable": true,
    "location": "Pyreglow Forest, Icicle Ridge, The Coliseum",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Undead Princess",
      "Mordskull"
    ],
    "weaknesses": "Fire, Wind, Light, Confuse, Sleep, Oblivion, Slow",
    "drops": [
      "Smelling Salts",
      "Wobblestopper",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-038",
    "boardLine": "Deathskull → Undead Princess",
    "masteryLevel": 70,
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
    "boardId": "board-039",
    "boardLine": "Mordskull (Standalone Board)",
    "masteryLevel": 53,
    "imprismable": true,
    "location": "The Train Graveyard",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Metalliskull",
      "Deathskull"
    ],
    "weaknesses": "Fire, Wind, Light, Confuse, Sleep, Oblivion, Slow",
    "drops": [
      "Hi-Ether",
      "Turbo Ether"
    ],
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
    "boardId": "board-040",
    "boardLine": "Metalliskull (Standalone Board)",
    "masteryLevel": 50,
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
    "boardId": "board-041",
    "boardLine": "Right Claw (Standalone Board)",
    "masteryLevel": 48,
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
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-042",
    "boardLine": "Left Claw (Standalone Board)",
    "masteryLevel": 50,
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
    "drops": [
      "Hi-Potion",
      "X-Potion",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-043",
    "boardLine": "Cockatrice → Valefor",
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
    "drops": [
      "Potion",
      "Phoenix Down",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-043",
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
    "boardId": "board-044",
    "boardLine": "Cocadrille → Nirvalefor",
    "masteryLevel": 66,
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
    "drops": [
      "Phoenix Down",
      "Smelling Salts",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-044",
    "boardLine": "Cocadrille → Nirvalefor",
    "masteryLevel": 66,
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
    "boardId": "board-045",
    "boardLine": "Dualizard → Trihyde → Tiamat",
    "masteryLevel": 70,
    "imprismable": true,
    "location": "Pyreglow Forest, Saronia Docks",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Trihyde",
      "Bihydra"
    ],
    "weaknesses": "Ice, Earth, Blind, Death",
    "drops": [
      "Potion",
      "Antidote",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-045",
    "boardLine": "Dualizard → Trihyde → Tiamat",
    "masteryLevel": 70,
    "imprismable": true,
    "location": "The Chainroad, The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "Tiamat",
      "Dualizard"
    ],
    "drops": [
      "Ice Spellstone"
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
    "boardId": "board-045",
    "boardLine": "Dualizard → Trihyde → Tiamat",
    "masteryLevel": 70,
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
    "boardId": "board-046",
    "boardLine": "Bihydra → Ghidra",
    "masteryLevel": 46,
    "imprismable": true,
    "location": "The Dragon Scars, Mako Reactor 0, The Coliseum",
    "prismtunity": "Once per battle: leave only this mirage standing.",
    "transfigInto": [
      "Ghidra",
      "Dualizard"
    ],
    "weaknesses": "Blind, Death",
    "drops": [
      "Hi-Potion",
      "Antidote",
      "Half Mega-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-046",
    "boardLine": "Bihydra → Ghidra",
    "masteryLevel": 46,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Bihydra"
    ],
    "drops": [
      "Remedy"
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
    "boardId": "board-047",
    "boardLine": "Nidhogg (Standalone Board)",
    "masteryLevel": 27,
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
    "boardId": "board-048",
    "boardLine": "Cactuar → Gigantuar",
    "masteryLevel": 67,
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
    "drops": [
      "Elixir",
      "Remedy"
    ],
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
    "boardId": "board-048",
    "boardLine": "Cactuar → Gigantuar",
    "masteryLevel": 67,
    "imprismable": true,
    "location": "Mako Reactor 0 (secret area), Memento",
    "prismtunity": "Land a critical hit.",
    "mementoRequired": "Gigantuar Memento (Mako Reactor 0 Secret Area)",
    "drops": [
      "Elixir",
      "Remedy+"
    ],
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
    "boardId": "board-049",
    "boardLine": "Cactrot → Gigantrot",
    "masteryLevel": 69,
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
    "drops": [
      "Elixir",
      "Remedy"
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
    "boardId": "board-049",
    "boardLine": "Cactrot → Gigantrot",
    "masteryLevel": 69,
    "imprismable": true,
    "location": "Mako Reactor 0 (secret area), Memento",
    "prismtunity": "Bestow haste on the mirage.",
    "mementoRequired": "Gigantrot Memento (Mako Reactor 0 Secret Area)",
    "drops": [
      "Elixir",
      "Remedy+"
    ],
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
    "boardId": "board-050",
    "boardLine": "Cactuar Johnny (Standalone Board)",
    "masteryLevel": 48,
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
    "boardId": "board-051",
    "boardLine": "Magic Pot → Mimic → Mimic Queen",
    "masteryLevel": 75,
    "imprismable": true,
    "location": "Big Bridge",
    "prismtunity": "Give the mirage an elixir.",
    "transfigInto": [
      "Mimic",
      "Magic Jar"
    ],
    "weaknesses": "Dark, Blind, Oblivion, Slow",
    "drops": [
      "Hi-Potion",
      "Elixir",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-051",
    "boardLine": "Magic Pot → Mimic → Mimic Queen",
    "masteryLevel": 75,
    "imprismable": true,
    "location": "Transfigure Magic Pot",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Mimic Queen",
      "Magic Pot"
    ],
    "weaknesses": "Blind, Oblivion, Slow",
    "drops": [
      "Elixir",
      "Lightning Marble",
      "Lightning Spellstone (Nightmare)"
    ],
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
    "boardId": "board-051",
    "boardLine": "Magic Pot → Mimic → Mimic Queen",
    "masteryLevel": 75,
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
    "boardId": "board-052",
    "boardLine": "Magic Jar → Mimic Jackpot",
    "masteryLevel": 69,
    "imprismable": true,
    "location": "Pyreglow Forest (secret area), Memento",
    "prismtunity": "Give the mirage an elixir.",
    "transfigInto": [
      "Mimic Jackpot"
    ],
    "mementoRequired": "Magic Jar Memento (Pyreglow Forest Secret Area)",
    "weaknesses": "Light, Dark, Blind, Oblivion, Slow",
    "drops": [
      "Elixir",
      "Megalixir"
    ],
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
    "boardId": "board-052",
    "boardLine": "Magic Jar → Mimic Jackpot",
    "masteryLevel": 69,
    "imprismable": true,
    "location": "Transfigure Magic Jar",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magic Jar"
    ],
    "weaknesses": "Blind, Oblivion, Slow",
    "drops": [
      "Hi-Ether",
      "Elixir",
      "Turbo Ether (Nightmare)"
    ],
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
    "boardId": "board-053",
    "boardLine": "Kobold Mimic (Standalone Board)",
    "masteryLevel": 50,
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
    "boardId": "board-054",
    "boardLine": "Quacho → Quacho Queen",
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
    "drops": [
      "Pick-Me-Up",
      "Wobblestopper",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-054",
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
    "boardId": "board-055",
    "boardLine": "Quachacho (Standalone Board)",
    "masteryLevel": 47,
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
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-056",
    "boardLine": "Baby Tonberry → Tonberry → Tonberry King",
    "masteryLevel": 72,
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
    "drops": [
      "Wobblestopper",
      "Remedy"
    ],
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
    "boardId": "board-056",
    "boardLine": "Baby Tonberry → Tonberry → Tonberry King",
    "masteryLevel": 72,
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
    "boardId": "board-056",
    "boardLine": "Baby Tonberry → Tonberry → Tonberry King",
    "masteryLevel": 72,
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
    "boardId": "board-057",
    "boardLine": "Baby Paleberry → Paleberry → Paleberry King",
    "masteryLevel": 73,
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
    "drops": [
      "Potion",
      "Wobblestopper",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-057",
    "boardLine": "Baby Paleberry → Paleberry → Paleberry King",
    "masteryLevel": 73,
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
    "drops": [
      "Remedy"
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
    "boardId": "board-057",
    "boardLine": "Baby Paleberry → Paleberry → Paleberry King",
    "masteryLevel": 73,
    "imprismable": true,
    "location": "The Chainroad (secret area), Memento",
    "prismtunity": "Land a critical hit.",
    "mementoRequired": "Paleberry King Memento (The Chainroad Secret Ascent)",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Dark, Confuse, Death",
    "drops": [
      "Ice Spellstone"
    ],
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
    "boardId": "board-058",
    "boardLine": "Red Bonnetberry (Standalone Board)",
    "masteryLevel": 48,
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
    "boardId": "board-059",
    "boardLine": "Werebat → Vampire → Vampire Prime",
    "masteryLevel": 71,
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
    "drops": [
      "Hi-Potion",
      "Turbo Ether",
      "Half Mega-Potion (Nightmare)",
      "Half Mega-Ether (Nightmare)"
    ],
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
    "boardId": "board-059",
    "boardLine": "Werebat → Vampire → Vampire Prime",
    "masteryLevel": 71,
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
    "drops": [
      "Remedy",
      "Remedy+"
    ],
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
    "boardId": "board-059",
    "boardLine": "Werebat → Vampire → Vampire Prime",
    "masteryLevel": 71,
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
    "boardId": "board-060",
    "boardLine": "Ice Bat → Demivampire",
    "masteryLevel": 66,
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
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-060",
    "boardLine": "Ice Bat → Demivampire",
    "masteryLevel": 66,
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
    "drops": [
      "X-Potion",
      "Solid Frigicite",
      "Ice Spellstone (Nightmare)"
    ],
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
    "boardId": "board-061",
    "boardLine": "Mini Flan → Flan → Flan Princess",
    "masteryLevel": 75,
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
    "drops": [
      "Ether",
      "Gold Hourglass",
      "Hi-Ether (Nightmare)",
      "Remedy+ (Nightmare)"
    ],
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
    "boardId": "board-061",
    "boardLine": "Mini Flan → Flan → Flan Princess",
    "masteryLevel": 75,
    "imprismable": true,
    "location": "The Windswept Mire",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Flan Princess",
      "Mini Flan"
    ],
    "weaknesses": "Thunder, Confuse, Death",
    "drops": [
      "Potion",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-061",
    "boardLine": "Mini Flan → Flan → Flan Princess",
    "masteryLevel": 75,
    "imprismable": true,
    "location": "The Windswept Mire (secret area), Memento",
    "prismtunity": "Face the mirage with only one party member.",
    "mementoRequired": "Flan Princess Memento (Windswept Mire Secret Area)",
    "weaknesses": "Water, Confuse, Sleep, Blind, Slow",
    "drops": [
      "Elixir"
    ],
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
    "boardId": "board-062",
    "boardLine": "Kaguya Flan (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-063",
    "boardLine": "Sharqual → Mega Sharqual → Bismarck",
    "masteryLevel": 71,
    "imprismable": true,
    "location": "Saronia Docks, The Sunken Temple, The Coliseum",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Mega Sharqual",
      "Nightsqual"
    ],
    "weaknesses": "Thunder, Wind, Sleep, Berserk",
    "drops": [
      "Hi-Potion",
      "Fish Scale",
      "Half Mega-Potion (Nightmare)",
      "Dragon Scale (Nightmare)"
    ],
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
    "boardId": "board-063",
    "boardLine": "Sharqual → Mega Sharqual → Bismarck",
    "masteryLevel": 71,
    "imprismable": true,
    "location": "The Low Seas, The Coliseum",
    "prismtunity": "Deal a lot of damage at once.",
    "transfigInto": [
      "Bismarck",
      "Sharqual"
    ],
    "drops": [
      "X-Potion",
      "Phoenix Pinion"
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
    "boardId": "board-063",
    "boardLine": "Sharqual → Mega Sharqual → Bismarck",
    "masteryLevel": 71,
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
    "boardId": "board-064",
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
    "drops": [
      "Hi-Potion",
      "Dragon Scale",
      "Half Mega-Potion (Nightmare)",
      "Water Spellstone (Nightmare)"
    ],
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
    "boardId": "board-064",
    "boardLine": "Nightsqual → Mega Nightsqual",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Sunken Temple",
    "prismtunity": "Bestow bravery on the mirage.",
    "transfigInto": [
      "Nightsqual"
    ],
    "drops": [
      "X-Potion"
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
    "boardId": "board-065",
    "boardLine": "Sea Snake → Leviathan",
    "masteryLevel": 64,
    "imprismable": true,
    "location": "The Low Seas, The Sunken Temple",
    "prismtunity": "Use water attacks.",
    "transfigInto": [
      "Leviathan",
      "Sea Serpent"
    ],
    "weaknesses": "Thunder, Confuse, Oblivion",
    "drops": [
      "Ether",
      "Dragon Scale",
      "Hi-Ether (Nightmare)",
      "Water Spellstone (Nightmare)"
    ],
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
    "boardId": "board-065",
    "boardLine": "Sea Snake → Leviathan",
    "masteryLevel": 64,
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
    "boardId": "board-066",
    "boardLine": "Sea Serpent → Elasmos",
    "masteryLevel": 67,
    "imprismable": true,
    "location": "The Sunken Temple",
    "prismtunity": "Use water attacks.",
    "transfigInto": [
      "Elasmos",
      "Sea Snake"
    ],
    "weaknesses": "Thunder, Poison, Blind, Oblivion",
    "drops": [
      "Ether",
      "Dragon Scale",
      "Turbo Ether (Nightmare)",
      "Water Spellstone (Nightmare)"
    ],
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
    "boardId": "board-066",
    "boardLine": "Sea Serpent → Elasmos",
    "masteryLevel": 67,
    "imprismable": true,
    "location": "Castle Exnine (secret area), Memento",
    "prismtunity": "Deal a lot of damage at once.",
    "mementoRequired": "Elasmos Memento (Castle Exnine Secret Ordeal)",
    "weaknesses": "Ice, Confuse",
    "drops": [
      "Remedy",
      "Water Spellstone"
    ],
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
    "boardId": "board-067",
    "boardLine": "Minimantoise → Adamantoise",
    "masteryLevel": 66,
    "imprismable": true,
    "location": "The Low Seas, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Adamantoise",
      "Flammantoise"
    ],
    "weaknesses": "Ice, Thunder, Sleep, Blind, Oblivion",
    "drops": [
      "Phoenix Down"
    ],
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
    "boardId": "board-067",
    "boardLine": "Minimantoise → Adamantoise",
    "masteryLevel": 66,
    "imprismable": true,
    "location": "The Low Seas, The Coliseum, EX Dungeon A, Memento",
    "prismtunity": "Inflict defense ↓.",
    "mementoRequired": "Adamantoise Memento (Treasure Island, Ahoy!)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Ice, Thunder, Wind, Dark, Sleep, Blind, Oblivion",
    "drops": [
      "Phoenix Down"
    ],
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
    "boardId": "board-068",
    "boardLine": "Flammantoise (Standalone Board)",
    "masteryLevel": 50,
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
    "drops": [
      "Potion",
      "Protect Stone",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-069",
    "boardLine": "Spark Dragon → Red Dragon",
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
    "drops": [
      "Wobblestopper",
      "Lightning Marble",
      "Lightning Spellstone (Nightmare)"
    ],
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
    "boardId": "board-069",
    "boardLine": "Spark Dragon → Red Dragon",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Dragon Scars, Valley Seven, The Coliseum",
    "prismtunity": "Land a critical hit.",
    "transfigInto": [
      "Spark Dragon"
    ],
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Ice, Water, Confuse, Sleep",
    "drops": [
      "Hi-Potion",
      "Phoenix Down",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-070",
    "boardLine": "Mist Dragon → Holy Dragon",
    "masteryLevel": 70,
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
    "drops": [
      "Healing Spring"
    ],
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
    "boardId": "board-070",
    "boardLine": "Mist Dragon → Holy Dragon",
    "masteryLevel": 70,
    "imprismable": true,
    "location": "Icicle Ridge (secret area), Memento",
    "prismtunity": "Use light attacks.",
    "mementoRequired": "Holy Dragon Memento (Icicle Ridge Secret Area)",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Dark, Confuse, Death",
    "drops": [
      "Phoenix Pinion"
    ],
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
    "boardId": "board-071",
    "boardLine": "Sky Dragon (Standalone Board)",
    "masteryLevel": 50,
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
    "boardId": "board-072",
    "boardLine": "Bombino → Bomb → King Bomb",
    "masteryLevel": 67,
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
    "drops": [
      "Bomb Fragment",
      "Bomb Core (Nightmare)",
      "Fire Spellstone (Nightmare)"
    ],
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
    "boardId": "board-072",
    "boardLine": "Bombino → Bomb → King Bomb",
    "masteryLevel": 67,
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
    "drops": [
      "Bomb Fragment",
      "Bomb Core (Nightmare)",
      "Fire Spellstone (Nightmare)"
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
    "boardId": "board-072",
    "boardLine": "Bombino → Bomb → King Bomb",
    "masteryLevel": 67,
    "imprismable": true,
    "location": "The Coliseum, Memento",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "mementoRequired": "King Bomb Memento (Valley Seven / Coliseum)",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Water, Confuse, Berserk, Death",
    "drops": [
      "Mega Phoenix"
    ],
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
    "boardId": "board-073",
    "boardLine": "Phoenix (Standalone Board)",
    "masteryLevel": 52,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Valley Seven (secret area)",
    "prismtunity": "Restore a lot of the mirage's HP at once.",
    "supportAbilities": [
      "Sizzle",
      "Flutter"
    ],
    "weaknesses": "Water, Dark, Poison, Sleep, Blind, Slow",
    "drops": [
      "Mega Phoenix"
    ],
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
    "boardId": "board-074",
    "boardLine": "Iris (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-075",
    "boardLine": "Water Toad → Lucky Toad",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "The Windswept Mire, The Coliseum",
    "prismtunity": "Inflict berserk.",
    "transfigInto": [
      "Lucky Toad",
      "Wind Toad"
    ],
    "weaknesses": "Ice, Thunder, Sleep, Death",
    "drops": [
      "Smelling Salts",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-075",
    "boardLine": "Water Toad → Lucky Toad",
    "masteryLevel": 60,
    "imprismable": true,
    "location": "The Chainroad, The Coliseum",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Water Toad"
    ],
    "weaknesses": "Light, Sleep, Oblivion",
    "drops": [
      "Remedy",
      "Remedy+"
    ],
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
    "boardId": "board-076",
    "boardLine": "Wind Toad (Standalone Board)",
    "masteryLevel": 48,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Inflict oblivion.",
    "transfigInto": [
      "Water Toad"
    ],
    "weaknesses": "Ice, Sleep, Death",
    "drops": [
      "Smelling Salts",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-077",
    "boardLine": "Manticore → Sphinx",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Chainroad",
    "prismtunity": "Inflict poison.",
    "transfigInto": [
      "Sphinx",
      "Sandicore"
    ],
    "weaknesses": "Water, Oblivion",
    "drops": [
      "Remedy"
    ],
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
    "boardId": "board-077",
    "boardLine": "Manticore → Sphinx",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands (secret area), Memento",
    "prismtunity": "Deal a lot of damage at once.",
    "mementoRequired": "Sphinx Memento (Phantom Sands Secret Area)",
    "weaknesses": "Water, Dark, Sleep, Oblivion",
    "drops": [
      "Phoenix Down"
    ],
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
    "boardId": "board-078",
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
    "drops": [
      "Antidote",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-078",
    "boardLine": "Sandicore → Memecoleous",
    "masteryLevel": 65,
    "imprismable": true,
    "location": "The Phantom Sands",
    "prismtunity": "Inflict poison.",
    "transfigInto": [
      "Sandicore"
    ],
    "weaknesses": "Wind, Water, Sleep, Oblivion",
    "drops": [
      "Hi-Potion",
      "Eye Drops",
      "Half Mega-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-079",
    "boardLine": "Sand Worm (Standalone Board)",
    "masteryLevel": 51,
    "imprismable": true,
    "location": "The Phantom Sands, The Crystal Tower, The Coliseum",
    "prismtunity": "Land a counterattack.",
    "transfigInto": [
      "Sea Worm"
    ],
    "weaknesses": "Ice, Wind, Water, Oblivion, Death",
    "drops": [
      "Gaia Drum",
      "Earth Hammer",
      "Earth Spellstone (Nightmare)"
    ],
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
    "boardId": "board-080",
    "boardLine": "Sea Worm (Standalone Board)",
    "masteryLevel": 52,
    "imprismable": true,
    "location": "The Sunken Temple, The Crystal Tower",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Sand Worm"
    ],
    "weaknesses": "Thunder, Oblivion, Death",
    "drops": [
      "Tranquilizer",
      "Water Spellstone"
    ],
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
    "boardId": "board-081",
    "boardLine": "Searcher → Magitek Armor → Death Machine",
    "masteryLevel": 67,
    "imprismable": true,
    "location": "Underground Prison, Mako Reactor 0, The Coliseum",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Magitek Armor",
      "Security Eye",
      "Death Searcher"
    ],
    "weaknesses": "Thunder, Water",
    "drops": [
      "Hi-Potion",
      "Electro Marble",
      "Half Mega-Potion (Nightmare)",
      "Lightning Marble (Nightmare)"
    ],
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
    "boardId": "board-081",
    "boardLine": "Searcher → Magitek Armor → Death Machine",
    "masteryLevel": 67,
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
    "drops": [
      "Potion",
      "Hi-Potion",
      "Half Mega-Potion (Nightmare)"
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
    "boardId": "board-081",
    "boardLine": "Searcher → Magitek Armor → Death Machine",
    "masteryLevel": 67,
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
    "drops": [
      "Hi-Potion",
      "Lightning Marble",
      "Half Mega-Potion (Nightmare)",
      "Lightning Spellstone (Nightmare)"
    ],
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
    "boardId": "board-082",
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
    "drops": [
      "Lightning Marble",
      "Lightning Spellstone (Nightmare)"
    ],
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
    "boardId": "board-082",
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
    "drops": [
      "Turbo Ether",
      "Half Mega-Ether (Nightmare)"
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
    "boardId": "board-082",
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
    "boardId": "board-083",
    "boardLine": "Death Searcher (Standalone Board)",
    "masteryLevel": 30,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Reflect magic back.",
    "transfigInto": [
      "Searcher"
    ],
    "weaknesses": "Thunder, Water, Poison, Sleep",
    "drops": [
      "Earth Spellstone"
    ],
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
    "boardId": "board-084",
    "boardLine": "Magitek Armor P (Standalone Board)",
    "masteryLevel": 52,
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
    "boardId": "board-085",
    "boardLine": "Crimson Armor (Standalone Board)",
    "masteryLevel": 29,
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
    "boardId": "board-086",
    "boardLine": "Imp → Diabolos",
    "masteryLevel": 66,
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
    "drops": [
      "Phoenix Down",
      "Tranquilizer"
    ],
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
    "boardId": "board-086",
    "boardLine": "Imp → Diabolos",
    "masteryLevel": 66,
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
    "boardId": "board-087",
    "boardLine": "Garchimacera (Standalone Board)",
    "masteryLevel": 50,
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
    "drops": [
      "Tranquilizer",
      "Remedy",
      "Remedy+ (Nightmare)"
    ],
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
    "boardId": "board-088",
    "boardLine": "Brothertaur → Minotaur",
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
    "drops": [
      "Wobblestopper"
    ],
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
    "boardId": "board-088",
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
    "drops": [
      "Earth Spellstone",
      "Earth Hammer (Nightmare)"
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
    "boardId": "board-089",
    "boardLine": "Sistertaur → Asterius",
    "masteryLevel": 66,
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
    "drops": [
      "Hi-Potion",
      "Wobblestopper",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-089",
    "boardLine": "Sistertaur → Asterius",
    "masteryLevel": 66,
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
    "boardId": "board-090",
    "boardLine": "Gilgamesh (Standalone Board)",
    "masteryLevel": 52,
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
    "boardId": "board-091",
    "boardLine": "Unicorn → Odin",
    "masteryLevel": 64,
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
    "drops": [
      "Remedy+",
      "Healing Spring"
    ],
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
    "boardId": "board-091",
    "boardLine": "Unicorn → Odin",
    "masteryLevel": 64,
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
    "boardId": "board-092",
    "boardLine": "Nightmare (Standalone Board)",
    "masteryLevel": 50,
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
    "boardId": "board-093",
    "boardLine": "Mindflayer → Kraken → Ultros",
    "masteryLevel": 71,
    "imprismable": true,
    "location": "The Crystal Tower",
    "prismtunity": "Reflect magic back.",
    "transfigInto": [
      "Kraken",
      "Ultros",
      "Squidraken"
    ],
    "weaknesses": "Fire, Thunder, Blind, Death",
    "drops": [
      "Smelling Salts",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-093",
    "boardLine": "Mindflayer → Kraken → Ultros",
    "masteryLevel": 71,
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
    "boardId": "board-093",
    "boardLine": "Mindflayer → Kraken → Ultros",
    "masteryLevel": 71,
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
    "boardId": "board-094",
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
    "drops": [
      "Dragon Scale",
      "Star Curtain",
      "Water Spellstone (Nightmare)"
    ],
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
    "boardId": "board-094",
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
    "boardId": "board-095",
    "boardLine": "Titan → Maduin",
    "masteryLevel": 68,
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
    "drops": [
      "Earth Spellstone"
    ],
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
    "boardId": "board-095",
    "boardLine": "Titan → Maduin",
    "masteryLevel": 68,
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
    "boardId": "board-096",
    "boardLine": "Iron Muscles (Standalone Board)",
    "masteryLevel": 50,
    "imprismable": true,
    "location": "Memento",
    "prismtunity": "Inflict defense ↓.",
    "mementoRequired": "Iron Muscles Memento (For Friends or Vengeance)",
    "supportAbilities": [
      "Smash"
    ],
    "weaknesses": "Blind, Oblivion",
    "drops": [
      "X-Potion"
    ],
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
    "boardId": "board-097",
    "boardLine": "Magna Roader (Purple) (Standalone Board)",
    "masteryLevel": 52,
    "imprismable": true,
    "location": "The Chainroad, Castle Exnine",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magna Roader (Yellow)",
      "Magna Roader (Red)"
    ],
    "weaknesses": "Ice, Confuse, Berserk",
    "drops": [
      "Haste Stone"
    ],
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
    "boardId": "board-098",
    "boardLine": "Magna Roader (Yellow) (Standalone Board)",
    "masteryLevel": 50,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magna Roader (Purple)",
      "Magna Roader (Red)"
    ],
    "weaknesses": "Fire, Confuse, Berserk",
    "drops": [
      "Haste Stone"
    ],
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
    "boardId": "board-099",
    "boardLine": "Magna Roader (Red) (Standalone Board)",
    "masteryLevel": 48,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Once per battle: reduce the mirage's HP.",
    "transfigInto": [
      "Magna Roader (Purple)",
      "Magna Roader (Yellow)"
    ],
    "weaknesses": "Ice, Water, Confuse, Berserk",
    "drops": [
      "Haste Stone"
    ],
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
    "boardId": "board-100",
    "boardLine": "Entom Guard → Omega",
    "masteryLevel": 68,
    "imprismable": true,
    "location": "Castle Exnine",
    "prismtunity": "Use fire attacks.",
    "transfigInto": [
      "Omega",
      "Entom Soldier",
      "Elite Entom"
    ],
    "weaknesses": "Thunder, Water, Berserk",
    "drops": [
      "Mega-Ether",
      "Wobblestopper"
    ],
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
    "boardId": "board-100",
    "boardLine": "Entom Guard → Omega",
    "masteryLevel": 68,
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
    "boardId": "board-101",
    "boardLine": "Entom Soldier → Omega Bane",
    "masteryLevel": 69,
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
    "boardId": "board-101",
    "boardLine": "Entom Soldier → Omega Bane",
    "masteryLevel": 69,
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
    "boardId": "board-102",
    "boardLine": "Elite Entom (Standalone Board)",
    "masteryLevel": 35,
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
    "boardId": "board-103",
    "boardLine": "Ultima Weapon (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-104",
    "boardLine": "Einhänder (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-105",
    "boardLine": "Astraea (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-106",
    "boardLine": "XG (Standalone Board)",
    "masteryLevel": 60,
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
    "boardId": "board-107",
    "boardLine": "Omega God (Standalone Board)",
    "masteryLevel": 35,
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
    "boardId": "board-108",
    "boardLine": "Ifrit★ (Standalone Board)",
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use fire attacks.",
    "supportAbilities": [
      "Sizzle"
    ],
    "weaknesses": "Ice, Water, Berserk",
    "drops": [
      "Mega Phoenix"
    ],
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
    "boardId": "board-109",
    "boardLine": "Shiva★ (Standalone Board)",
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Use ice attacks.",
    "supportAbilities": [
      "Chill"
    ],
    "weaknesses": "Fire, Dark, Slow",
    "drops": [
      "Mega Phoenix"
    ],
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
    "boardId": "board-110",
    "boardLine": "Ramuh★ (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-111",
    "boardLine": "Leviathan★ (Standalone Board)",
    "masteryLevel": 57,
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
    "boardId": "board-112",
    "boardLine": "Bahamut★ (Standalone Board)",
    "masteryLevel": 60,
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
    "boardId": "board-113",
    "boardLine": "Odin★ (Standalone Board)",
    "masteryLevel": 60,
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
    "boardId": "board-114",
    "boardLine": "Diabolos★ (Standalone Board)",
    "masteryLevel": 57,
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
    "boardId": "board-115",
    "boardLine": "Master Moogle (Standalone Board)",
    "masteryLevel": 54,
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
    "boardId": "board-116",
    "boardLine": "Master Cactuar (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-117",
    "boardLine": "Master Tonberry (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-118",
    "boardLine": "Mecha Chocobo★ (Standalone Board)",
    "masteryLevel": 54,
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
    "boardId": "board-119",
    "boardLine": "Boko (Standalone Board)",
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Give the mirage gysahl greens.",
    "supportAbilities": [
      "Joyride"
    ],
    "weaknesses": "Ice, Dark, Berserk, Death",
    "drops": [
      "Gysahl Greens"
    ],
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
    "boardId": "board-120",
    "boardLine": "Ifreeta★ (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-121",
    "boardLine": "Shivalry★ (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-122",
    "boardLine": "Ramewl★ (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-123",
    "boardLine": "Quacho Queen★ (Standalone Board)",
    "masteryLevel": 58,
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
    "boardId": "board-124",
    "boardLine": "Miney (Standalone Board)",
    "masteryLevel": 52,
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
    "boardId": "board-125",
    "boardLine": "Mo (Standalone Board)",
    "masteryLevel": 52,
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
    "boardId": "board-126",
    "boardLine": "Princess Goblin★ (Standalone Board)",
    "masteryLevel": 55,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Cornelia Region",
    "prismtunity": "Inflict blindness.",
    "weaknesses": "Ice, Wind, Water, Light, Poison, Confuse, Berserk",
    "drops": [
      "Turbo Ether",
      "Half Mega-Ether (Nightmare)"
    ],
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
    "boardId": "board-127",
    "boardLine": "Ultros★ (Standalone Board)",
    "masteryLevel": 54,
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
    "boardId": "board-128",
    "boardLine": "Undead Princess★ (Standalone Board)",
    "masteryLevel": 53,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Ice Region",
    "prismtunity": "Use light attacks.",
    "weaknesses": "Fire, Wind, Light, Confuse, Sleep, Oblivion, Slow",
    "drops": [
      "Mega Phoenix"
    ],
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
    "drops": [
      "Mega Phoenix"
    ],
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
    "drops": [
      "Elixir"
    ],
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
    "drops": [
      "Mega Phoenix"
    ],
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
    "drops": [
      "Mega Phoenix"
    ],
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
    "drops": [
      "Mega Phoenix"
    ],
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
    "drops": [
      "Phoenix Down"
    ],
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
    "drops": [
      "Mega Phoenix"
    ],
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
    "boardId": "board-129",
    "boardLine": "Mecha Choco (Standalone Board)",
    "masteryLevel": 52,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Airship Murkrift, The Coliseum",
    "prismtunity": "Use fire attacks.",
    "supportAbilities": [
      "Zap",
      "Joyride"
    ],
    "weaknesses": "Thunder, Water, Berserk, Death",
    "drops": [
      "Half Mega-Potion",
      "Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-130",
    "boardLine": "Ponini (Standalone Board)",
    "masteryLevel": 50,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Ice Region, The Coliseum",
    "prismtunity": "Land a critical hit.",
    "supportAbilities": [
      "Joyride"
    ],
    "weaknesses": "Thunder, Dark, Poison, Blind, Slow",
    "drops": [
      "Wobblestopper",
      "Remedy",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-131",
    "boardLine": "Dramut (Standalone Board)",
    "masteryLevel": 48,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Rainbow Shore, The Coliseum",
    "prismtunity": "Use fire, ice, and thunder attacks.",
    "supportAbilities": [
      "Flutter"
    ],
    "weaknesses": "Wind, Water, Earth, Light, Berserk, Slow",
    "drops": [
      "Bomb Core",
      "Fire Spellstone (Nightmare)"
    ],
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
    "boardId": "board-132",
    "boardLine": "Sylphine (Standalone Board)",
    "masteryLevel": 53,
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
    "drops": [
      "Potion",
      "Smelling Salts",
      "Hi-Potion (Nightmare)",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-133",
    "boardLine": "Devil Wolf (Standalone Board)",
    "masteryLevel": 53,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Big Bridge, The Coliseum",
    "prismtunity": "Inflict berserk",
    "weaknesses": "Ice, Water, Light, Poison, Confuse, Oblivion",
    "drops": [
      "Haste Stone",
      "Water Spellstone (Nightmare)"
    ],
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
    "boardId": "board-134",
    "boardLine": "Lesser Coeurl → Moomba → Coeurl",
    "masteryLevel": 70,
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
    "drops": [
      "Gold Hourglass",
      "Remedy (Nightmare)"
    ],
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
    "boardId": "board-134",
    "boardLine": "Lesser Coeurl → Moomba → Coeurl",
    "masteryLevel": 70,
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
    "drops": [
      "Hi-Potion",
      "Pick-Me-Up",
      "Half Mega-Potion (Nightmare)",
      "Turbo Ether (Nightmare)"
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
    "boardId": "board-134",
    "boardLine": "Lesser Coeurl → Moomba → Coeurl",
    "masteryLevel": 70,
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
    "boardId": "board-135",
    "boardLine": "Daigoro → Gamit → Yojimbo",
    "masteryLevel": 71,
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
    "drops": [
      "Potion",
      "Hi-Potion (Nightmare)"
    ],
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
    "boardId": "board-135",
    "boardLine": "Daigoro → Gamit → Yojimbo",
    "masteryLevel": 71,
    "imprismable": true,
    "location": "Hidden Dungeon",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Yojimbo",
      "Daigoro"
    ],
    "drops": [
      "Hi-Potion",
      "Half Mega-Potion (Nightmare)"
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
    "boardId": "board-135",
    "boardLine": "Daigoro → Gamit → Yojimbo",
    "masteryLevel": 71,
    "imprismable": true,
    "location": "Hidden Dungeon",
    "prismtunity": "Use physical attacks.",
    "transfigInto": [
      "Gamit"
    ],
    "supportAbilities": [
      "Joyride"
    ],
    "drops": [
      "Remedy",
      "Remedy+ (Nightmare)"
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
    "boardId": "board-136",
    "boardLine": "Marilith (Standalone Prismarium Board)",
    "masteryLevel": 55,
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
    "boardId": "board-137",
    "boardLine": "Lich (Standalone Prismarium Board)",
    "masteryLevel": 55,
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
    "boardId": "board-138",
    "boardLine": "Largebuncle (Standalone Board)",
    "masteryLevel": 54,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "Library of the Ancients, The Coliseum",
    "prismtunity": "Inflict oblivion.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Dark, Poison, Blind, Oblivion, Berserk",
    "drops": [
      "Half Mega-Ether",
      "Star Curtain",
      "Half Mega-Potion (Nightmare)"
    ],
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
    "boardId": "board-139",
    "boardLine": "Syldra★ (Standalone Board)",
    "masteryLevel": 55,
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
    "boardId": "board-140",
    "boardLine": "Shiva-Ixion (Standalone Board)",
    "masteryLevel": 56,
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
    "boardId": "board-141",
    "boardLine": "Garland (Standalone Prismarium Board)",
    "masteryLevel": 55,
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
    "boardId": "board-142",
    "boardLine": "Mel (Standalone Board)",
    "masteryLevel": 50,
    "isSuiGeneris": true,
    "imprismable": true,
    "location": "The Coliseum",
    "prismtunity": "Restore the Mirage's HP.",
    "supportAbilities": [
      "Stroll"
    ],
    "weaknesses": "Earth, Light, Confuse, Sleep, Blind, Berserk",
    "drops": [
      "Potion",
      "Wobblestopper",
      "Hi-Potion (Nightmare)"
    ],
    "notes": "Mel is to the right of the Coliseum desk. Speak to Mel to the right of the Coliseum counter to initiate the battle; heal Mel with Potions to trigger the Prismtunity.",
    "tags": [
      "maxima"
    ]
  }
];
