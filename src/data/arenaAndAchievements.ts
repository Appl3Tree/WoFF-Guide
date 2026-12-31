import type {
  AchievementEntry,
  ChampionEntry,
  ColiseumBoutEntry,
  MinigameEntry,
} from '../types/guide';

export interface DlcMedalNote {
  id: string;
  name: string;
  gameOrigin: string;
  ability: string;
  availability: string;
}

export const CHAMPIONS: ChampionEntry[] = [
  {
    "id": "champ-01",
    "number": 1,
    "name": "Warrior of Light",
    "gameOrigin": "Final Fantasy",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Oversoul — Defense-ignoring single-target physical hit + party Defense ↑",
    "medalGaugeCost": 1,
    "medalUnlock": "Meet the Girl Who Forgot Her Name (Chapter 5) · 2 Arma Gems",
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Shining Wave",
    "jewelPassiveAbility": "Enhanced Light",
    "jewelUnlock": "Defeat Mega Red Dragon in The Dragon Scars (Chapter 10) · 2 Arma Gems",
    "notes": "Use Warrior of Light’s Champion Medal to land the finishing blow on Princess Goblin★ in 'Where Art Thou, Smoochy-Poo?' for the 'Love Tap' trophy. Battle BGM: 'Battle' (FFI).",
    "tags": [
      "base",
      "maxima",
      "watchpoint"
    ]
  },
  {
    "id": "champ-02",
    "number": 2,
    "name": "Refia",
    "gameOrigin": "Final Fantasy III",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Healing Light — Restores party HP and cures all status ailments",
    "medalGaugeCost": 1,
    "medalUnlock": "Begin Chapter 8 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "—",
    "jewelPassiveAbility": "Refia’s Support, Enhanced Cure",
    "jewelUnlock": "Defeat Mega Red Dragon in The Dragon Scars (Chapter 10) · 2 Arma Gems",
    "notes": "Reliable 1-star panic heal throughout the story. Battle BGM: 'Battle 1' (FFIII).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-03",
    "number": 3,
    "name": "Tifa",
    "gameOrigin": "Final Fantasy VII",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Final Heaven — Defense-ignoring physical strike + party Strength ↑",
    "medalGaugeCost": 1,
    "medalUnlock": "Complete Chapter 10 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Beat Rush",
    "jewelPassiveAbility": "Strength++",
    "jewelUnlock": "Defeat Mega Red Dragon in The Dragon Scars (Chapter 10) · 2 Arma Gems",
    "notes": "Strong early Strength++ Avatar Change option for Reynn. Battle BGM: 'Let the Battles Begin!' (FFVII).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-04",
    "number": 4,
    "name": "Snow",
    "gameOrigin": "Final Fantasy XIII",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Sovereign Fist — All-enemy Ice magic + party Defense ↑",
    "medalGaugeCost": 1,
    "medalUnlock": "Complete Chapter 12 · 2 Arma Gems",
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Froststrike",
    "jewelPassiveAbility": "Enhanced Ice",
    "jewelUnlock": "Defeat Golden Flan in The Windswept Mire (Chapter 12) · 2 Arma Gems",
    "notes": "Great Ice-weak wave sweeper and solid Lann Jewel for Castle Exnine’s Ice Puzzle Switch / Elasmos. Battle BGM: 'Blinded by Light' (FFXIII).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-05",
    "number": 5,
    "name": "Lightning",
    "gameOrigin": "Final Fantasy XIII",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Gestalt Drive — Heavy defense-ignoring physical burst + party Strength ↑",
    "medalGaugeCost": 2,
    "medalUnlock": "Complete Chapter 13 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Flourish of Steel",
    "jewelPassiveAbility": "Enhanced Thunder",
    "jewelUnlock": "Defeat the three Sand Worms in The Phantom Sands (Chapter 13) · 2 Arma Gems",
    "notes": "Pairs nicely with Ramuh★ / Zapt Thunder setups for Coliseum Time Attacks. Battle BGM: 'Blinded by Light' (FFXIII).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-06",
    "number": 6,
    "name": "Squall",
    "gameOrigin": "Final Fantasy VIII",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Lion Heart — Defense-ignoring physical hit + party Accuracy ↑",
    "medalGaugeCost": 1,
    "medalUnlock": "Complete Chapter 14 · 2 Arma Gems",
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Rough Divide",
    "jewelPassiveAbility": "Critical AP Hike",
    "jewelUnlock": "Defeat Death Machine in the Underground Prison (Chapter 14) · 2 Arma Gems",
    "notes": "Accuracy ↑ helps against high-evasion Cactuar and Time Attack stacks. Battle BGM: 'Don’t Be Afraid' (FFVIII).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-07",
    "number": 7,
    "name": "Shelke",
    "gameOrigin": "Dirge of Cerberus: Final Fantasy VII",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Countertek — Heals party, removes ally debuffs, and dispels enemy buffs",
    "medalGaugeCost": 1,
    "medalUnlock": "Complete Chapter 15 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Dispel",
    "jewelPassiveAbility": "SND",
    "jewelUnlock": "Obtain the Key of Earth in Figaro Castle (Chapter 14/15) · 2 Arma Gems",
    "notes": "Built-in Dispel on Reynn frees a Mirajewel slot during buff-heavy postgame fights. Battle BGM: 'Fighting' / Dirge arrangement.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-08",
    "number": 8,
    "name": "Bartz",
    "gameOrigin": "Final Fantasy V",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Clash on Big Bridge — Heavy defense-ignoring physical hit + party Accuracy ↑ & Evasion ↑",
    "medalGaugeCost": 2,
    "medalUnlock": "Complete Chapter 16 · 2 Arma Gems",
    "jewelTwin": "Lann",
    "jewelActiveAbility": "—",
    "jewelPassiveAbility": "Mimic, Element Absorber",
    "jewelUnlock": "Defeat Gilgamesh on Big Bridge (Chapter 16) · 2 Arma Gems",
    "notes": "Mimic + Element Absorber makes Bartz one of Lann’s highest-utility Jewels. Battle BGM: 'Battle at the Big Bridge' (FFV).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-09",
    "number": 9,
    "name": "Cloud",
    "gameOrigin": "Final Fantasy VII",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Omnislash — High-multiplier defense-ignoring strike + party Strength ↑",
    "medalGaugeCost": 2,
    "medalUnlock": "Complete Chapter 17 · 2 Arma Gems",
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Slayer",
    "jewelPassiveAbility": "Strength++",
    "jewelUnlock": "Defeat Vampire Prime in The Train Graveyard (Chapter 17) · 2 Arma Gems",
    "notes": "Top physical burst Jewel for Lann. Battle BGM: 'Fight On!' (FFVII).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-10",
    "number": 10,
    "name": "Celes",
    "gameOrigin": "Final Fantasy VI",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Runic — Ice magic + Oblivion on one foe + restores AP to all allies",
    "medalGaugeCost": 2,
    "medalUnlock": "Complete Chapter 17 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Spinning Edge",
    "jewelPassiveAbility": "Cornered Beast",
    "jewelUnlock": "Defeat Vampire Prime in The Train Graveyard (Chapter 17) · 2 Arma Gems",
    "notes": "Runic’s party AP restore keeps XL Mega Mirage summons flowing in long battles. Battle BGM: 'The Decisive Battle' (FFVI).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-11",
    "number": 11,
    "name": "Tidus",
    "gameOrigin": "Final Fantasy X",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Blitz Ace — Defense-ignoring strike + party Evasion ↑",
    "medalGaugeCost": 1,
    "medalUnlock": "Complete Chapter 18 · 2 Arma Gems",
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Spiral Cut",
    "jewelPassiveAbility": "Enhanced Water",
    "jewelUnlock": "Open the path to Nonary Region with the Four Keys of Prophecy (Chapter 19) · 2 Arma Gems",
    "notes": "Battle BGM: 'Battle Theme' (FFX).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-12",
    "number": 12,
    "name": "Shantotto",
    "gameOrigin": "Final Fantasy XI",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Magic Burst! — Defense-ignoring magical nuke + party Magic ↑",
    "medalGaugeCost": 1,
    "medalUnlock": "Complete Chapter 18 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "—",
    "jewelPassiveAbility": "Manafont, Strategic AP Hike",
    "jewelUnlock": "Open the path to Nonary Region with the Four Keys of Prophecy (Chapter 19) · 2 Arma Gems",
    "notes": "Premier caster Jewel for Reynn thanks to Manafont + Strategic AP Hike. Battle BGM: 'Awakening' / FFXI battle theme.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-13",
    "number": 13,
    "name": "Yuna",
    "gameOrigin": "Final Fantasy X",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Sending — Revives KO’d allies and fully restores party HP",
    "medalGaugeCost": 1,
    "medalUnlock": "Unlock the Airship in Chapter 20 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Cheer",
    "jewelPassiveAbility": "Enhanced Cure",
    "jewelUnlock": "Speak with Hauyn in Balamb Garden for the first time (Chapter 20) · 2 Arma Gems",
    "notes": "Best 1-star emergency full-revive Medal for endgame bosses. Battle BGM: 'A Fleeting Dream' / FFX arrangement.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-14",
    "number": 14,
    "name": "Terra",
    "gameOrigin": "Final Fantasy VI",
    "release": "Base",
    "hasBaseMedal": true,
    "medalAbility": "Magitek Laser — Defense-ignoring magic blast + party Magic ↑",
    "medalGaugeCost": 1,
    "medalUnlock": "Unlock the Airship in Chapter 20 · 2 Arma Gems",
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Riot Blade",
    "jewelPassiveAbility": "SOS Magic Boost",
    "jewelUnlock": "Speak with Hauyn in Balamb Garden for the first time (Chapter 20) · 2 Arma Gems",
    "notes": "Purchasing all 14 Base Medals (28 Arma Gems total) unlocks 'Canon Fodder'. Battle BGM: 'Terra’s Theme' / 'Battle' (FFVI).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "champ-15",
    "number": 15,
    "name": "Cecil",
    "gameOrigin": "Final Fantasy IV",
    "release": "Maxima",
    "hasBaseMedal": false,
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Guard",
    "jewelPassiveAbility": "SOS Regen",
    "jewelUnlock": "Clear Maxima Intervention Quest 'Bloom in the Moonlight' (Post-True Ending) · 2 Arma Gems",
    "notes": "Maxima-exclusive Champion Jewel (no Base Medal). Battle BGM: 'Battle 1' (FFIV).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "champ-16",
    "number": 16,
    "name": "Zack",
    "gameOrigin": "Crisis Core: Final Fantasy VII",
    "release": "Maxima",
    "hasBaseMedal": false,
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Slash Flurry",
    "jewelPassiveAbility": "Strength++",
    "jewelUnlock": "Clear Maxima Intervention Quest 'SOLDIER Honor' (after Bloom in the Moonlight) · 2 Arma Gems",
    "notes": "Maxima-exclusive Champion Jewel (no Base Medal). Battle BGM: 'The Price of Freedom' / Crisis Core battle theme.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "champ-17",
    "number": 17,
    "name": "Serah",
    "gameOrigin": "Final Fantasy XIII-2",
    "release": "Maxima",
    "hasBaseMedal": false,
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Ultima Arrow",
    "jewelPassiveAbility": "Endless Blessings",
    "jewelUnlock": "Clear Maxima Intervention Quest 'Angel in the Flower Field' (after SOLDIER Honor) · 2 Arma Gems",
    "notes": "Maxima-exclusive Champion Jewel (no Base Medal). Battle BGM: 'Last Hunter' (FFXIII-2).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "champ-18",
    "number": 18,
    "name": "Noctis",
    "gameOrigin": "Final Fantasy XV",
    "release": "Maxima",
    "hasBaseMedal": false,
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Shift Break",
    "jewelPassiveAbility": "Agility++",
    "jewelUnlock": "Besaid Shore Fishing minigame (Post-True Ending): reach 10,000+ pts to hook Leviathan, whose catch bonus pushes final score past 20,000 pts and awards the Jewel directly (0 Arma Gems!).",
    "notes": "Keep your Mirajewel inventory under 99 before fishing! Mash all 4 face buttons during Leviathan (zero wrong-button penalty) for 'Fishing Up a Dream' + Noctis’s Champion Jewel in one run.",
    "tags": [
      "maxima",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "champ-19",
    "number": 19,
    "name": "Firion",
    "gameOrigin": "Final Fantasy II",
    "release": "Maxima",
    "hasBaseMedal": false,
    "jewelTwin": "Lann",
    "jewelActiveAbility": "Ultima 1",
    "jewelPassiveAbility": "Conserve Item",
    "jewelUnlock": "Collect all 5 Old Journalist Notes sparkle pickups across Grymoire, then purchase for 2 Arma Gems in Girl’s Tearoom.",
    "notes": "All 5 Old Journalist Notes locations: (1) Cornelia — highest floor near the Cactuar Express station; (2) Saronia Harbor — in the tree next to the Gate (reopens postgame if locked in Ch. 20); (3) Agarthir — right-hand corner from the Gate; (4) Nibelheim — back alley between the inn and the Honey Bee Inn; (5) The Coliseum — near the wall to the right of the Administration Desk.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "champ-20",
    "number": 20,
    "name": "Y’shtola",
    "gameOrigin": "Final Fantasy XIV",
    "release": "Maxima",
    "hasBaseMedal": false,
    "jewelTwin": "Reynn",
    "jewelActiveAbility": "Ethereal Pulse",
    "jewelPassiveAbility": "HP++",
    "jewelUnlock": "Examine all 5 white cats for the 5 Old Personal Postings across Grymoire, then purchase for 2 Arma Gems in Girl’s Tearoom.",
    "notes": "All 5 white cat Old Personal Postings locations: (1) Sherlotta’s Solace (Ice Region) — inside the inn, in the corner; (2) Figaro Castle — at the foot of the castle; (3) Tometown of the Ancients — in the back alley; (4) Port Besaid — around the corner of the building near the Gate; (5) Balamb Garden — in the left wing.",
    "tags": [
      "maxima"
    ]
  }
];

export const DLC_MEDAL_NOTES: DlcMedalNote[] = [
  {
    "id": "dlc-medal-01",
    "name": "Sephiroth",
    "gameOrigin": "Final Fantasy VII",
    "ability": "Super Nova (1★ Gauge) — Defense-ignoring physical burst + party Strength ↑",
    "availability": "Included automatically in Steam, Xbox One, and Switch Maxima editions (Day One DLC on PS4/Vita). Never required for 'Canon Fodder' or any achievement."
  },
  {
    "id": "dlc-medal-02",
    "name": "Balthier",
    "gameOrigin": "Final Fantasy XII",
    "ability": "Tides of Fate (2★ Gauge) — All-enemy defense-ignoring Water magic with high topple power",
    "availability": "Free update / bundled in Steam, Xbox One, and Switch Maxima editions. Never required for 'Canon Fodder' or any achievement."
  },
  {
    "id": "dlc-medal-03",
    "name": "Sora",
    "gameOrigin": "Kingdom Hearts",
    "ability": "Cross-Slash / Ragnarok-style light burst (1★ Gauge)",
    "availability": "Limited-time 2017 PS4/Vita promotional DLC — permanently delisted and absent from Steam, Xbox One, and Switch Maxima. Never required for 100% completion."
  }
];

export const COLISEUM_BOUTS: ColiseumBoutEntry[] = [
  {
    "id": "col-001",
    "number": 1,
    "boutName": "FF Mascots 1",
    "release": "Base",
    "opponents": "Chocobo Stack (x3)",
    "unlockCondition": "Clear Chapter 4",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 11. Time Attack Cap: Lv. 15 · Goal: 1:15. Weaknesses & Tips: Ice, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-002",
    "number": 2,
    "boutName": "Forest Fauna 1",
    "release": "Base",
    "opponents": "Valefor Stack (x2)",
    "unlockCondition": "Clear Chapter 5",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 1:30. Weaknesses & Tips: Ice, Water, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-003",
    "number": 3,
    "boutName": "Beastly Burden 1",
    "release": "Base",
    "opponents": "Fenrir Stack (x2)",
    "unlockCondition": "Clear Chapter 6",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 17. Time Attack Cap: Lv. 20 · Goal: 1:15. Weaknesses & Tips: Fire, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-004",
    "number": 4,
    "boutName": "Catch of the Day 1",
    "release": "Base",
    "opponents": "Mega Sharqual Stack (x2)",
    "unlockCondition": "Clear Chapter 8",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 17. Time Attack Cap: Lv. 20 · Goal: 1:45. Weaknesses & Tips: Thunder, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-005",
    "number": 5,
    "boutName": "Mountain Mirages 1",
    "release": "Base",
    "opponents": "Mythril Giant Stack (x2)",
    "unlockCondition": "Clear Chapter 9",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 20. Time Attack Cap: Lv. 25 · Goal: 1:00. Weaknesses & Tips: Thunder, Wind",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-006",
    "number": 6,
    "boutName": "Team Red 1",
    "release": "Base",
    "opponents": "Red Dragon Stack (x2)",
    "unlockCondition": "Clear Chapter 10",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 24. Time Attack Cap: Lv. 25 · Goal: 1:00. Weaknesses & Tips: Ice, Thunder, Water, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-007",
    "number": 7,
    "boutName": "Bombs Away 1",
    "release": "Base",
    "opponents": "King Bomb Stack (x2)",
    "unlockCondition": "Clear Chapter 11",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 26. Time Attack Cap: Lv. 25 · Goal: 0:45. Weaknesses & Tips: Water, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-008",
    "number": 8,
    "boutName": "The Usual Nuisances 1",
    "release": "Base",
    "opponents": "Malboro Stack (x2)",
    "unlockCondition": "Clear Chapter 12",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 29. Time Attack Cap: Lv. 30 · Goal: 1:00. Weaknesses & Tips: Fire, Light, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-009",
    "number": 9,
    "boutName": "Team Brown 1",
    "release": "Base",
    "opponents": "Sand Worm Stack (x2)",
    "unlockCondition": "Clear Chapter 13",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 30. Time Attack Cap: Lv. 30 · Goal: 1:45. Weaknesses & Tips: Wind, Water, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-010",
    "number": 10,
    "boutName": "The Reactor Pack 1",
    "release": "Base",
    "opponents": "Death Machine Stack (x2)",
    "unlockCondition": "Clear Chapter 14",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 33. Time Attack Cap: Lv. 35 · Goal: 1:00. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-011",
    "number": 11,
    "boutName": "Team Black 1",
    "release": "Base",
    "opponents": "Magitek Armor Stack (x2)",
    "unlockCondition": "Clear Chapter 15",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 36. Time Attack Cap: Lv. 35 · Goal: 1:15. Weaknesses & Tips: Fire, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-012",
    "number": 12,
    "boutName": "Team Yellow 1",
    "release": "Base",
    "opponents": "Kuza Beast Stack (x2)",
    "unlockCondition": "Clear Chapter 16",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 40. Time Attack Cap: Lv. 40 · Goal: 1:00. Weaknesses & Tips: Light, Dark, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-013",
    "number": 13,
    "boutName": "Vampire Pedigree 1",
    "release": "Base",
    "opponents": "Vampire Prime Stack (x2)",
    "unlockCondition": "Clear Chapter 17",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 43. Time Attack Cap: Lv. 45 · Goal: 1:15. Weaknesses & Tips: Water, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-014",
    "number": 14,
    "boutName": "Tonberry Tribe 1",
    "release": "Base",
    "opponents": "Tonberry King Stack (x2)",
    "unlockCondition": "Clear Chapter 18",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 49. Time Attack Cap: Lv. 50 · Goal: 0:45. Weaknesses & Tips: Thunder, Light, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-015",
    "number": 15,
    "boutName": "FF Classics 1",
    "release": "Base",
    "opponents": "Red Dragon Stack (x2)",
    "unlockCondition": "Clear Chapter 19",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 50. Time Attack Cap: Lv. 50 · Goal: 1:30. Weaknesses & Tips: Ice, Thunder",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-016",
    "number": 16,
    "boutName": "High Fliers 1",
    "release": "Base",
    "opponents": "Ahriman Stack (x2)",
    "unlockCondition": "Clear Chapter 20",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 53. Time Attack Cap: Lv. 55 · Goal: 1:15. Weaknesses & Tips: Wind, Water, Earth, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-017",
    "number": 17,
    "boutName": "Team Blue 1",
    "release": "Base",
    "opponents": "Trihyde Stack (x2)",
    "unlockCondition": "Clear Chapter 21",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 57. Time Attack Cap: Lv. 55 · Goal: 1:30. Weaknesses & Tips: Fire, Thunder, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-018",
    "number": 18,
    "boutName": "Team White 1",
    "release": "Base",
    "opponents": "Quacho Queen Stack (x2)",
    "unlockCondition": "Clear Postscript",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 62. Time Attack Cap: Lv. 60 · Goal: 1:00. Weaknesses & Tips: Fire, Thunder",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-019",
    "number": 19,
    "boutName": "The Finishing Touch 1",
    "release": "Base",
    "opponents": "Sand Worm Stack, Behemoth Stack",
    "unlockCondition": "Clear Postscript",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 62. Time Attack Cap: Lv. 60 · Goal: 2:30. Weaknesses & Tips: Sand Worm Stack: Ice, Wind, Water, Dark; Behemoth Stack: Fire, Dark",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-020",
    "number": 20,
    "boutName": "Unlikely Alliance 1",
    "release": "Base",
    "opponents": "Left Claw Stack, Right Claw Stack",
    "unlockCondition": "Clear Postscript",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 62. Time Attack Cap: Lv. 60 · Goal: 4:45. Weaknesses & Tips: Left Claw Stack: Fire, Thunder, Wind, Light, Death; Right Claw Stack: Water, Earth, Light, Death",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-021",
    "number": 21,
    "boutName": "FF Mascots 2",
    "release": "Base",
    "opponents": "Chocobo Stack (x3)",
    "unlockCondition": "Clear Chapter 4",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 31. Time Attack Cap: Lv. 30 · Goal: 1:15. Weaknesses & Tips: Ice, Dark, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-022",
    "number": 22,
    "boutName": "Forest Fauna 2",
    "release": "Base",
    "opponents": "Valefor Stack (x2)",
    "unlockCondition": "Clear Chapter 5",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 34. Time Attack Cap: Lv. 35 · Goal: 1:30. Weaknesses & Tips: Ice, Water, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-023",
    "number": 23,
    "boutName": "Beastly Burden 2",
    "release": "Base",
    "opponents": "Fenrir Stack (x2)",
    "unlockCondition": "Clear Chapter 6",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 37. Time Attack Cap: Lv. 35 · Goal: 1:15. Weaknesses & Tips: Fire, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-024",
    "number": 24,
    "boutName": "Catch of the Day 2",
    "release": "Base",
    "opponents": "Mega Sharqual Stack (x2)",
    "unlockCondition": "Clear Chapter 8",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 37. Time Attack Cap: Lv. 35 · Goal: 1:30. Weaknesses & Tips: Thunder, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-025",
    "number": 25,
    "boutName": "Mountain Mirages 2",
    "release": "Base",
    "opponents": "Mythril Giant Stack (x2)",
    "unlockCondition": "Clear Chapter 9",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 40. Time Attack Cap: Lv. 40 · Goal: 1:30. Weaknesses & Tips: Thunder, Wind",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-026",
    "number": 26,
    "boutName": "Team Red 2",
    "release": "Base",
    "opponents": "Red Dragon Stack (x2)",
    "unlockCondition": "Clear Chapter 10",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 44. Time Attack Cap: Lv. 45 · Goal: 1:30. Weaknesses & Tips: Ice, Thunder, Water, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-027",
    "number": 27,
    "boutName": "Bombs Away 2",
    "release": "Base",
    "opponents": "King Bomb Stack (x2)",
    "unlockCondition": "Clear Chapter 11",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 46. Time Attack Cap: Lv. 50 · Goal: 0:45. Weaknesses & Tips: Water, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-028",
    "number": 28,
    "boutName": "The Usual Nuisances 2",
    "release": "Base",
    "opponents": "Malboro Stack (x2)",
    "unlockCondition": "Clear Chapter 12",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 49. Time Attack Cap: Lv. 50 · Goal: 0:45. Weaknesses & Tips: Fire, Light, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-029",
    "number": 29,
    "boutName": "Team Brown 2",
    "release": "Base",
    "opponents": "Sand Worm Stack (x2)",
    "unlockCondition": "Clear Chapter 13",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 50. Time Attack Cap: Lv. 55 · Goal: 1:00. Weaknesses & Tips: Wind, Water, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-030",
    "number": 30,
    "boutName": "The Reactor Pack 2",
    "release": "Base",
    "opponents": "Death Machine Stack (x2)",
    "unlockCondition": "Clear Chapter 14",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 53. Time Attack Cap: Lv. 55 · Goal: 1:00. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-031",
    "number": 31,
    "boutName": "Team Black 2",
    "release": "Base",
    "opponents": "Magitek Armor Stack (x2)",
    "unlockCondition": "Clear Chapter 15",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 56. Time Attack Cap: Lv. 60 · Goal: 1:15. Weaknesses & Tips: Fire, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-032",
    "number": 32,
    "boutName": "Team Yellow 2",
    "release": "Base",
    "opponents": "Kuza Beast Stack (x2)",
    "unlockCondition": "Clear Chapter 16",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 60. Time Attack Cap: Lv. 60 · Goal: 1:00. Weaknesses & Tips: Light, Dark, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-033",
    "number": 33,
    "boutName": "Vampire Pedigree 2",
    "release": "Base",
    "opponents": "Vampire Prime Stack (x2)",
    "unlockCondition": "Clear Chapter 17",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 63. Time Attack Cap: Lv. 70 · Goal: 0:45. Weaknesses & Tips: Water, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-034",
    "number": 34,
    "boutName": "Tonberry Tribe 2",
    "release": "Base",
    "opponents": "Tonberry King Stack (x2)",
    "unlockCondition": "Clear Chapter 18",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 69. Time Attack Cap: Lv. 70 · Goal: 0:45. Weaknesses & Tips: Thunder, Light, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-035",
    "number": 35,
    "boutName": "FF Classics 2",
    "release": "Base",
    "opponents": "Red Dragon Stack (x2)",
    "unlockCondition": "Clear Chapter 19",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 70. Time Attack Cap: Lv. 70 · Goal: 0:45. Weaknesses & Tips: Ice, Thunder, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-036",
    "number": 36,
    "boutName": "High Fliers 2",
    "release": "Base",
    "opponents": "Ahriman Stack (x2)",
    "unlockCondition": "Clear Chapter 20",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 73. Time Attack Cap: Lv. 75 · Goal: 0:45. Weaknesses & Tips: Wind, Water, Earth, Light, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-037",
    "number": 37,
    "boutName": "Team Blue 2",
    "release": "Base",
    "opponents": "Trihyde Stack (x2)",
    "unlockCondition": "Clear Chapter 21",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 77. Time Attack Cap: Lv. 80 · Goal: 1:15. Weaknesses & Tips: Fire, Thunder, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-038",
    "number": 38,
    "boutName": "Team White 2",
    "release": "Base",
    "opponents": "Quacho Queen Stack (x2)",
    "unlockCondition": "Clear Postscript",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 82. Time Attack Cap: Lv. 85 · Goal: 0:45. Weaknesses & Tips: Fire, Thunder",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-039",
    "number": 39,
    "boutName": "The Finishing Touch 2",
    "release": "Base",
    "opponents": "Sand Worm Stack, Behemoth Stack",
    "unlockCondition": "Clear Postscript",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 82. Time Attack Cap: Lv. 85 · Goal: 3:45. Weaknesses & Tips: Sand Worm Stack: Ice, Wind, Water, Dark; Behemoth Stack: Fire, Dark",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-040",
    "number": 40,
    "boutName": "Unlikely Alliance 2",
    "release": "Base",
    "opponents": "Left Claw Stack, Right Claw Stack",
    "unlockCondition": "Clear Postscript",
    "rewards": "Arma Gems, Consumables & Ability Seeds (counts toward 'Winning Streak' / 'Reigning Champ' + Time Attack 'Speedster').",
    "tactics": "Recommended Lv. 82. Time Attack Cap: Lv. 85 · Goal: 3:45. Weaknesses & Tips: Left Claw Stack: Fire, Thunder, Wind, Light, Death; Right Claw Stack: Water, Earth, Light, Death",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-041",
    "number": 41,
    "boutName": "The Nebula Nitwits",
    "release": "Base",
    "opponents": "Shiva★, Ifrit★",
    "unlockCondition": "Win three Coliseum battles",
    "rewards": "Unlocks solo Ifrit★, Shiva★ & Ramuh★ Coliseum bouts + Memento progression.",
    "tactics": "Recommended Lv. 40. Standard bout only (no Time Attack challenge).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-042",
    "number": 42,
    "boutName": "Hunters of the Ridge",
    "release": "Base",
    "opponents": "Fenrir, White Nakk (x4)",
    "unlockCondition": "Defeat Grandfenrir in Chapter 6",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 37. Time Attack Cap: Lv. 40 · Goal: 1:35. Weaknesses & Tips: Fire",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-043",
    "number": 43,
    "boutName": "Kupirate Krisis",
    "release": "Base",
    "opponents": "Kupirate (x6)",
    "unlockCondition": "Fight Faris and Syldra in Chapter 8",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 40. Time Attack Cap: Lv. 40 · Goal: 1:30. Weaknesses & Tips: Thunder, Wind, Death; A single high-level Thunderbolt clears all six Kupirates immediately.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-044",
    "number": 44,
    "boutName": "Lord of the Kaboom",
    "release": "Base",
    "opponents": "King Bomb",
    "unlockCondition": "Defeat King Bomb in Chapter 11",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 47. Time Attack Cap: Lv. 50 · Goal: 1:45. Weaknesses & Tips: Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-045",
    "number": 45,
    "boutName": "Just Another Day on the Sands",
    "release": "Base",
    "opponents": "Sand Worm (x3)",
    "unlockCondition": "Defeat Sand Worm (x3) in Chapter 13",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 52. Time Attack Cap: Lv. 55 · Goal: 2:15. Weaknesses & Tips: Ice, Wind, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-046",
    "number": 46,
    "boutName": "Shinra's Mechanical Mistake",
    "release": "Base",
    "opponents": "Death Machine",
    "unlockCondition": "Defeat the Death Machine in Chapter 14",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 53. Time Attack Cap: Lv. 55 · Goal: 1:00. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-047",
    "number": 47,
    "boutName": "Hot Temper, Warm Heart",
    "release": "Base",
    "opponents": "Ifrit★",
    "unlockCondition": "Clear \"The Nebula Nitwits\" Coliseum battle.",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 55. Time Attack Cap: Lv. 55 · Goal: 1:15. Weaknesses & Tips: Ice, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-048",
    "number": 48,
    "boutName": "The Ice Sculpture Collector",
    "release": "Base",
    "opponents": "Shiva★",
    "unlockCondition": "Clear \"The Nebula Nitwits\" Coliseum battle.",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 55. Time Attack Cap: Lv. 55 · Goal: 1:30. Weaknesses & Tips: Fire, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-049",
    "number": 49,
    "boutName": "The Responsible One",
    "release": "Base",
    "opponents": "Ramuh★",
    "unlockCondition": "Clear \"The Nebula Nitwits\" Coliseum battle.",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 55. Time Attack Cap: Lv. 55 · Goal: 0:45. Weaknesses & Tips: Earth, Dark, Oblivion; Earth Spellstones melt Ramuh★ well inside the 0:45 goal.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-050",
    "number": 50,
    "boutName": "Exdeath's Kooky Kabuki",
    "release": "Base",
    "opponents": "Gilgamesh",
    "unlockCondition": "Defeat Gilgamesh in Chapter 16",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 59. Time Attack Cap: Lv. 60 · Goal: 4:00. Weaknesses & Tips: No elemental weakness — sustain steady physical/magic DPS; 4:00 is generous.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-051",
    "number": 51,
    "boutName": "The Bitees' Biters' Biter",
    "release": "Base",
    "opponents": "Vampire Prime, Werebat (x3)",
    "unlockCondition": "Defeat Vampire Prime in Chapter 17",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 63. Time Attack Cap: Lv. 65 · Goal: 3:15. Weaknesses & Tips: Water, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-052",
    "number": 52,
    "boutName": "King of the Tonberries",
    "release": "Base",
    "opponents": "Tonberry King, Tonberry (x4)",
    "unlockCondition": "Defeat Tonberry King in Chapter 18",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 66. Time Attack Cap: Lv. 70 · Goal: 1:30. Weaknesses & Tips: Thunder, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-053",
    "number": 53,
    "boutName": "Guardians of Fire and Water",
    "release": "Base",
    "opponents": "Kraken, Buer",
    "unlockCondition": "Defeat Buer and Kraken in Chapter 19",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 72. Time Attack Cap: Lv. 75 · Goal: 3:15. Weaknesses & Tips: Kraken: Thunder, Light; Buer: Water, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-054",
    "number": 54,
    "boutName": "Guardians of Earth and Wind",
    "release": "Base",
    "opponents": "Tiamat, Asterius",
    "unlockCondition": "Defeat Asterius and Tiamat in Chapter 19",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 72. Time Attack Cap: Lv. 75 · Goal: 3:30. Weaknesses & Tips: Tiamat: Ice, Water; Asterius: Wind, Water, Dark, Death",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-055",
    "number": 55,
    "boutName": "Local Ghoul",
    "release": "Base",
    "opponents": "Metalliskull (x3)",
    "unlockCondition": "Clear Intervention Quest - \"A Grudge That Won't Budge\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 37. Time Attack Cap: Lv. 40 · Goal: 1:30. Weaknesses & Tips: Fire, Wind, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-056",
    "number": 56,
    "boutName": "Preying Mantoise",
    "release": "Base",
    "opponents": "Adamantoise",
    "unlockCondition": "Clear Intervention Quest - \"Treasure Island, Ahoy!\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 44. Time Attack Cap: Lv. 45 · Goal: 1:45. Weaknesses & Tips: Ice, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-057",
    "number": 57,
    "boutName": "Robosquawk Redux",
    "release": "Base",
    "opponents": "Mecha Chocobo★",
    "unlockCondition": "Clear Intervention Quest - \"Chocolatte's Master\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 60. Time Attack Cap: Lv. 60 · Goal: 1:00. Weaknesses & Tips: Fire, Thunder",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-058",
    "number": 58,
    "boutName": "Ramuh's Pride and Joy",
    "release": "Base",
    "opponents": "Ramewl★",
    "unlockCondition": "Clear Intervention Quest - \"The Five Cogna Lords: Cornelia, Part I\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 69. Time Attack Cap: Lv. 70 · Goal: 1:30. Weaknesses & Tips: Fire, Earth, Light, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-059",
    "number": 59,
    "boutName": "Calamari Time Bomb",
    "release": "Base",
    "opponents": "Cenchos",
    "unlockCondition": "Clear Intervention Quest - \"The Sunken Temple's Secret\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 73. Time Attack Cap: Lv. 75 · Goal: 1:45. Weaknesses & Tips: Fire",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-060",
    "number": 60,
    "boutName": "Bad Fox! Bad Fox!",
    "release": "Base",
    "opponents": "Kyubi",
    "unlockCondition": "Clear the \"Vestiges of Life\" quest",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 73. Time Attack Cap: Lv. 75 · Goal: 2:00. Weaknesses & Tips: Poison, Blind",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-061",
    "number": 61,
    "boutName": "Shmup to No Good",
    "release": "Base",
    "opponents": "Einhänder",
    "unlockCondition": "Clear Intervention Quest - \"The Five Cogna Lords: Besaid\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 76. Time Attack Cap: Lv. 80 · Goal: 1:00. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-062",
    "number": 62,
    "boutName": "Golem Destroyer",
    "release": "Base",
    "opponents": "Golem Head (x3)",
    "unlockCondition": "Clear Intervention Quest - \"No One's Tools\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 76. Time Attack Cap: Lv. 80 · Goal: 1:15. Weaknesses & Tips: Wind",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-063",
    "number": 63,
    "boutName": "A Not-so-sweet Ifrit",
    "release": "Base",
    "opponents": "Ifreeta★",
    "unlockCondition": "Clear Intervention Quest - \"Fire Drill\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 76. Time Attack Cap: Lv. 80 · Goal: 1:15. Weaknesses & Tips: Ice, Water, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-064",
    "number": 64,
    "boutName": "Say No to Muscleheads",
    "release": "Base",
    "opponents": "Ultros★",
    "unlockCondition": "Clear Intervention Quest - \"Freak of Nature\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 76. Time Attack Cap: Lv. 80 · Goal: 1:15. Weaknesses & Tips: Fire, Thunder, Light",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-065",
    "number": 65,
    "boutName": "Vanguard of Destruction",
    "release": "Base",
    "opponents": "Elite Entom",
    "unlockCondition": "Clear Intervention Quest - \"Steel That Forges Destinies\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 76. Time Attack Cap: Lv. 80 · Goal: 1:45. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-066",
    "number": 66,
    "boutName": "Sovereign of the Sea",
    "release": "Base",
    "opponents": "Bismarck",
    "unlockCondition": "Clear Intervention Quest - \"Finger-whistle Crisis\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 76. Time Attack Cap: Lv. 80 · Goal: 3:30. Weaknesses & Tips: Thunder, Wind",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-067",
    "number": 67,
    "boutName": "Succulent Succotash!",
    "release": "Base",
    "opponents": "War Machine",
    "unlockCondition": "Clear Intervention Quest - \"The Five Cogna Lords: Tometown, Part II\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 76. Time Attack Cap: Lv. 80 · Goal: 1:30. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-068",
    "number": 68,
    "boutName": "Justice Misserved",
    "release": "Base",
    "opponents": "Shivalry★",
    "unlockCondition": "Clear Intervention Quest - \"Cold, Hard Justice\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 79. Time Attack Cap: Lv. 80 · Goal: 1:00. Weaknesses & Tips: Fire, Thunder, Earth, Dark",
    "tags": [
      "base"
    ]
  },
  {
    "id": "col-069",
    "number": 69,
    "boutName": "Master of Ceremonies",
    "release": "Base",
    "opponents": "Master Tonberry",
    "unlockCondition": "Clear Postscript",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 85. Time Attack Cap: Lv. 85 · Goal: 6:30. Weaknesses & Tips: Earth, Death",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-070",
    "number": 70,
    "boutName": "The Cranberry Knights",
    "release": "Base",
    "opponents": "Master Moogle",
    "unlockCondition": "Clear Postscript",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 85. Time Attack Cap: Lv. 85 · Goal: 2:45. Weaknesses & Tips: Water",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-071",
    "number": 71,
    "boutName": "The Evasion Persuasion",
    "release": "Base",
    "opponents": "Master Cactuar",
    "unlockCondition": "Clear Postscript",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 85. Time Attack Cap: Lv. 85 · Goal: 1:15. Weaknesses & Tips: Fire, Death",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-072",
    "number": 72,
    "boutName": "Legacy of Ancient Ronka",
    "release": "Base",
    "opponents": "Omega",
    "unlockCondition": "Clear Intervention Quest - \"The Five Cogna Lords: Cornelia, Part II\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 85. Time Attack Cap: Lv. 85 · Goal: 2:00. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-073",
    "number": 73,
    "boutName": "The Bane of Organic Life",
    "release": "Base",
    "opponents": "Omega Bane",
    "unlockCondition": "Clear Intervention Quest - \"The Eye of the Desert\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 90. Time Attack Cap: Lv. 90 · Goal: 2:00. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-074",
    "number": 74,
    "boutName": "The Ultimate Weapon",
    "release": "Base",
    "opponents": "Ultima Weapon",
    "unlockCondition": "Clear Intervention Quest - \"The Sad Spiral\"",
    "rewards": "Boss Mirage Prismtunity / Memento items, Arma Gems & Time Attack completion credit.",
    "tactics": "Recommended Lv. 90. Time Attack Cap: Lv. 90 · Goal: 6:15. Weaknesses & Tips: Blind",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "col-075",
    "number": 75,
    "boutName": "Never Mess with a Moogle",
    "release": "Pre-Maxima DLC",
    "opponents": "Glow Moogle (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Glow Moogle",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:45. Weaknesses & Tips: Ice, Dark",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-076",
    "number": 76,
    "boutName": "This Chest Ain't Pretendin'",
    "release": "Pre-Maxima DLC",
    "opponents": "Kobold Mimic (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Kobold Mimic",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:45. Weaknesses & Tips: Blind",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-077",
    "number": 77,
    "boutName": "The True King of the Skies",
    "release": "Pre-Maxima DLC",
    "opponents": "Sky Dragon (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Sky Dragon",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 20 · Goal: 0:30. Weaknesses & Tips: Fire, Water, Earth, Dark",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-078",
    "number": 78,
    "boutName": "The Dark Behemoth Becometh",
    "release": "Pre-Maxima DLC",
    "opponents": "Dark Behemoth (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Dark Behemoth",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 20 · Goal: 0:30. Weaknesses & Tips: Fire, Light",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-079",
    "number": 79,
    "boutName": "Rainbow Resurrection",
    "release": "Pre-Maxima DLC",
    "opponents": "Iris (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Iris",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 20 · Goal: 0:30. Weaknesses & Tips: Wind, Dark",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-080",
    "number": 80,
    "boutName": "The Flan as White as Snow",
    "release": "Pre-Maxima DLC",
    "opponents": "Kaguya Flan (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Kaguya Flan",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 1:00. Weaknesses & Tips: Dark, Death",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-081",
    "number": 81,
    "boutName": "The Red-capped Speed Demon",
    "release": "Pre-Maxima DLC",
    "opponents": "Cactuar Johnny (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Cactuar Johnny",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:45. Weaknesses & Tips: Fire, Ice, Death",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-082",
    "number": 82,
    "boutName": "Chocobo Princess Sakura",
    "release": "Pre-Maxima DLC",
    "opponents": "White Chocobo (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge White Chocobo",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:45. Weaknesses & Tips: Fire, Ice, Thunder, Dark, Death",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-083",
    "number": 83,
    "boutName": "Nero's Magitek Menace",
    "release": "Pre-Maxima DLC",
    "opponents": "Crimson Armor (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Crimson Armor",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 35 · Goal: 0:45. Weaknesses & Tips: Water, Earth",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-084",
    "number": 84,
    "boutName": "To Serve and Protect",
    "release": "Pre-Maxima DLC",
    "opponents": "Magitek Armor P (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Magitek Armor P",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 35 · Goal: 0:45. Weaknesses & Tips: Ice, Thunder, Water",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-085",
    "number": 85,
    "boutName": "The Santa Wannabe",
    "release": "Pre-Maxima DLC",
    "opponents": "Red Bonnetberry (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Red Bonnetberry",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:45. Weaknesses & Tips: Earth, Dark, Death",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-086",
    "number": 86,
    "boutName": "The Malice Striker",
    "release": "Pre-Maxima DLC",
    "opponents": "Nidhogg (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Nidhogg",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 20 · Goal: 0:30. Weaknesses & Tips: Ice, Water, Death",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-087",
    "number": 87,
    "boutName": "Fighter Type III",
    "release": "Pre-Maxima DLC",
    "opponents": "Astraea (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Astraea",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 35 · Goal: 0:45. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-088",
    "number": 88,
    "boutName": "Where the Topaz Gleams",
    "release": "Pre-Maxima DLC",
    "opponents": "Topaz Carbuncle (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Topaz Carbuncle",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:45. Weaknesses & Tips: Wind; Note: This Mirage has Reflect permanently.",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-089",
    "number": 89,
    "boutName": "Boko and Family",
    "release": "Pre-Maxima DLC",
    "opponents": "Boko Stack, Chocobo Stack, Chocochick",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Boko",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 40 · Goal: 0:45. Weaknesses & Tips: Ice, Dark",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-090",
    "number": 90,
    "boutName": "The Queen's Attendant",
    "release": "Pre-Maxima DLC",
    "opponents": "Miney, Quacho (x5)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Miney",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 45 · Goal: 0:30. Weaknesses & Tips: Miney: Thunder, Earth, Dark, Death; Quacho: Thunder, Dark, Death",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-091",
    "number": 91,
    "boutName": "QQ in the Making",
    "release": "Pre-Maxima DLC",
    "opponents": "Mo, Quachacho (x5)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge Mo",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 45 · Goal: 0:30. Weaknesses & Tips: Mo: Thunder, Earth, Dark, Death; Quachacho: Fire, Dark, Death",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-092",
    "number": 92,
    "boutName": "Pretty in the-Pink",
    "release": "Pre-Maxima DLC",
    "opponents": "2P Tama (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge 2P Tama",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:30. Weaknesses & Tips: Fire, Earth",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-093",
    "number": 93,
    "boutName": "The Blue Pixie",
    "release": "Pre-Maxima DLC",
    "opponents": "2P Serafie (x3)",
    "unlockCondition": "Acquire Coliseum Ticket to challenge 2P Serafie",
    "rewards": "Exclusive Pre-Maxima DLC Mirage Prismtunity + Consumables / Seeds (Time Attack available).",
    "tactics": "Recommended Lv. 14. Time Attack Cap: Lv. 15 · Goal: 0:45. Weaknesses & Tips: Fire, Thunder, Earth, Dark",
    "tags": [
      "dlc"
    ]
  },
  {
    "id": "col-094",
    "number": 94,
    "boutName": "Nice Horsie",
    "release": "Maxima",
    "opponents": "Ponini (x4)",
    "unlockCondition": "Imprism or defeat Ponini.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 20. Time Attack Cap: Lv. 15 · Goal: 2:45. Weaknesses & Tips: Thunder, Dark",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-095",
    "number": 95,
    "boutName": "Dragon Youth Movement",
    "release": "Maxima",
    "opponents": "Dramut & Sand Worm Stack (x2)",
    "unlockCondition": "Imprism or defeat Dramut.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 35. Time Attack Cap: Lv. 35 · Goal: 3:00. Weaknesses & Tips: Wind, Light",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-096",
    "number": 96,
    "boutName": "True Shumi",
    "release": "Maxima",
    "opponents": "Moomba Stack (x2)",
    "unlockCondition": "Imprism or defeat Moomba.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 35. Time Attack Cap: Lv. 35 · Goal: 1:00. Weaknesses & Tips: Fire, Earth",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-097",
    "number": 97,
    "boutName": "Demon Wolf",
    "release": "Maxima",
    "opponents": "Devil Wolf & Ahriman Stack (x2)",
    "unlockCondition": "Imprism or defeat Devil Wolf.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 40. Time Attack Cap: Lv. 40 · Goal: 3:30. Weaknesses & Tips: Both Stacks: Water, Light",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-098",
    "number": 98,
    "boutName": "A Grand Oddity",
    "release": "Maxima",
    "opponents": "Largebuncle Stack (x2)",
    "unlockCondition": "Imprism or defeat Largebuncle.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 50. Time Attack Cap: Lv. 50 · Goal: 4:00. Weaknesses & Tips: Thunder, Wind, Dark",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-099",
    "number": 99,
    "boutName": "Cyber Bird",
    "release": "Maxima",
    "opponents": "Mecha Choco & Mecha Chocobo Stack (x2)",
    "unlockCondition": "Imprism or defeat Mecha Choco.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 80. Time Attack Cap: Lv. 80 · Goal: 1:15. Weaknesses & Tips: Thunder, Water",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-100",
    "number": 100,
    "boutName": "Hot Under the Collar",
    "release": "Maxima",
    "opponents": "Shiva-Ixion",
    "unlockCondition": "Clear Postscript.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 90. Time Attack Cap: Lv. 90 · Goal: 3:30. Weaknesses & Tips: Fire, Thunder, Dark",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "col-101",
    "number": 101,
    "boutName": "Pirate's Mate",
    "release": "Maxima",
    "opponents": "Syldra★",
    "unlockCondition": "Clear Postscript.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 90. Time Attack Cap: Lv. 90 · Goal: 5:15. Weaknesses & Tips: Fire, Ice, Oblivion",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "col-102",
    "number": 102,
    "boutName": "WOFF Mascots",
    "release": "Maxima",
    "opponents": "Diva Serafie Stack, Tamamohimé Stack",
    "unlockCondition": "Clear Postscript.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 90. Time Attack Cap: Lv. 90 · Goal: 34:30. Weaknesses & Tips: Diva Serafie Stack: Ice, Dark; Tamamohimé Stack: None; Topple both stacks early and exploit Diva Serafie’s Ice/Dark weaknesses; plan for a ~20–25 minute endurance fight inside the 34:30 cap.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "col-103",
    "number": 103,
    "boutName": "Consecutive Boss Battles 1",
    "release": "Maxima",
    "opponents": "1st: Kupirate (x6); 2nd: Bahamutian Commander & Giant Goblin; 3rd: Federation Guard; 4th: Grandfenrir, White Nakk (x4); 5th: Ramuh★, Ifrit★, Shiva★",
    "unlockCondition": "Clear Postscript.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 80. Time Attack Cap: Lv. 80 · Goal: 34:00. Weaknesses & Tips: Kupirate: Thunder, Wind, Death; Bahamutian Commander: N/A; Giant Goblin: N/A; Federation Guard: N/A; Grandfenrir: Fire; White Nakk: Fire; Ramuh★: Earth, Dark; Ifrit★: Ice, Water; Shiva★: Fire, Dark; HP and AP refill fully before each round; burn elemental Spellstones on weakness phases to finish around 11–15 minutes.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "col-104",
    "number": 104,
    "boutName": "Consecutive Boss Battles 2",
    "release": "Maxima",
    "opponents": "1st: Black Mage (x6); 2nd: Golden Flan; 3rd: Gilgamesh; 4th: Mega Red Dragon; 5th: Sand Worm (x3)",
    "unlockCondition": "Clear Postscript.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 85. Time Attack Cap: Lv. 85 · Goal: 49:00. Weaknesses & Tips: Black Mage: N/A; Golden Flan: All Elements; Gilgamesh: N/A; Mega Red Dragon: Ice, Water; Sand Worm: Ice, Wind, Water; Use elemental Spellstones freely across all five rounds to breeze under the 49:00 limit.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "col-105",
    "number": 105,
    "boutName": "Consecutive Boss Battles 3",
    "release": "Maxima",
    "opponents": "1st: Tonberry King & Tonberry (x4); 2nd: Vampire Prime & Werebat (x4); 3rd: Carbuncle; 4th: Knight in the Golden Mask & Plumed Knight; 5th: Exnine Bahamut (1st form)",
    "unlockCondition": "Clear Postscript.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 90. Time Attack Cap: Lv. 90 · Goal: 49:00. Weaknesses & Tips: Tonberry King & Tonberry: Thunder, Light; Vampire Prime & Werebat: Water, Light; Carbuncle: Dark; Note: This Mirage has Reflect permanently.; Knight in the Golden Mask: Light; Plumed Knight: Water, Dark; Exnine Bahamut (1st form): N/A; Use physical hits or bounced Reflect spells on Carbuncle, exploit Light/Water/Dark on Round 4, and summon Behemonster with Revenge Blast on Round 5 (~4 min finish, ~20 min total).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "col-106",
    "number": 106,
    "boutName": "Test of Might 1",
    "release": "Maxima",
    "opponents": "Deathskull (x2), Cockatrice Stack",
    "unlockCondition": "Clear Chapter 4.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 15. Time Attack Cap: Lv. 15 · Goal: 2:15. Weaknesses & Tips: Deathskull: Fire, Wind, Light; Cockatrice Stack: Dark",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-107",
    "number": 107,
    "boutName": "Test of Might 2",
    "release": "Maxima",
    "opponents": "Sharqual Stack, Red Dragon Stack",
    "unlockCondition": "Clear Chapter 4.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 30. Time Attack Cap: Lv. 35 · Goal: 2:15. Weaknesses & Tips: Sharqual Stack: Fire, Thunder, Wind, Death; Red Dragon Stack: Ice, Wind, Water, Earth",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-108",
    "number": 108,
    "boutName": "Test of Might 3",
    "release": "Maxima",
    "opponents": "Cocadrille, Blood Eye Stack, Malboro Stack",
    "unlockCondition": "Clear Chapter 4.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 35. Time Attack Cap: Lv. 35 · Goal: 3:15. Weaknesses & Tips: Cocadrille: Wind, Dark; Blood Eye Stack: Water, Light; Malboro Stack: Fire, Ice, Thunder, Death",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-109",
    "number": 109,
    "boutName": "Test of Might 4",
    "release": "Maxima",
    "opponents": "Minotaur Stack, Death Machine Stack",
    "unlockCondition": "Clear Chapter 4.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 40. Time Attack Cap: Lv. 40 · Goal: 2:15. Weaknesses & Tips: Minotaur Stack: Thunder, Wind, Dark, Death; Death Machine Stack: Thunder, Water",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "col-110",
    "number": 110,
    "boutName": "Test of Might 5",
    "release": "Maxima",
    "opponents": "Vampire Stack, Paleberry Stack, Mythril Giant Stack",
    "unlockCondition": "Clear Chapter 4.",
    "rewards": "Maxima Mirage Prismtunity / High-Tier Consumables & Time Attack completion credit.",
    "tactics": "Recommended Lv. 50. Time Attack Cap: Lv. 50 · Goal: 1:15. Weaknesses & Tips: Vampire Stack: Water, Light; Paleberry Stack: Fire, Thunder, Dark, Death; Mythril Giant Stack: Fire, Wind, Death",
    "tags": [
      "maxima"
    ]
  }
];

export const MINIGAMES: MinigameEntry[] = [
  {
    "id": "mg-01",
    "name": "Sandstalker",
    "championTheme": "Terra (L · 3 HP), Shelke (M · 2 HP) & Vivi (S · 1 HP)",
    "release": "Base",
    "unlockQuest": "Intervention Quest #19: The Five Cogna Lords: Figaro (Chapter 21)",
    "replayLocation": "Girl’s Tearoom Quest #19 ONLY for Maduin Memento (0 Arma Gems on replays) · Twins’ Room Console for 10-win trophy",
    "rules": "A 5×5 tactical fog-of-war board (Minesweeper meets Battleship). Both sides place L (3 HP), M (2 HP), and S (1 HP) units, then alternate moving along a row/column or attacking one of the 8 squares surrounding a unit (units cannot shoot their own tile).",
    "trophyRequirement": "Win 10 total games of Sandstalker (across Quest #19 and/or the Twins’ Room) for 'Magitek Knight'.",
    "mementoOrJewelRequirement": "Maduin Memento: MUST be earned inside Intervention Quest #19 ('The Five Cogna Lords: Figaro') with 0 unit deaths inside the turn limit — the Twins’ Room console NEVER awards Maduin Memento!",
    "baseVsMaximaNote": "Base vs. Maxima Patch: Base counts enemy turns too (<20 total turns = 10 player turns, 0 deaths). Maxima explicitly patched enemy turns out of the counter (<20 player turns, 0 deaths) — far more forgiving!",
    "quickCues": [
      { "label": "Primary Opening", "value": "B2 Terra (3 HP) · D4 Shelke (2 HP) · A5 Vivi (1 HP)" },
      { "label": "Alt Formations", "value": "B2 / E2 / E5 (corner sweep) or B2 / C3 / D4 (center diagonal)" },
      { "label": "Maduin Reset Rule", "value": "Reset immediately on any unit death, >4 misses/moves, or spawn overlap" }
    ],
    "strategyTips": [
      "Draw a 5×5 paper grid (rows A–E top-to-bottom, columns 1–5 left-to-right) and log every move literally: 'move right 4' from A1 puts that enemy on exact square A5.",
      "Place Terra (L, 3 HP) on B2, Shelke (M, 2 HP) on D4, and Vivi (S, 1 HP) on corner A5 (alternates: B2/E2/E5 firing A1, D1, E4 first, or center diagonal B2/C3/D4). NEVER move 1-HP Vivi — keep him parked in a corner firing only; move only Terra or Shelke if chased.",
      "Read all 4 board cues accurately: 'Miss' clears that tile AND all 8 surrounding squares; 'Resist' means that tile is empty but at least 1 enemy sits adjacent; 'Hit' deducts 1 HP on that exact tile; an enemy attacking tile X MUST be standing adjacent to X.",
      "Exploit AI targeting & retreat rules: once the AI hits one of your units, it focuses that square relentlessly until 0 HP (relocate Terra/Shelke or finish the attacker). Wounded enemies flee X squares away on their next turn, and reverse direction (left↔right or up↔down) if hit again.",
      "Maduin Memento fast-reset rule (Quest #19 only): moving spends your turn and hands the AI a free shot. If you miss/move more than 4 times in Base (≤10 player turns), lose any unit, or an enemy spawns directly on your square (~1 in 3 games), restart right away."
    ],
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "mg-02",
    "name": "Nebula Storm",
    "championTheme": "Lightning (FFXIII)",
    "release": "Base",
    "unlockQuest": "Intervention Quest #20: The Five Cogna Lords: Cornelia, Part I (Chapter 21)",
    "replayLocation": "Twins’ Room Game Console (instant reset, zero cutscenes) or Girl’s Tearoom Quest #20",
    "rules": "Sprint down the Nether Nebula course as Lightning and defeat popping Bablizz, Fritt, and Zaphr Mirages with their matching color-coded face button before colliding (wrong presses knock Lightning backward and burn clock).",
    "trophyRequirement": "Reach the final chamber in under 1:00 (60 seconds) for 'The Fast and the Nebulous' (extra scene check: 1:10).",
    "quickCues": [
      { "label": "PlayStation Buttons", "value": "Cross = Bablizz · Circle = Fritt · Triangle = Zaphr" },
      { "label": "Xbox / PC Buttons", "value": "A = Bablizz · B = Fritt · Y = Zaphr" },
      { "label": "Pause-Buffer Trick", "value": "Timer FREEZES while paused — pause on pop-in to ID calmly (~0:49 clear!)" }
    ],
    "strategyTips": [
      "Replay on the Twins’ Room console for instant resets with zero story cutscenes.",
      "Learn each Mirage’s distinct audio cue: Bablizz, Fritt, and Zaphr each play a unique sound slightly BEFORE popping onto the track — reacting to audio is consistently faster than waiting for the visual spawn.",
      "Memorize the 3-button mapping immediately: Bablizz = Cross (PS) / A (Xbox & PC), Fritt = Circle (PS) / B (Xbox & PC), Zaphr = Triangle (PS) / Y (Xbox & PC) — check on-screen prompts on Switch where A/B swap.",
      "Easy Pause-Buffer Method: the countdown timer freezes while paused! Tap Pause the instant a Mirage appears, confirm its button cleanly, unpause, and hit the match for a zero-knockback ~0:49–0:54 clear.",
      "If running unpaused, ease off the left stick slightly on each sound cue — avoiding knockbacks saves far more time than blind sprinting. Up to 1–3 mistakes can still clear <1:00; restart after 3–4 knockbacks."
    ],
    "tags": [
      "base"
    ]
  },
  {
    "id": "mg-03",
    "name": "Whack-a-Cactuar",
    "championTheme": "Tifa & Snow",
    "release": "Base",
    "unlockQuest": "Intervention Quest #23: The Five Cogna Lords: Tometown, Part I (Chapter 21)",
    "replayLocation": "Twins’ Room Game Console (strongly recommended — fairer timing & instant retries)",
    "rules": "Kick popping Cactuars, Conductors (+10s timer & bonus pts), and Gigantaurs (500–1,000 pts) across the lanes within the 1:30 timer while preserving your 3 lives (missing a kick costs 1 life).",
    "trophyRequirement": "Score 5,000+ points in a single run for 'Zip Zip WHACK!'.",
    "quickCues": [
      { "label": "Strict Priority", "value": "Conductor → Gigantaur → Cactuar" },
      { "label": "Run Limits", "value": "1:30 starting timer · 3 lives (every whiff costs 1 life)" },
      { "label": "Conductor Rule", "value": "Vanishes immediately after your VERY FIRST hit/move — always strike him first!" }
    ],
    "strategyTips": [
      "Skip grinding during the story Intervention (its reaction window is brutally tight) — land one kick to clear Quest #23, then farm 5,000+ points on the Twins’ Room console where timing is much fairer.",
      "Follow strict target priority on every wave: Conductor → Gigantaur → Cactuar. The Conductor grants bonus time & points and disappears immediately after your very first move, so kick him first whenever he pops up.",
      "Protect all 3 lives: every missed kick costs a life (3 misses ends the run early). Favor the fast low-startup kick and never swing blindly at empty lanes.",
      "Expect mild spawn RNG: some 1:30 rounds simply won’t spawn enough Conductors and Gigantaurs to reach 5,000 points — reset cleanly and retry until a high-value Conductor/Gigantaur streak rolls in."
    ],
    "tags": [
      "base"
    ]
  },
  {
    "id": "mg-04",
    "name": "Einhänder Invasion",
    "championTheme": "Tidus & Valefor",
    "release": "Base",
    "unlockQuest": "Intervention Quest #25: The Five Cogna Lords: Port Besaid (Chapter 21)",
    "replayLocation": "Twins’ Room Game Console (instant retries, zero cutscenes)",
    "rules": "Aim and launch Blitzballs from Valefor to shoot down incoming Einhänder drone waves across the Besaid sky; letting an attacking Einhänder strike you costs 1 life.",
    "trophyRequirement": "Score 3,000+ points in a single run for 'Blitzball Ace'.",
    "quickCues": [
      { "label": "Wave Pattern", "value": "Fixed repeating wave script — memorize safe vs. risky shots" },
      { "label": "Pass Penalty", "value": "ZERO penalty for letting non-threatening drones pass!" },
      { "label": "Top Scorer", "value": "Grey Einhänder drones = 500 pts each" }
    ],
    "strategyTips": [
      "Replay via the Twins’ Room console for instant restarts without story cutscenes.",
      "Learn the fixed repeating wave pattern: enemy formations always follow the same sequence, so after 2–3 runs you can pre-aim your cursor where easy targets enter.",
      "There is ZERO penalty for letting non-threatening Einhänders fly past — only take safe, high-confidence shots or intercept drones directly lined up to hit you (taking a hit costs 1 life).",
      "Focus fire on the high-value grey Einhänder drones (500 points each) and lead fast-moving formations slightly ahead of their flight path to clear 3,000+ comfortably."
    ],
    "tags": [
      "base"
    ]
  },
  {
    "id": "mg-05",
    "name": "Fishing with Noctis",
    "championTheme": "Noctis (FFXV)",
    "release": "Maxima",
    "unlockQuest": "Post-True Ending — Speak with Noctis on the Besaid Shore pier (Maxima only)",
    "replayLocation": "Port Besaid → The Shore (end of the pier)",
    "rules": "Press the matching face buttons appearing above Lann, Noctis, and Reynn to reel in fish and build your score; pressing a wrong button costs points during normal catches.",
    "trophyRequirement": "Hook and land Leviathan for 'Fishing Up a Dream' (10G Xbox / Maxima Checklist).",
    "mementoOrJewelRequirement": "Awards Noctis’s Champion Jewel directly at 20,000+ final points (ensure Mirajewel inventory < 99!).",
    "baseVsMaximaNote": "How the 10,000 & 20,000 Point Milestones Work: Reaching 10,000+ points during a run triggers the '!' Leviathan bite; successfully reeling in Leviathan adds the huge catch bonus that pushes your final score past 20,000 final points — unlocking BOTH 'Fishing Up a Dream' and Noctis’s Champion Jewel in the same run!",
    "quickCues": [
      { "label": "Inventory Watchpoint", "value": "Keep Mirajewel inventory < 99 before starting!" },
      { "label": "Leviathan Trigger", "value": "10,000+ pts → '!' bite → 20,000+ final pts" },
      { "label": "Leviathan Reel-In", "value": "Mash ALL 4 face buttons — ZERO wrong-button penalty!" }
    ],
    "strategyTips": [
      "Discard duplicate Mirajewels first so your inventory sits safely under the 99-Mirajewel cap.",
      "Focus on accuracy over speed until 10,000 pts because wrong presses penalize your score.",
      "The moment '!' Leviathan bites, MASH ALL FOUR FACE BUTTONS RAPIDLY — there is ZERO wrong-button penalty during the Leviathan reel-in!"
    ],
    "tags": [
      "maxima",
      "postgame",
      "watchpoint"
    ]
  }
];

export const WOFF_ACHIEVEMENTS: AchievementEntry[] = [
  {
    "id": "ach-01",
    "number": 1,
    "name": "True Grymoirian",
    "release": "Base",
    "psGrade": "Platinum",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Obtained every trophy / achievement.",
    "guideTip": "PS4/Vita & Steam award this automatically after the 48 other Base items; Xbox One awards 10G after all 57 other achievements (incl. the 9 Maxima achievements).",
    "tags": [
      "base",
      "platform-specific"
    ]
  },
  {
    "id": "ach-02",
    "number": 2,
    "name": "The End?",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Reached an ending.",
    "guideTip": "Defeat the Castle Exnine Ordeal 11 boss at the climax of Chapter 21 to see the Normal Ending, then reload your save and tell Serafie 'No!' to enter the Postscript.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-03",
    "number": 3,
    "name": "Turn Those Corners Up",
    "release": "Base",
    "psGrade": "Gold",
    "xboxGamerscore": 40,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Reached the true ending.",
    "guideTip": "Complete the Seven Pleiades, Vestiges of Life, and Operation Salvation in the Postscript. Clear all 41 Base Interventions BEFORE accepting Operation Salvation so EX Dungeons A/B/C unlock immediately.",
    "watchpoint": true,
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "ach-04",
    "number": 4,
    "name": "Gateway to Adventure",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Arrived in Grymoire.",
    "guideTip": "Automatic story unlock in the Prologue / Chapter 1 upon stepping into Nine Wood Hills and Wellspring Woods.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-05",
    "number": 5,
    "name": "The Saviors of Cornelia",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Repelled the Bahamutian Army.",
    "guideTip": "Automatic story unlock upon completing Chapter 4 in The Watchplains.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-06",
    "number": 6,
    "name": "Crimson vs. Azure",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Found the first key from the Crimson Prophecy.",
    "guideTip": "Automatic story unlock after defeating Mega Red Dragon in The Dragon Scars (Chapter 10).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-07",
    "number": 7,
    "name": "A Prophecy Fulfilled",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Found all of the keys from the Crimson Prophecy.",
    "guideTip": "Automatic story unlock after clearing The Sunken Temple and assembling all Four Keys of Prophecy (Chapter 18).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-08",
    "number": 8,
    "name": "The Final Reckoning",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Learned the location of Castle Exnine.",
    "guideTip": "Automatic story unlock after clearing all Five Cogna Lords Intervention Quests in Chapter 21.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-09",
    "number": 9,
    "name": "Mirage Keeper",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Imprismed your first Mirage.",
    "guideTip": "Imprism your first wild Mirage during the Wellspring Woods tutorial in Chapter 1.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-10",
    "number": 10,
    "name": "Mirage Collector",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Recorded a large number of Mirages in the Mirage Manual.",
    "guideTip": "Reach 25% highlighted Mirage Manual completion by imprisming and transfiguring early families.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-11",
    "number": 11,
    "name": "Mirage Enthusiast",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Recorded a huge number of Mirages in the Mirage Manual.",
    "guideTip": "Reach 50% highlighted Mirage Manual completion.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-12",
    "number": 12,
    "name": "Mirage Scholar",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Recorded an inconceivable number of Mirages in the Mirage Manual.",
    "guideTip": "Reach 75% highlighted Mirage Manual completion.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-13",
    "number": 13,
    "name": "Mirage Master",
    "release": "Base",
    "psGrade": "Gold",
    "xboxGamerscore": 40,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Recorded every last Mirage in the Mirage Manual.",
    "guideTip": "Highlight every required entry via imprism or transfiguration (210 Base entries on PS4/Vita/Steam; all 247 entries on Xbox/Switch Maxima). Actively transfigure into every newly unlocked form at least once!",
    "watchpoint": true,
    "tags": [
      "base",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "ach-14",
    "number": 14,
    "name": "Caretaker",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Mastered your first Mirage Board.",
    "guideTip": "Unlock every SP node across one full transfiguration line to earn your first Silver Star.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-15",
    "number": 15,
    "name": "Legendary Caretaker",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Mastered 100 Mirage Boards.",
    "guideTip": "Silver Stars COUNT (+1 per completed transfiguration line; Gold Stars are NOT required). Prioritize standalone ★ Sui Generis and DLC/Maxima boards (Lv. 45–60) while farming EX Dungeon Z Area 6 with EXP Boost.",
    "watchpoint": true,
    "tags": [
      "base",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "ach-16",
    "number": 16,
    "name": "A Medium Awakens",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Obtained your first Champion Medal.",
    "guideTip": "Purchase Warrior of Light’s Champion Medal from the Girl Who Forgot Her Name in Chapter 5 (2 Arma Gems).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-17",
    "number": 17,
    "name": "Canon Fodder",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Obtained every last Champion Medal.",
    "guideTip": "Purchase all 14 Base Champion Medals (28 Arma Gems total) from the Girl Who Forgot Her Name. DLC Medals (Sephiroth, Balthier, Sora) are never required.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-18",
    "number": 18,
    "name": "Battle Aficionado",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Battled 100 times.",
    "guideTip": "Unlocks naturally during Volume I–II story exploration.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-19",
    "number": 19,
    "name": "Battle Fanatic",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Battled 500 times.",
    "guideTip": "Unlocks naturally across the story, EX Dungeons, and 100-board grinding.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-20",
    "number": 20,
    "name": "Treasure Hunter",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Opened 100 treasure chests.",
    "guideTip": "Unlocks around Volume II if looting dungeons thoroughly (Mimics count!).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-21",
    "number": 21,
    "name": "Treasure Liberator",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Opened every last treasure chest.",
    "guideTip": "Open all 253 chests across 38 areas (Mimics and all 36 EX Dungeon A/B/C/Z chests count; Saronia Docks = 20 exact; remember 9 Jiant town chests and the 3 chests in Secret Quacheon 7). Maxima awards the Treasure Tracker post-True Ending.",
    "watchpoint": true,
    "tags": [
      "base",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "ach-22",
    "number": 22,
    "name": "Sweet Revenge",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated your first murkrift Mirage.",
    "guideTip": "Clear any of the 19 Base Murkrifts. The earliest is the Sharqual Murkrift in Pyreglow Forest Branch 2, Lv. 12–13 (varies across guides).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-23",
    "number": 23,
    "name": "All in a Day’s Murk",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated every last murkrift Mirage.",
    "guideTip": "Defeat all 19 Base Murkrifts: 13 dungeon/town rifts (incl. 5 in Train Graveyard Secret Necropolis) + 6 Lv. 60 Airship World Map rifts in Chapter 21.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-24",
    "number": 24,
    "name": "Thirst for the Undiscovered",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Found the secret area in every dungeon.",
    "guideTip": "Enter all 17 Dungeon Secret Areas — the 17th is Castle Exnine’s Secret Ordeal (Elasmos), which opens after the True Ending.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-25",
    "number": 25,
    "name": "The Power of Fantasy",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Completed your first intervention battle.",
    "guideTip": "Clear Intervention Quest #1 'The Girl Who Forgot Her Name' in Chapter 5.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-26",
    "number": 26,
    "name": "Time Tamperer",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Completed 10 intervention battles.",
    "guideTip": "Clear 10 unique Intervention Quests in the Girl’s Tearoom.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-27",
    "number": 27,
    "name": "Threads of Fate",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Completed 30 intervention battles.",
    "guideTip": "Clear 30 unique Intervention Quests in the Girl’s Tearoom.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-28",
    "number": 28,
    "name": "Transcender of Time",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Completed every last intervention battle.",
    "guideTip": "Complete all 41 Base Intervention Quests in the Girl’s Tearoom (82 Arma Gems). If the Xbox achievement stays locked, clear the three Maxima postgame quests and try replaying the first Tearoom quest for free (reported; exact unlock trigger not confirmed). The three Maxima quests also earn Jewels for ‘Save the World’ and do not count toward the EX Dungeon gate.",
    "watchpoint": true,
    "tags": [
      "base",
      "postgame",
      "watchpoint",
      "platform-specific"
    ]
  },
  {
    "id": "ach-29",
    "number": 29,
    "name": "A Helping Hand",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Fulfilled a townsperson’s request for the first time.",
    "guideTip": "Complete Miniventure #1 'Best Helm in the Realm' in Cornelia (deliver 1 Earth Hammer).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-30",
    "number": 30,
    "name": "People Pleaser",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Fulfilled the requests of every last townsperson in need.",
    "guideTip": "Complete all 35 Miniventures across Grymoire. Keep a Flan in your party for 'Her Jiggly Highness' in Caravan; Fire/Wind Spellstones are always farmable.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-31",
    "number": 31,
    "name": "It’s Just Justice",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Joined forces with Shivalry to defeat the Golden Flan.",
    "guideTip": "Complete Intervention Quest #41 'Cold, Hard Justice' (requires 'A Clash of Swords' + calling Ramuh to the Coliseum).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-32",
    "number": 32,
    "name": "Soul Eater",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Chastised the fugitive Ifreeta.",
    "guideTip": "Complete Intervention Quest #29 'Fire Drill' (requires Five Cogna Lords + calling Ramuh to the Coliseum).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-33",
    "number": 33,
    "name": "The Cranberry Knights",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Got to the bottom of the “phenomenon” at the Coliseum.",
    "guideTip": "Complete Intervention Quest #7 'A Duo of Three' (unlocked after Chapter 10 + Coliseum access).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-34",
    "number": 34,
    "name": "Inking Up a Stink",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated Ultros in Tometown.",
    "guideTip": "Complete Intervention Quest #34 'Operation Opera' (unlocked after Five Cogna Lords + 'Freak of Nature').",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-35",
    "number": 35,
    "name": "An Inseparable Pair",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Teamed up with Gilgamesh to stop the Bahamutian soldier.",
    "guideTip": "Complete Intervention Quest #15 'I Have Awaited This Day...' (Chapter 21).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-36",
    "number": 36,
    "name": "The Dyad’s Servants",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Brought all seven of the Pleiad back in line.",
    "guideTip": "Complete all seven Pleiad battles in the Postscript (4 Tearoom Interventions: Bahamut★, Diabolos★, Leviathan★, Odin★ + Ifrit★, Shiva★, Ramuh★).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-37",
    "number": 37,
    "name": "Nine Lives",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Added Tama’s True Form to your roster.",
    "conditionReal": "Added Tamamohimé to your roster.",
    "guideTip": "Clear the Postscript quest 'Vestiges of Life' to receive the Memento and transfigure Tama.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-38",
    "number": 38,
    "name": "Accursed Man-thing!",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated the Quacho Queen with one of Lann’s attacks.",
    "guideTip": "Lann MUST be unstacked when delivering the killing blow to Quacho Queen in Chapter 18 (refightable anytime by speaking to her as Reynn in Sunken Temple’s throne room).",
    "watchpoint": true,
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "ach-39",
    "number": 39,
    "name": "Never Give Up the Ghost",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated the Undead Princess 10 times.",
    "guideTip": "Replay Intervention Quest #4 'Never Cross the Boss' 10 times (subsequent runs cost 0 Arma Gems) — instant 1-turn clear once overleveled.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-40",
    "number": 40,
    "name": "Love Tap",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated the Princess Goblin using the Warrior of Light’s Champion Medal.",
    "guideTip": "Equip Warrior of Light’s Medal before Intervention Quest #2 'Where Art Thou, Smoochy-Poo?' and land the final hit with Oversoul (freely repeatable if missed).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-41",
    "number": 41,
    "name": "A New Challenger",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Won your first Coliseum battle.",
    "guideTip": "Win any bout in the Coliseum once it opens after Chapter 4.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-42",
    "number": 42,
    "name": "Winning Streak",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated 30 teams at the Coliseum.",
    "guideTip": "Win 30 unique or cumulative Coliseum bouts.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-43",
    "number": 43,
    "name": "Reigning Champ",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated every last opponent in the Coliseum.",
    "guideTip": "Defeat every required Coliseum bout (74 Base bouts on PS4/Vita/Steam; sweep all non-DLC/Maxima bouts as they unlock through Postscript).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-44",
    "number": 44,
    "name": "Across the Unknown",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Braved and completed the new dungeons that appeared.",
    "guideTip": "Clear EX Dungeons A, B, C, and Z in the Girl’s Tearoom (unlocks immediately post-True Ending if all 41 Base Interventions are done).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-45",
    "number": 45,
    "name": "Crossover Cogna",
    "release": "Base",
    "psGrade": "Silver",
    "xboxGamerscore": 30,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated the Cogna known as XG.",
    "guideTip": "Defeat XL boss XG at the end of EX Dungeon Z — Behemonster’s Last Stand + Revenge Blast melts XG easily.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "ach-46",
    "number": 46,
    "name": "Magitek Knight",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Won many times in Sandstalker.",
    "guideTip": "Win 10 Sandstalker matches (Twins’ Room console or Quest #19). Use the B2/D4/A5 formation; win inside Quest #19 with 0 casualties for Maduin Memento.",
    "watchpoint": true,
    "tags": [
      "base",
      "watchpoint"
    ]
  },
  {
    "id": "ach-47",
    "number": 47,
    "name": "Blitzball Ace",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Cleared the sky of uncountable einhänders.",
    "guideTip": "Score 3,000+ points in Einhänder Invasion via the Twins’ Room console (focus 500-pt grey drones).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-48",
    "number": 48,
    "name": "The Fast and the Nebulous",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Reached the final chamber of the Nether Nebula in record time.",
    "guideTip": "Complete Nebula Storm in under 1:00 (60 seconds) without taking knockback hits.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-49",
    "number": 49,
    "name": "Zip Zip WHACK!",
    "release": "Base",
    "psGrade": "Bronze",
    "xboxGamerscore": 10,
    "platforms": [
      "ps4",
      "steam",
      "xbox",
      "switch"
    ],
    "conditionSafe": "Thwacked a whole bunch of cactuars in a single thrashing.",
    "guideTip": "Score 5,000+ points in Whack-a-Cactuar via the Twins’ Room console (prioritize +10s Conductors).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "ach-50",
    "number": 50,
    "name": "Fishing Up a Dream",
    "release": "Maxima",
    "xboxGamerscore": 10,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Fished up Leviathan.",
    "guideTip": "Post-True Ending at Besaid Shore: hit 10,000+ points to trigger the '!' Leviathan bite, then mash all 4 face buttons (zero penalty) to land Leviathan and pass 20,000 points for Noctis’s Jewel.",
    "watchpoint": true,
    "tags": [
      "maxima",
      "postgame",
      "watchpoint",
      "platform-specific"
    ]
  },
  {
    "id": "ach-51",
    "number": 51,
    "name": "Cycle of Battle",
    "release": "Maxima",
    "xboxGamerscore": 30,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated Garland.",
    "guideTip": "Clear all 4 elemental routes (Lich, Marilith, Kraken, Tiamat) inside the Maxima Hidden Dungeon (Crystal Tower Ultima Gate) and defeat Garland + the Four Fiends. Use X-Potion on Lich, then Behemonster + Bahamut★.",
    "tags": [
      "maxima",
      "postgame",
      "platform-specific"
    ]
  },
  {
    "id": "ach-52",
    "number": 52,
    "name": "Nicely Done",
    "release": "Maxima",
    "xboxGamerscore": 30,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Impressed The Creator of Grymoire in Nine Bean Coffee.",
    "conditionReal": "Impressed Enna Kros.",
    "guideTip": "Read Serafie’s 'Challenge from a God' rumor postgame and enter Nine Bean Coffee (North Promenade). Open with Gravity, exhaust Tama’s 8 Timewalks on Serafie with Behemonster/Bahamut★, then finish the creator.",
    "tags": [
      "maxima",
      "postgame",
      "platform-specific"
    ]
  },
  {
    "id": "ach-53",
    "number": 53,
    "name": "Avatar Change",
    "release": "Maxima",
    "xboxGamerscore": 10,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Acquired your first Champion Jewel.",
    "guideTip": "Purchase your first Champion Jewel (Warrior of Light, Refia, or Tifa) for 2 Arma Gems after defeating Mega Red Dragon in Chapter 10.",
    "tags": [
      "maxima",
      "platform-specific"
    ]
  },
  {
    "id": "ach-54",
    "number": 54,
    "name": "Save the World",
    "release": "Maxima",
    "xboxGamerscore": 30,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Acquired all Champion Jewels.",
    "guideTip": "Acquire all 20 Champion Jewels (14 Base + Cecil, Zack, Serah Interventions + Noctis Fishing + Firion’s 5 Old Journalist Notes + Y’shtola’s 5 white cat Old Personal Postings). Watch the 99-Mirajewel cap!",
    "watchpoint": true,
    "tags": [
      "maxima",
      "postgame",
      "watchpoint",
      "platform-specific"
    ]
  },
  {
    "id": "ach-55",
    "number": 55,
    "name": "Dark Dragon",
    "release": "Maxima",
    "xboxGamerscore": 30,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated The Sealed Secret Dragon behind the six Airship Seals.",
    "conditionReal": "Defeated the Immortal Dark Dragon.",
    "guideTip": "Inspect the throne through the Crystal Tower’s stairside purple portal, break all 6 Maxima Airship Elemental Seals (Weight 14–15, 150–200 Resistance), then crush the twin dragons with Dispel + Behemonster Revenge Blast.",
    "tags": [
      "maxima",
      "postgame",
      "platform-specific"
    ]
  },
  {
    "id": "ach-56",
    "number": 56,
    "name": "Bahamutian Redux",
    "release": "Maxima",
    "xboxGamerscore": 30,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Defeated The Enhanced Bahamutian Sovereign for the Secret Ending.",
    "conditionReal": "Defeated the enhanced Brandelis.",
    "guideTip": "Unlocks in Nine Wood Hills Plaza 99 after defeating Garland, the Sealed Secret Dragon, and Nine Bean Coffee. Dispel Phase 1 buffs; in Phase 2 trigger Behemonster Revenge Blast during the 10-turn countdown.",
    "tags": [
      "maxima",
      "postgame",
      "platform-specific"
    ]
  },
  {
    "id": "ach-57",
    "number": 57,
    "name": "Speed Test",
    "release": "Maxima",
    "xboxGamerscore": 10,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Cleared your first Time Attack in the Coliseum.",
    "guideTip": "Beat the target clock on any Coliseum Time Attack bout (level-capped; abilities stay intact!).",
    "tags": [
      "maxima",
      "postgame",
      "platform-specific"
    ]
  },
  {
    "id": "ach-58",
    "number": 58,
    "name": "Speedster",
    "release": "Maxima",
    "xboxGamerscore": 30,
    "platforms": [
      "xbox",
      "switch"
    ],
    "conditionSafe": "Cleared all Time Attacks in the Coliseum.",
    "guideTip": "Beat the target clock on all required Coliseum Time Attacks (109 bouts have Time Attacks; #41 Nebula Nitwits does not). Lv. 99 mastered stacks (Ponini/Holy Dragon + Zapt/Ramuh★) with Death/Ultima/Spellstones + Behemonster crush every clock (worth 30G on Xbox One).",
    "tags": [
      "maxima",
      "postgame",
      "platform-specific"
    ]
  }
];
