import type {
  AbilitySeedEntry,
  ItemEntry,
  MirajewelEntry,
  ShopSectionEntry,
} from '../types/guide';

// Strictly lazy-loaded encyclopedia catalogs (Items, Mirajewels, Ability Seeds & Shops).
// Never eagerly import this file from App.tsx or StorybookHubView.tsx.

export const WOFF_ITEMS: ItemEntry[] = [
  {
    "id": "item-001",
    "name": "Potion",
    "category": "Consumable",
    "effect": "Restores 500 HP to a single target. When used on a stack, this healing amount distributed to all members depends on their Max HP. Inflicts 500 damage to an undead enemy.",
    "buyPrice": "100 Gil",
    "sellPrice": "25 Gil",
    "sources": "Drop: Ahriman, Bablizz, Baby Paleberry, Black Nakk, Chocochick, Cockatrice, Copper Gnome, Daigoro, Dualizard, Flammantoise, Flan, Floating Eye, Fritt, Goblin, Goblin Guard, Magitek Armor, Mandragora, Mel, Moogle, Mini Golem, Mu, Reaver Mu, Red Cap, Sylphine, White Nakk, Zapt; Find: Wellspring Woods, Nether Nebula, Watchplains, Pyreglow Forest, Icicle Ridge, Saronia Docks, Underground Prison, Tometown of the Ancients, EX Dungeon C; Reward: Intervention quest (Subsequent), Coliseum; Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Restores a small amount of HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-002",
    "name": "Hi-Potion",
    "category": "Consumable",
    "effect": "Restores 1,000 HP to a single target. When used on a stack, this healing amount distributed to all members depends on their Max HP. Inflicts 1,000 damage to an undead enemy.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Babyhemoth, Behemoth, Bihydra, Death Machine, Gamit, Ice Bat, Kuza Kit, Lead Gnome, Left Claw, Magic Pot, Magitek Armor, Memecoleous, Moogle, Moomba, Nightsqual, Quachacho, Red Dragon, Right Claw, Searcher, Sharqual, Sistertaur, Werebat; Drop (Nightmare): Ahriman, Bablizz, Baby Paleberry, Black Nakk, Chocochick, Cockatrice, Copper Gnome, Daigoro, Dualizard, Flammantoise, Flan, Floating Eye, Fritt, Goblin, Goblin Guard, Magitek Armor, Mandragora, Mel, Mini Golem, Moogle, Mu, Reaver Mu, Red Cap, Sylphine, White Nakk, Zapt; Find: Dragon Scars, Valley Seven, Phantom Sands, Underground Prison, Train Graveyard, The Sea, Castle Exnine, EX Dungeon C; Reward: Coliseum, Intervention quest, Miniventure; Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Restores a moderate amount of HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-003",
    "name": "X-Potion",
    "category": "Consumable",
    "effect": "Restores all HP to a single target. Inflicts damage to an undead enemy equal to Max HP, up to 99,999.",
    "buyPrice": "10,000 Gil",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Behemonster, Demivampire, Iron Muscles, Left Claw, Mega Nightsqual, Mega Sharqual, Mythril Giant, Yurugu; Find: Big Bridge, Train Graveyard, Sunken Temple, Crystal Tower, Castle Exnine, EX Dungeon A, EX Dungeon C, Hidden Dungeon; Reward: Miniventure, Coliseum; Buy: Chocolatte Mart (Postscript)",
    "notes": "Target: Single. Fully restores HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-004",
    "name": "Half Mega-Potion",
    "category": "Consumable",
    "effect": "Restores 5,000 HP to all targets. When used on stacks, this healing amount distributed to all members depends on their Max HP. Inflicts 5,000 damage to all undead enemies.",
    "buyPrice": "10,000 Gil",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Mecha Choco; Drop (Nightmare): Babyhemoth, Behemoth, Bihydra, Death Machine, Gamit, Ice Bat, Kuza Kit, Largebuncle, Lead Gnome, Left Claw, Magic Pot, Magitek Armor, Memecoleous, Moogle, Moomba, Nightsqual, Ponini, Quachacho, Red Dragon, Right Claw, Searcher, Sharqual, Sistertaur, Werebat; Find: Hidden Dungeon; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (NG+)",
    "notes": "Target: All allies. Restores a moderate amount of HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-005",
    "name": "Mega-Potion",
    "category": "Consumable",
    "effect": "Restores all HP to all targets. Inflicts damage to all undead enemies equal to Max HP, up to 99,999.",
    "sellPrice": "5,000 Gil",
    "sources": "Drop (Nightmare): Mecha Choco; Find: Nether Nebula, Chainroad, Castle Exnine, EX Dungeon B, EX Dungeon C, Hidden Dungeon; Reward: Intervention quest (Initial), Coliseum (Time Attack)",
    "notes": "Target: All allies. Fully restores HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-006",
    "name": "Ether",
    "category": "Consumable",
    "effect": "Restores 4 AP to a single target. Inflicts 4 AP damage to an undead enemy.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Black Chocochick, Mini Flan, Red Captain, Sea Serpent, Sea Snake; Find: Wellspring Woods, Nether Nebula, Watchplains, Pyreglow Forest, Icicle Ridge, Saronia Docks, Dragon Scars, Train Graveyard, The Sea, EX Dungeon C; Reward: Intervention quest, Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 15)",
    "notes": "Target: Single. Restores a small amount of AP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-007",
    "name": "Hi-Ether",
    "category": "Consumable",
    "effect": "Restores 6 AP to a single target. Inflicts 6 AP damage to an undead enemy.",
    "buyPrice": "3,000 Gil",
    "sellPrice": "750 Gil",
    "sources": "Drop: Mordskull, Mimic Jackpot, Water Golem; Drop (Nightmare): Black Chocochick, Mini Flan, Red Captain, Sea Snake; Find: Valley Seven, Phantom Sands, Mako Reactor 0, Train Graveyard, Crystal Tower, Castle Exnine, EX Dungeon A, EX Dungeon C, Hidden Dungeon; Reward: Intervention quest, Miniventure, Coliseum; Buy: Chocolatte Mart (Postscript)",
    "notes": "Target: Single. Restores a moderate amount of AP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-008",
    "name": "Turbo Ether",
    "category": "Consumable",
    "effect": "Restores 8 AP to a single target. Inflicts 8 AP damage to an undead enemy.",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Black Chocochick, Magitek Armor A, Mordskull, Princess Goblin★, Werebat; Drop (Nightmare): Mimic Jackpot, Moomba, Water Golem, Sea Serpent; Find: Saronia Docks, Underground Prison, Train Graveyard, Sunken Temple, Castle Exnine, EX Dungeon A, EX Dungeon C; Reward: Miniventure, Coliseum",
    "notes": "Target: Single. Restores a large amount of AP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-009",
    "name": "Half Mega-Ether",
    "category": "Consumable",
    "effect": "Restores 6 AP to all targets. Inflicts 6 AP damage to all undead enemies.",
    "buyPrice": "20,000 Gil",
    "sellPrice": "5,000 Gil",
    "sources": "Drop: Largebuncle; Drop (Nightmare): Black Chocochick, Magitek Armor A, Princess Goblin★, Werebat; Find: Hidden Dungeon; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (NG+)",
    "notes": "Target: All allies. Restores a moderate amount of AP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-010",
    "name": "Mega-Ether",
    "category": "Consumable",
    "effect": "Restores all AP to all targets. Inflicts 4 AP damage to all undead enemies.",
    "sellPrice": "12,500 Gil",
    "sources": "Drop: Entom Guard; Find: Nether Nebula, Chainroad, Castle Exnine, EX Dungeon A, EX Dungeon B, EX Dungeon C; Reward: Coliseum (Time Attack)",
    "notes": "Target: All allies. Fully restores AP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-011",
    "name": "Phoenix Down",
    "category": "Consumable",
    "effect": "Revives KO'd allies and restores 10% of Max HP.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Adamantoise, Bahamutian Commander, Chocobo, Cocadrille, Cockatrice, Imp, Kupicaroon, Kupirate, Malboro Menace, Minimantoise, Red Captain, Red Dragon, Sphinx; Find: Wellspring Woods, Nether Nebula, Watchplains, Pyreglow Forest, Icicle Ridge, Saronia Docks, Dragon Scars, Valley Seven, Phantom Sands, Underground Prison, Train Graveyard, Sunken Temple; Reward: Intervention quest (Subsequent), Miniventure, Coliseum; Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: All player allies only. Revives KO'd allies and restores a small amount of HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-012",
    "name": "Phoenix Pinion",
    "category": "Consumable",
    "effect": "Revives KO'd allies and restores 50% of Max HP.",
    "buyPrice": "5,000 Gil",
    "sellPrice": "1,250 Gil",
    "sources": "Drop: Holy Dragon, Mega Sharqual; Find: Saronia Docks, Valley Seven, Phantom Sands, Mako Reactor 0, Big Bridge, Train Graveyard, Sunken Temple, Crystal Tower, Castle Exnine, EX Dungeon B, EX Dungeon C, Hidden Dungeon; Reward: Intervention quest, Coliseum; Buy: Chocolatte Mart (Postscript)",
    "notes": "Target: All player allies only. Revives KO'd allies and restores a moderate amount of HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-013",
    "name": "Mega Phoenix",
    "category": "Consumable",
    "effect": "Revives KO'd allies and restores all HP.",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Cerberus, Federation Guard, Giant Goblin, Golden Flan, Grandfenrir, Ifrit★, Iron Giant, King Bomb, Mega Red Dragon, Phoenix, Shiva★, Undead Princess★; Find: Nether Nebula, Big Bridge, Train Graveyard, Chainroad, Crystal Tower, Castle Exnine, EX Dungeon B; Reward: Intervention quest (Initial), Coliseum",
    "notes": "Target: All player allies only. Revives KO'd allies and fully restores HP.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-014",
    "name": "Elixir",
    "category": "Consumable",
    "effect": "Fully restores HP/AP to a single target and removes all status ailments. Inflicts damage to an undead enemy equal to Max HP, up to 99,999, and 4 AP damage.",
    "sellPrice": "12,500 Gil",
    "sources": "Drop: Cactrot, Cactuar, Flan Princess, Gigantrot, Gigantuar, Magic Jar, Magic Pot, Mimic, Mimic Jackpot, Syldra, Sylph; Find: Icicle Ridge, Saronia Docks, Rainbow Shore, Big Bridge, Sunken Temple, Chainroad, Crystal Tower, Castle Exnine, EX Dungeon C, Hidden Dungeon; Reward: Intervention quest (Initial), Coliseum",
    "notes": "Target: Single. Fully restores HP/AP and removes all status ailments.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-015",
    "name": "Megalixir",
    "category": "Consumable",
    "effect": "Fully restores HP/AP to all targets and removes all status ailments. Inflicts damage to all undead enemies equal to Max HP, up to 99,999, and 4 AP damage.",
    "sellPrice": "25,000 Gil",
    "sources": "Drop: Magic Jar; Find: Train Graveyard, Castle Exnine, EX Dungeon B, EX Dungeon C, Hidden Dungeon; Reward: Miniventure, Coliseum (Initial)",
    "notes": "Target: All allies. Fully restores HP/AP and removes all status ailments.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-016",
    "name": "Antidote",
    "category": "Consumable",
    "effect": "Cures Poison for a single target.",
    "buyPrice": "100 Gil",
    "sellPrice": "25 Gil",
    "sources": "Drop: Bihydra, Copper Gnome, Dualizard, Mandragora, Sandicore; Find: Pyreglow Forest; Reward: Coliseum (Subsequent); Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Removes poison.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-017",
    "name": "Eye Drops",
    "category": "Consumable",
    "effect": "Cures Blindness for a single target.",
    "buyPrice": "200 Gil",
    "sellPrice": "50 Gil",
    "sources": "Drop: Black Nakk, Goblin, Goblin Guard, Memecoleous, Red Cap; Find: Watchplains, Phantom Sands, Train Graveyard; Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Removes blindness.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-018",
    "name": "Smelling Salts",
    "category": "Consumable",
    "effect": "Cures Confusion for a single target.",
    "buyPrice": "300 Gil",
    "sellPrice": "75 Gil",
    "sources": "Drop: Ahriman, Bablizz, Blood Eye, Cocadrille, Deathskull, Floating Eye, Fritt, Mindflayer, Sylphine, Water Toad, Wind Toad, Zapt; Find: Babil Region; Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Removes confusion.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-019",
    "name": "Tranquilizer",
    "category": "Consumable",
    "effect": "Cures Berserk for a single target.",
    "buyPrice": "200 Gil",
    "sellPrice": "50 Gil",
    "sources": "Drop: Garchimacera, Imp, Nut Eater, Sea Worm; Find: Mako Reactor 0; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Removes berserk.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-020",
    "name": "Gold Hourglass",
    "category": "Consumable",
    "effect": "Removes Slow for a single target.",
    "buyPrice": "300 Gil",
    "sellPrice": "75 Gil",
    "sources": "Drop: Lesser Coeurl, Mini Flan; Find: Pyreglow Forest, EX Dungeon A; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Removes slow.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-021",
    "name": "Rememb Herbs",
    "category": "Consumable",
    "effect": "Removes Oblivion for a single target.",
    "buyPrice": "300 Gil",
    "sellPrice": "75 Gil",
    "sources": "Drop: Blood Eye, Mu, Reaver Mu; Find: Pyreglow Forest; Reward: Coliseum; Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Removes oblivion.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-022",
    "name": "Pick-Me-Up",
    "category": "Consumable",
    "effect": "Removes Sleep for a single target.",
    "buyPrice": "100 Gil",
    "sellPrice": "25 Gil",
    "sources": "Drop: Moomba, Quacho; Find: Train Graveyard, Sunken Temple; Reward: Intervention quest (Subsequent), Coliseum (Time Attack); Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Removes sleep.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-023",
    "name": "Wobblestopper",
    "category": "Consumable",
    "effect": "Restores a stack's stability.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Baby Paleberry, Baby Tonberry, Babyhemoth, Behemoth, Brothertaur, Chrome Giant, Deathskull, Entom Guard, Ice Bat, Kupirate, Kuza Kit, Lead Gnome, Mel, Mini Golem, Nut Eater, Ponini, Quachacho, Quacho, Right Claw, Sistertaur, Spark Dragon, White Nakk; Find: Nether Nebula, Watchplains, Pyreglow Forest, Icicle Ridge, Saronia Docks, Dragon Scars, Underground Prison, Mako Reactor 0, Sunken Temple, Crystal Tower, Castle Exnine; Reward: Coliseum; Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Completely stabilizes a wobbling stack.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-024",
    "name": "Remedy",
    "category": "Consumable",
    "effect": "Cures Poison, Blindness, Oblivion, Sleep, and Confusion for a single target.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Baby Tonberry, Cactrot, Cactuar, Elasmos, Garchimacera, Ghidra, Korrigan, Lucky Toad, Malboro, Manticore, Paleberry, Ponini, Vampire, Yojimbo; Drop (Nightmare): Ahriman, Bablizz, Bihydra, Black Nakk, Blood Eye, Cocadrille, Copper Gnome, Deathskull, Dualizard, Floating Eye, Fritt, Goblin, Goblin Guard, Lesser Coeurl, Mandragora, Memecoleous, Mindflayer, Mu, Quacho, Reaver Mu, Red Cap, Sandicore, Sylphine, Water Toad, Wind Toad, Zapt; Find: Pyreglow Forest, Saronia Docks, Dragon Scars, Windswept Mire, Phantom Sands, Big Bridge, Train Graveyard, Sunken Temple, Crystal Tower, Castle Exnine; Reward: Intervention quest, Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Removes poison, blindness, oblivion, sleep, and confusion.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-025",
    "name": "Remedy+",
    "category": "Consumable",
    "effect": "Cures all status ailments for a single target.",
    "sellPrice": "750 Gil",
    "sources": "Drop: Faris, Gigantrot, Gigantuar, Lucky Toad, Sylph, Unicorn, Vampire; Drop (Nightmare): Garchimacera, Mini Flan, Nut Eater, Yojimbo; Find: Chainroad, Crystal Tower, Port Besaid, Castle Exnine, EX Dungeon A, Hidden Dungeon; Reward: Miniventure, Intervention quest (Initial)",
    "notes": "Target: Single. Removes all status ailments.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-026",
    "name": "Gysahl Greens",
    "category": "Consumable",
    "effect": "Restores 500 HP to a single target. Used to imprism Chocobo and Boko. Inflicts 500 damage to an undead enemy.",
    "buyPrice": "100 Gil",
    "sellPrice": "25 Gil",
    "sources": "Drop: Boko, Chocobo, Chocochick; Find: Phantom Sands; Reward: Intervention quest (Subsequent); Buy: Chocolatte Mart (after Chapter 6)",
    "notes": "Target: Single. Every chocobo's favorite food.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-027",
    "name": "Bomb Fragment",
    "category": "Combat Item",
    "effect": "Deals 500 Fire -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Bomb, Bombino, Korrigan; Find: Valley Seven; Reward: Miniventure, Intervention quest (Subsequent), Coliseum (Subsequent); Buy: Chocolatte Mart (after Chapter 6)",
    "notes": "Target: Single. Deals a small amount of fire damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-028",
    "name": "Bomb Core",
    "category": "Combat Item",
    "effect": "Deals 1,500 Fire -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Dramut; Drop (Nightmare): Bomb, Bombino, Korrigan; Find: Valley Seven; Reward: Miniventure, Intervention quest (Initial), Coliseum; Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Deals a moderate amount of fire damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-029",
    "name": "Fire Spellstone",
    "category": "Combat Item",
    "effect": "Deals 3,000 Fire -elemental damage to all targets. Damage varies with elemental resistances.",
    "sellPrice": "2,500 Gil",
    "sources": "Drop (Nightmare): Bomb, Bombino, Dramut; Find: Crystal Tower, EX Dungeon C, Hidden Dungeon; Reward: Miniventures, Coliseum",
    "notes": "Target: All enemies. Deals a large amount of fire damage. Farmable from Buer, Nightmare Bombs, and Ifreeta — Taking Care of Bizzy-izzyness V is never missable.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-030",
    "name": "Electro Marble",
    "category": "Combat Item",
    "effect": "Deals 500 Thunder -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Searcher; Find: Underground Prison; Reward: Coliseum; Buy: Chocolatte Mart (after Chapter 6)",
    "notes": "Target: Single. Deals a small amount of thunder damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-031",
    "name": "Lightning Marble",
    "category": "Combat Item",
    "effect": "Deals 1,500 Thunder -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Death Machine, Mimic, Security Eye, Spark Dragon; Drop (Nightmare): Searcher; Find: Underground Prison, Train Graveyard, Sunken Temple; Reward: Coliseum; Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Deals a moderate amount of thunder damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-032",
    "name": "Lightning Spellstone",
    "category": "Combat Item",
    "effect": "Deals 3,000 Thunder -elemental damage to all targets. Damage varies with elemental resistances.",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Kuza Beast; Drop (Nightmare): Death Machine, Mimic, Security Eye, Spark Dragon; Find: Underground Prison, Mako Reactor 0, Crystal Tower, EX Dungeon B; Reward: Miniventure, Coliseum",
    "notes": "Target: All enemies. Deals a large amount of thunder damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-033",
    "name": "Frigicite",
    "category": "Combat Item",
    "effect": "Deals 500 Ice -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Find: Icicle Ridge, Dragon Scars; Reward: Coliseum (Subsequent); Buy: Chocolatte Mart (after Chapter 6)",
    "notes": "Target: Single. Deals a small amount of ice damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-034",
    "name": "Solid Frigicite",
    "category": "Combat Item",
    "effect": "Deals 1,500 Ice -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Demivampire; Find: Icicle Ridge; Reward: Intervention quest, Coliseum (Subsequent); Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Deals a moderate amount of ice damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-035",
    "name": "Ice Spellstone",
    "category": "Combat Item",
    "effect": "Deals 3,000 Ice -elemental damage to all targets. Damage varies with elemental resistances.",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Trihyde, Paleberry King; Drop (Nightmare): Demivampire; Find: Crystal Tower; Reward: Miniventure, Coliseum",
    "notes": "Target: All enemies. Deals a large amount of ice damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-036",
    "name": "Fish Scale",
    "category": "Combat Item",
    "effect": "Deals 500 Water -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Sharqual; Find: Saronia Docks; Reward: Intervention quest (Subsequent), Coliseum; Buy: Chocolatte Mart (after Chapter 6)",
    "notes": "Target: Single. Deals a small amount of water damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-037",
    "name": "Dragon Scale",
    "category": "Combat Item",
    "effect": "Deals 1,500 Water -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Nightsqual, Sea Serpent, Sea Snake, Squidraken; Drop (Nightmare): Sharqual; Find: Dragon Scars; Reward: Intervention quest, Coliseum (Subsequent); Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Deals a moderate amount of water damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-038",
    "name": "Water Spellstone",
    "category": "Combat Item",
    "effect": "Deals 3,000 Water -elemental damage to all targets. Damage varies with elemental resistances.",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Elasmos, Sea Worm; Drop (Nightmare): Devil Wolf, Nightsqual, Sea Serpent, Sea Snake, Squidraken; Find: Saronia Docks, The Sea, EX Dungeon A, Hidden Dungeon; Reward: Miniventure, Intervention quest (Initial), Coliseum",
    "notes": "Target: All enemies. Deals a large amount of water damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-039",
    "name": "Chimeric Wing",
    "category": "Combat Item",
    "effect": "Deals 500 Wind -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Find: Windswept Mire; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 6)",
    "notes": "Target: Single. Deals a small amount of wind damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-040",
    "name": "Dragon Wing",
    "category": "Combat Item",
    "effect": "Deals 1,500 Wind -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Reward: Intervention quest (Subsequent), Coliseum; Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Deals a moderate amount of wind damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-041",
    "name": "Wind Spellstone",
    "category": "Combat Item",
    "effect": "Deals 3,000 Wind -elemental damage to all targets. Damage varies with elemental resistances.",
    "sellPrice": "2,500 Gil",
    "sources": "Find: Hidden Dungeon; Reward: Miniventure, Intervention quest (Initial), Coliseum",
    "notes": "Target: All enemies. Deals a large amount of wind damage. Farmable from Tiamat, Coliseum Time Attacks, and Maxima Hidden Dungeon — The Spellstone Scholar is never missable.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-042",
    "name": "Gaia Drum",
    "category": "Combat Item",
    "effect": "Deals 500 Earth -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Sand Worm; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 6)",
    "notes": "Target: Single. Deals a small amount of earth damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-043",
    "name": "Earth Hammer",
    "category": "Combat Item",
    "effect": "Deals 1,500 Earth -elemental damage to a single target. Damage varies with elemental resistances.",
    "buyPrice": "1,000 Gil",
    "sellPrice": "250 Gil",
    "sources": "Drop: Sand Worm; Drop (Nightmare): Minotaur, Sand Worm; Find: Nether Nebula, Nibelheim; Reward: Coliseum; Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Deals a moderate amount of earth damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-044",
    "name": "Earth Spellstone",
    "category": "Combat Item",
    "effect": "Deals 3,000 Earth -elemental damage to all targets. Damage varies with elemental resistances.",
    "sellPrice": "2,500 Gil",
    "sources": "Drop: Behemonster, Death Searcher, Minotaur, Titan; Drop (Nightmare): Minotaur, Sand Worm; Find: Big Bridge, Hidden Dungeon; Reward: Miniventure, Coliseum",
    "notes": "Target: All enemies. Deals a large amount of earth damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-045",
    "name": "Toy Hammer",
    "category": "Combat Item",
    "effect": "Inflicts minimal physical damage to single target. Deals 0 damage if target has only 1 HP.",
    "buyPrice": "100 Gil",
    "sellPrice": "25 Gil",
    "sources": "Buy: Chocolatte Mart (NG+)",
    "notes": "Target: Single. Inflict nonlethal, neutral physical damage.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-046",
    "name": "Star Curtain",
    "category": "Combat Item",
    "effect": "Bestows Reflect to a single target.",
    "sellPrice": "500 Gil",
    "sources": "Drop: Largebuncle, Squidraken; Find: Saronia Docks, Phantom Sands; Reward: Coliseum (Time Attack)",
    "notes": "Target: Single. Bestows the effects of Reflect.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-047",
    "name": "Healing Spring",
    "category": "Combat Item",
    "effect": "Bestows Regen to a single target.",
    "sellPrice": "250 Gil",
    "sources": "Drop: Mist Dragon, Unicorn; Reward: Coliseum (Time Attack)",
    "notes": "Target: Single. Bestows the effects of Regen.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-048",
    "name": "Protect Stone",
    "category": "Combat Item",
    "effect": "Bestows Protect to a single target.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Flammantoise; Find: Nether Nebula, Big Bridge, Castle Exnine; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 12)",
    "notes": "Target: Single. Bestows the effects of Protect.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-049",
    "name": "Shell Stone",
    "category": "Combat Item",
    "effect": "Bestows Shell to a single target.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Drop: Mythril Giant; Find: Mako Reactor 0, The Sea, Castle Exnine; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 12)",
    "notes": "Target: Single. Bestows the effects of Shell.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-050",
    "name": "Haste Stone",
    "category": "Combat Item",
    "effect": "Bestows Haste to a single target.",
    "sellPrice": "750 Gil",
    "sources": "Drop: Devil Wolf, Magna Roader (all); Find: Saronia Docks, Castle Exnine, EX Dungeon B; Reward: Intervention quest (Initial)",
    "notes": "Target: Single. Bestows the effects of Haste.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-051",
    "name": "Poison Fang",
    "category": "Combat Item",
    "effect": "Sometimes inflicts Poison to a single target.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Sometimes inflicts poison.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-052",
    "name": "Flash Bomb",
    "category": "Combat Item",
    "effect": "Sometimes inflicts Blindness to a single target.",
    "buyPrice": "600 Gil",
    "sellPrice": "150 Gil",
    "sources": "Find: Valley Seven, EX Dungeon B; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Sometimes inflicts blindness.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-053",
    "name": "Loco Weed",
    "category": "Combat Item",
    "effect": "Sometimes inflicts Confusion to a single target.",
    "buyPrice": "800 Gil",
    "sellPrice": "200 Gil",
    "sources": "Find: Pyreglow Forest, EX Dungeon A; Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Sometimes inflicts confusion.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-054",
    "name": "War Gong",
    "category": "Combat Item",
    "effect": "Sometimes inflicts Berserk to a single target.",
    "buyPrice": "700 Gil",
    "sellPrice": "175 Gil",
    "sources": "Find: EX Dungeon B; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Sometimes inflicts berserk.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-055",
    "name": "Dream Powder",
    "category": "Combat Item",
    "effect": "Sometimes inflicts Sleep to a single target.",
    "buyPrice": "600 Gil",
    "sellPrice": "150 Gil",
    "sources": "Find: EX Dungeon C; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Sometimes inflicts sleep.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-056",
    "name": "Spider Silk",
    "category": "Combat Item",
    "effect": "Sometimes inflicts Slow to a single target.",
    "buyPrice": "500 Gil",
    "sellPrice": "125 Gil",
    "sources": "Reward: Intervention quest (Initial), Coliseum (Time Attack); Buy: Chocolatte Mart (after Chapter 9)",
    "notes": "Target: Single. Sometimes inflicts the effects of Slow.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-057",
    "name": "Holy Torch",
    "category": "Combat Item",
    "effect": "Bestows Dispel to all targets.",
    "sellPrice": "750 Gil",
    "sources": "Drop: Yurugu; Find: Saronia Docks, Sunken Temple; Reward: Intervention quest (Initial), Coliseum (Time Attack)",
    "notes": "Target: All enemies. Bestows the effects of Dispel.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-058",
    "name": "Lethean Chime",
    "category": "Combat Item",
    "effect": "Sometimes inflicts Oblivion to a single target.",
    "buyPrice": "800 Gil",
    "sellPrice": "200 Gil",
    "sources": "Find: Phantom Sands; Reward: Coliseum (Time Attack); Buy: Chocolatte Mart, Underground Prison Shop",
    "notes": "Target: Single. Sometimes inflicts oblivion.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-059",
    "name": "Teleport Stone",
    "category": "Prism & Key",
    "effect": "Returns the player back to the entrance of a dungeon. Does not work in Nine Wood Hills.",
    "sources": "Find: Forest Lake",
    "notes": "A mysterious stone that returns you to a dungeon's entrance.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-060",
    "name": "Seraphone",
    "category": "Prism & Key",
    "effect": "Allows the player to access their Prism Case outside Serafie, a Save Crystal or Gate. Can only have three.",
    "buyPrice": "3,000 Gil",
    "sellPrice": "750 Gil",
    "sources": "Obtain: Meet Serafie in Chapter 1; Find: Hidden Dungeon; Buy: Chocolatte Mart",
    "notes": "Lets you call Serafie and access the Prism Case.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-061",
    "name": "Rename Prism",
    "category": "Prism & Key",
    "effect": "Allows the player to rename their Mirage, with a maximum of 10 characters. Cannot revert name back to the default, however.",
    "sources": "Find: Sherlotta's Solace",
    "notes": "Allows you to change a Mirage's name.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-062",
    "name": "Treasure Tracker",
    "category": "NG+ / Maxima",
    "effect": "Makes a certain noise depending of the proximity of any treasure chests in dungeons.",
    "sources": "Obtain: Clear Postscript, Maxima version only.",
    "notes": "Checks whether unopened chests are nearby. Reusable Maxima radar: reports No Signal (clear), Faint Sound (another room), or Loud Sound (current room).",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "item-063",
    "name": "Zebrapple",
    "category": "Prism & Key",
    "effect": "Temporarily increases EXP earned in battle.",
    "sources": "Dropped by Mandragora / Korrigan or found in Wellspring Woods / Watchplains.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-064",
    "name": "Pixie Stone",
    "category": "Prism & Key",
    "effect": "Fills the player's Champion Gauge by 1.",
    "sources": "Found in Pyreglow Forest or dropped by Sylph / Moogle Mirages.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-065",
    "name": "Glowshroom",
    "category": "Prism & Key",
    "effect": "Temporarily makes imprisming Mirages easier.",
    "sources": "Found in The Windswept Mire / Sunken Temple or dropped by Flan Mirages.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-066",
    "name": "Mover",
    "category": "Prism & Key",
    "effect": "Increases SP for all the player's current Mirages by 1.",
    "sources": "Special Mirage-feeding/utility treasure from endgame dungeons and quests.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "item-067",
    "name": "Transfig Fruit",
    "category": "NG+ / Maxima",
    "effect": "A fruit to transfig Mirages while away from the Prism Case.",
    "sources": "Maxima overworld sparkle pickups, Coliseum rewards, and postgame drops.",
    "tags": [
      "maxima",
      "postgame"
    ]
  }
];

export const MIRAJEWELS: MirajewelEntry[] = [
  {
    "id": "jewel-001",
    "name": "Fire Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Fire.",
    "source": "Mirage Board: Red Captain",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-002",
    "name": "Fira Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Fira.",
    "source": "Mirage Board: Affrite, Red Dragon",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-003",
    "name": "Firaga Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Firaga.",
    "source": "Mirage Board: King Bomb",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-004",
    "name": "Blizzard Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Blizzard.",
    "source": "Mirage Board: Quachacho",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-005",
    "name": "Blizzara Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Blizzara.",
    "source": "Mirage Board: Mishiva",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-006",
    "name": "Blizzaga Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Blizzaga.",
    "source": "Mirage Board: Demivampire, Shiva-Ixion",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-007",
    "name": "Thunder Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Thunder.",
    "source": "Mirage Board: Right Claw",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-008",
    "name": "Thundara Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Thundara.",
    "source": "Mirage Board: Zaphr, Mel",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-009",
    "name": "Thundaga Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Thundaga.",
    "source": "Mirage Board: Ramuh★",
    "twinRestriction": "Either",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-010",
    "name": "Water Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Water.",
    "source": "Mirage Board: Quacho, Sea Snake",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-011",
    "name": "Watera Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Watera.",
    "source": "Mirage Board: Water Golem, Kupicaroon",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-012",
    "name": "Waterga Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Waterga.",
    "source": "Mirage Board: Quacho Queen★, Kraken",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-013",
    "name": "Aero Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Aero.",
    "source": "Mirage Board: Golem Head, Sylphine",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-014",
    "name": "Aerora Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Aerora.",
    "source": "Mirage Board: Valefor, Wind Toad",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-015",
    "name": "Aeroga Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Aeroga.",
    "source": "Mirage Board: Diva Serafie",
    "twinRestriction": "Either",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-016",
    "name": "Quake Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Quake.",
    "source": "Mirage Board: Maduin",
    "twinRestriction": "Either",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-017",
    "name": "Bio Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Bio.",
    "source": "Mirage Board: Malboro Menace",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-018",
    "name": "Drain Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Drain.",
    "source": "Mirage Board: Mordskull",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-019",
    "name": "Syphon Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Syphon.",
    "source": "Mirage Board: Mimic",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-020",
    "name": "Death Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Death.",
    "source": "Mirage Board: Undead Princess",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-021",
    "name": "Meteor Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Meteor.",
    "source": "Mirage Board: Omega God",
    "twinRestriction": "Either",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-022",
    "name": "Flare Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Flare.",
    "source": "Mirage Board: Bahamut★",
    "twinRestriction": "Either",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-023",
    "name": "Holy Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Holy.",
    "source": "Mirage Board: Holy Dragon",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-024",
    "name": "Ultima Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Ultima.",
    "source": "Mirage Board: Ultima Weapon",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-025",
    "name": "Cure Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Cure.",
    "source": "Mirage Board: Moogle, 2P Serafie",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-026",
    "name": "Cura Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Cura.",
    "source": "Mirage Board: Asterius, White Chocobo",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-027",
    "name": "Curaga Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Curaga.",
    "source": "Pickup / Boss: The Sunken Temple · Mirage Board: Kaguya Flan",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-028",
    "name": "Regen Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Regen.",
    "source": "Mirage Board: Topaz Carbuncle, Unicorn",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-029",
    "name": "Esuna Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Esuna.",
    "source": "Mirage Board: Malboro",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-030",
    "name": "Raise Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Raise.",
    "source": "Mirage Board: Memecoleous",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-031",
    "name": "Arise Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Arise.",
    "source": "Pickup / Boss: EX Dungeon B · Mirage Board: Iris",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "jewel-032",
    "name": "Protect Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Protect.",
    "source": "Mirage Board: Goblin Guard",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-033",
    "name": "Shell Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Shell.",
    "source": "Mirage Board: Mythril Giant",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-034",
    "name": "Haste Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Haste.",
    "source": "Mirage Board: Fenrir, Mecha Choco",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-035",
    "name": "Slow Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Slow.",
    "source": "Mirage Board: Left Claw",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-036",
    "name": "Reflect Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Reflect.",
    "source": "Mirage Board: Buer",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-037",
    "name": "Dispel Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Dispel.",
    "source": "Mirage Board: Ahriman",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-038",
    "name": "Libra Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Libra.",
    "source": "Pickup / Boss: The Nether Nebula · Mirage Board: Mu",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-039",
    "name": "Berserk Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Berserk.",
    "source": "Mirage Board: Garchimacera",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-040",
    "name": "Bravery Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Bravery.",
    "source": "Mirage Board: Kobold Mimic, War Machine",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-041",
    "name": "Faith Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Faith.",
    "source": "Mirage Board: Death Machine",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-042",
    "name": "Balance Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Balance.",
    "source": "Mirage Board: Flammantoise",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-043",
    "name": "Balancega Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Balancega.",
    "source": "Mirage Board: Flan Princess",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-044",
    "name": "Sleep Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Sleep.",
    "source": "Mirage Board: Imp",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-045",
    "name": "Confuse Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Confuse.",
    "source": "Mirage Board: Sphinx",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-046",
    "name": "Banish Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Banish.",
    "source": "Mirage Board: Gilgamesh",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-047",
    "name": "Banishra Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Banishra.",
    "source": "Mirage Board: Paleberry",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap).",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-048",
    "name": "Abyss Mirajewel",
    "category": "Active",
    "effect": "Allows Lann or Reynn to use Abyss.",
    "source": "Mirage Board: Ultros★",
    "twinRestriction": "Either",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-049",
    "name": "HP+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's maximum HP by 5%.",
    "source": "Mirage Board: Nirvalefor, 2P Tama",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-050",
    "name": "HP++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's maximum HP by 10%.",
    "source": "Mirage Board: Mecha Chocobo★, XG, Dramut",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-051",
    "name": "HP+++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's maximum HP by 25%.",
    "source": "Mirage Board: Largebuncle",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-052",
    "name": "Strength+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Strength by 5.",
    "source": "Mirage Board: Behemoth",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-053",
    "name": "Strength++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Strength by 10.",
    "source": "Mirage Board: Omega, Minotaur",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-054",
    "name": "Magic+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Magic by 5.",
    "source": "Mirage Board: Mo",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-055",
    "name": "Magic++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Magic by 10.",
    "source": "Mirage Board: Kuza Beast, Crimson Armor, Dark Behemoth, Devil Wolf",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-056",
    "name": "Defense+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Defense by 5.",
    "source": "Pickup / Boss: Icicle Ridge · Mirage Board: Mini Golem",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-057",
    "name": "Defense++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Defense by 10.",
    "source": "Mirage Board: Omega Bane, Adamantoise, Ponini",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-058",
    "name": "Magic Defense+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Magic Defense by 5.",
    "source": "Mirage Board: Miney",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-059",
    "name": "Magic Defense++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Magic Defense by 10.",
    "source": "Mirage Board: Iron Muscles",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-060",
    "name": "Agility+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Agility by 3.",
    "source": "Pickup / Boss: The Train Graveyard · Mirage Board: Hyperion, Magitek Armor P",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-061",
    "name": "Agility++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Agility by 7.",
    "source": "Pickup / Boss: EX Dungeon C · Mirage Board: Astraea",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "jewel-062",
    "name": "Accuracy+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Slightly raises Lann or Reynn's Accuracy.",
    "source": "Mirage Board: Chocobo, Gigantrot",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-063",
    "name": "Accuracy++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Accuracy.",
    "source": "Mirage Board: Ghidra",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-064",
    "name": "Evasion+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Slightly raises Lann or Reynn's Evasion.",
    "source": "Mirage Board: Einhänder, Cactuar Johnny, Moomba",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-065",
    "name": "Evasion++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Evasion.",
    "source": "Mirage Board: Master Cactuar",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-066",
    "name": "Critical+ Mirajewel",
    "category": "Stat Boost",
    "effect": "Slightly raises Lann or Reynn's Critical.",
    "source": "Mirage Board: Tonberry, Mega Sharqual",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-067",
    "name": "Critical++ Mirajewel",
    "category": "Stat Boost",
    "effect": "Raises Lann or Reynn's Critical.",
    "source": "Mirage Board: Elefenrir, Master Tonberry, Red Bonnetberry",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-068",
    "name": "Fire Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Fire Resistance by 25.",
    "source": "Mirage Board: Gleed, Phoenix, Ifrit★, Ifreeta★",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-069",
    "name": "Fire Resistance++ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Fire Resistance by 50.",
    "source": "Mirage Board: Marilith",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-070",
    "name": "Ice Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Ice Resistance by 25.",
    "source": "Mirage Board: Shivverina, Shivalry★, Sky Dragon",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-071",
    "name": "Thunder Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Thunder Resistance by 25.",
    "source": "Mirage Board: Voultr, Metalliskull",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-072",
    "name": "Wind Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Wind Resistance by 25.",
    "source": "Mirage Board: Trihyde",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-073",
    "name": "Water Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Water Resistance by 25.",
    "source": "Mirage Board: Sea Serpent, Leviathan★",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-074",
    "name": "Water Resistance++ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Water Resistance by 50.",
    "source": "Mirage Board: Syldra★",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-075",
    "name": "Earth Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Earth Resistance by 25.",
    "source": "Mirage Board: Sand Worm",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-076",
    "name": "Light Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Light Resistance by 25.",
    "source": "Mirage Board: Cenchos",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-077",
    "name": "Dark Resistance+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Dark Resistance by 25.",
    "source": "Mirage Board: Vampire",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-078",
    "name": "Dark Resistance++ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Dark Resistance by 50.",
    "source": "Mirage Board: Lich, Garland",
    "twinRestriction": "Either",
    "notes": "Yes, but only with two unique Mirages. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-079",
    "name": "All Resistances+ Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's resistance to all elements by 5.",
    "source": "Mirage Board: Tamamohimé",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-080",
    "name": "Resist Stun Mirajewel",
    "category": "Passive",
    "effect": "Protects against Stun.",
    "source": "Mirage Board: Flan",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-081",
    "name": "Resist Poison Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Poison to 100.",
    "source": "Mirage Board: Chrome Giant",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-082",
    "name": "Resist Confusion Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Confusion to 100.",
    "source": "Mirage Board: Lucky Toad",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-083",
    "name": "Resist Sleep Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Sleep to 100.",
    "source": "Mirage Board: Nightmare, Diabolos★",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-084",
    "name": "Resist Blindness Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Blindness to 100.",
    "source": "Mirage Board: Sea Worm",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-085",
    "name": "Resist Oblivion Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Oblivion to 100.",
    "source": "Mirage Board: Undead Princess★",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-086",
    "name": "Resist Berserk Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Berserk to 100.",
    "source": "Mirage Board: Magna Roader (Purple)",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-087",
    "name": "Resist Slow Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Slow to 100.",
    "source": "Mirage Board: Shiva★",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-088",
    "name": "Resist Strength ↓ Mirajewel",
    "category": "Passive",
    "effect": "Protects against Strength ↓.",
    "source": "Mirage Board: Odin★",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-089",
    "name": "Resist Defense ↓ Mirajewel",
    "category": "Passive",
    "effect": "Protects against Defense ↓.",
    "source": "Mirage Board: Mimic Jackpot",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-090",
    "name": "Resist Magic ↓ Mirajewel",
    "category": "Passive",
    "effect": "Protects against Magic ↓.",
    "source": "Mirage Board: Ramewl★",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-091",
    "name": "Resist Magic Defense ↓ Mirajewel",
    "category": "Passive",
    "effect": "Protects against Magic Defense ↓.",
    "source": "Mirage Board: Princess Goblin★",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-092",
    "name": "Resist Accuracy ↓ Mirajewel",
    "category": "Passive",
    "effect": "Protects against Accuracy ↓.",
    "source": "Mirage Board: Boko",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-093",
    "name": "Resist Evasion ↓ Mirajewel",
    "category": "Passive",
    "effect": "Protects against Evasion ↓.",
    "source": "Mirage Board: Magna Roader (Yellow)",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-094",
    "name": "Safety Bit Mirajewel",
    "category": "Passive",
    "effect": "Raises Lann or Reynn's Resistance to Death when low on HP.",
    "source": "Mirage Board: Kyubi",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-095",
    "name": "Stealth Mirajewel",
    "category": "Passive",
    "effect": "Lowers the chances of random enemy encounters. Effect is stacked when a duplicate Mirajewel is equipped by the other sibling.",
    "source": "Pickup / Boss: Big Bridge",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.; Decreases enemy encounters.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-096",
    "name": "Vigilance Mirajewel",
    "category": "Passive",
    "effect": "Prevents enemy ambushes. Effect is stacked when a duplicate Mirajewel is equipped by the other sibling.",
    "source": "Mirage Board: Magna Roader (Red)",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.; Prevents enemy ambushes.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-097",
    "name": "First Strike Mirajewel",
    "category": "Passive",
    "effect": "Increases the chances of a preemptive battle. Effect is stacked when a duplicate Mirajewel is equipped by the other sibling.",
    "source": "Mirage Board: Mega Nightsqual",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-098",
    "name": "Lure Mirajewel",
    "category": "Passive",
    "effect": "Increases the chances of random enemy encounters. Effect is stacked when a duplicate Mirajewel is equipped by the other sibling.",
    "source": "Pickup / Boss: The Phantom Sands",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.; Increases enemy encounters.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-099",
    "name": "EXP Boost Mirajewel",
    "category": "Passive",
    "effect": "Increases the intake of EXP earned for battle participants by 5%. Effect is stacked when a duplicate Mirajewel is equipped by the other sibling, for a total of 10%.",
    "source": "Pickup / Boss: EX Dungeon A",
    "twinRestriction": "Either",
    "notes": "No. While equipped, grants Lann or Reynn the effects of this ability.; Raises the EXP intake of battle participants.",
    "tags": [
      "base",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "jewel-100",
    "name": "Gilfinder Mirajewel",
    "category": "Passive",
    "effect": "Increases the gil earned in battles by 30%. Effect is stacked when a duplicate Mirajewel is equipped by the other sibling, for a total of 60%.",
    "source": "Mirage Board: Master Moogle, Gamit",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.; Increases the amount of gil obtained in battle.",
    "tags": [
      "base",
      "maxima"
    ]
  },
  {
    "id": "jewel-101",
    "name": "Treasure Hunter Mirajewel",
    "category": "Passive",
    "effect": "Increases the chances to earn enemies’ dropped items. Effect is stacked when a duplicate Mirajewel is equipped by the other sibling.",
    "source": "Mirage Board: Gigantuar",
    "twinRestriction": "Either",
    "notes": "Duplicate copies obtainable in New Game+ or additional boards (watch the 99-Mirajewel inventory cap). While equipped, grants Lann or Reynn the effects of this ability.; Raises the chance that enemies will drop rare items.",
    "tags": [
      "base"
    ]
  },
  {
    "id": "jewel-102",
    "name": "Read Ahead Mirajewel",
    "category": "Passive",
    "effect": "Greatly lowers the chances of random enemy encounters.",
    "source": "Pickup / Boss: Wellspring Woods (New Game+ only)",
    "twinRestriction": "Either",
    "notes": "?. While equipped, grants Lann or Reynn the effects of this ability.; Greatly decreases enemy encounters.",
    "tags": [
      "base",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "jewel-103",
    "name": "Initial Haste Mirajewel",
    "category": "Passive",
    "effect": "Grants Lann or Reynn the Haste status at the beginning of battles.",
    "source": "Pickup / Boss: ? ? ?, defeat The Immortal Dark Dragon",
    "twinRestriction": "Either",
    "notes": "No; does not have a duplicate in New Game+. While equipped, grants Lann or Reynn the effects of this ability.; Bestows haste at the start of battle.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "jewel-104",
    "name": "Initial Regen Mirajewel",
    "category": "Passive",
    "effect": "Grants Lann or Reynn the Regen status at the beginning of battles.",
    "source": "Pickup / Boss: Nine Bean Coffee, defeat Enna Kros",
    "twinRestriction": "Either",
    "notes": "No; does not have a duplicate in New Game+. While equipped, grants Lann or Reynn the effects of this ability.; Bestows regen at the start of battle.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "jewel-105",
    "name": "Conserve AP Mirajewel",
    "category": "Passive",
    "effect": "Reduces the AP cost for all of Lann or Reynn's abilities by 1.",
    "source": "Pickup / Boss: Plaza 99, defeat Exnine Bahamut second time",
    "twinRestriction": "Either",
    "notes": "No; does not have a duplicate in New Game+. While equipped, grants Lann or Reynn the effects of this ability.; All AP costs reduced by 1.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "jewel-106",
    "name": "Warrior of Light's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Shining Wave · Passive: Enhanced Light · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Mega Red Dragon in The Dragon Scars (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" Battle \" from Final Fantasy. While equipped, grants Lann the abilities Shining Wave and Enhanced Light.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-107",
    "name": "Refia's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Passive: Refia's Support, Enhanced Cure · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Mega Red Dragon in The Dragon Scars (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" Battle 1 \" from Final Fantasy III. While equipped, grants Reynn the abilities Refia's Support and Enhanced Cure.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-108",
    "name": "Tifa's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Beat Rush · Passive: Strength++ · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Mega Red Dragon in The Dragon Scars (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" Let the Battles Begin! \" from Final Fantasy VII. While equipped, grants Reynn the abilities Beat Rush and Strength++.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-109",
    "name": "Snow's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Froststrike · Passive: Enhanced Ice · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Golden Flan in The Windswept Mire (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \"Snow's Theme\" from Final Fantasy XIII. While equipped, grants Lann the abilities Froststrike and Enhanced Ice.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-110",
    "name": "Lightning's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Flourish of Steel · Passive: Enhanced Thunder · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat the three Sand Worms in The Phantom Sands (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" Blinded By Light \" from Final Fantasy XIII. While equipped, grants Reynn the abilities Flourish of Steel and Enhanced Thunder.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-111",
    "name": "Squall's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Rough Divide · Passive: Critical AP Hike · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Death Machine in the Underground Prison (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" Don't Be Afraid \" from Final Fantasy VIII. While equipped, grants Lann the abilities Rough Divide and Critical AP Hike.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-112",
    "name": "Shelke's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Dispel · Passive: SND · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Obtain the Key of Earth in Figaro Castle (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \"A Girl Named Shelke\" from Dirge of Cerberus -Final Fantasy VII-. While equipped, grants Reynn the abilities Dispel and SND.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-113",
    "name": "Bartz's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Passive: Mimic, Element Absorber · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Gilgamesh in Big Bridge (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" Clash on the Big Bridge \" from Final Fantasy V. While equipped, grants Lann the abilities Mimic and Element Absorber.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-114",
    "name": "Cloud's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Slayer · Passive: Strength++ · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Vampire Prime in The Train Graveyard (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" Fight On! \" from Final Fantasy VII. While equipped, grants Lann the abilities Slayer and Strength++.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-115",
    "name": "Celes's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Spinning Edge · Passive: Cornered Beast · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Defeat Vampire Prime in The Train Graveyard (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" Battle to the Death \" from Final Fantasy VI. While equipped, grants Reynn the abilities Spinning Edge and Cornered Beast.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-116",
    "name": "Shantotto's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Passive: Manafont, Strategic AP Hike · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Create pathway to Nonary Region with the Four Keys of Prophecy (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" Awakening \" from Final Fantasy XI. While equipped, grants Reynn the abilities Manafont and Strategic AP Hike.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-117",
    "name": "Tidus's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Spiral Cut · Passive: Enhanced Water · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Create pathway to Nonary Region with the Four Keys of Prophecy (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" To Zanarkand \" / \"Blitz Off!\" from Final Fantasy X. While equipped, grants Lann the abilities Spiral Cut and Enhanced Water.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-118",
    "name": "Terra's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Riot Blade · Passive: SOS Magic Boost · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Talk to Hauyn in Balamb Garden for the first time, in Chapter 20 (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" The Decisive Battle \" from Final Fantasy VI. While equipped, grants Reynn the abilities Riot Blade and SOS Magic Boost.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-119",
    "name": "Yuna's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Cheer · Passive: Enhanced Cure · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Talk to Hauyn in Balamb Garden for the first time, in Chapter 20 (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \"The Sending\" from Final Fantasy X. While equipped, grants Reynn the abilities Cheer and Enhanced Cure.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-120",
    "name": "Noctis's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Shift Break · Passive: Agility++ · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Besaid Shore Fishing minigame (Maxima postgame): reach 10,000+ pts to hook Leviathan, whose catch bonus pushes final score past 20,000 pts and awards the Jewel directly.",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \"Veiled in Black\" from Final Fantasy XV. While equipped, grants Lann the abilities Shift Break and Agility++. Keep Mirajewel inventory under 99 before starting the fishing run.",
    "tags": [
      "maxima",
      "postgame",
      "watchpoint"
    ]
  },
  {
    "id": "jewel-121",
    "name": "Serah's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Ultima Arrow · Passive: Endless Blessings · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Clear the \" Angel in the Flower Field \" Intervention Quest, after clearing the Postscript (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" Blinded By Light \" from Final Fantasy XIII. While equipped, grants Reynn the abilities Ultima Arrow and Endless Blessings.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "jewel-122",
    "name": "Cecil's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Passive: Guard, SOS Regen · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Clear the \" Bloom in the Moonlight \" Intervention Quest (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" Battle 2 \" from Final Fantasy IV. While equipped, grants Lann the abilities Guard and SOS Regen.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "jewel-123",
    "name": "Zack's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Slash Flurry · Passive: Strength++ · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Clear the \" SOLDIER Honor \" Intervention Quest (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" Fight On! \" from Final Fantasy VII. While equipped, grants Lann the abilities Slash Flurry and Strength++.",
    "tags": [
      "maxima",
      "postgame"
    ]
  },
  {
    "id": "jewel-124",
    "name": "Firion's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Ultima 1 · Passive: Conserve Item · Permanent Lann Lilikin Avatar Change (0 gauge cost)",
    "source": "Collect all five Old Journalist Notes (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Lann",
    "notes": "Battle BGM swap: \" The Rebel Army \" from Final Fantasy II. While equipped, grants Lann the abilities Ultima 1 and Conserve item.",
    "tags": [
      "maxima"
    ]
  },
  {
    "id": "jewel-125",
    "name": "Y'shtola's Champion Jewel",
    "category": "Champion Jewel",
    "effect": "Active: Ethereal Pulse · Passive: HP++ · Permanent Reynn Lilikin Avatar Change (0 gauge cost)",
    "source": "Collect all five Old Personal Postings (buy from Girl Who Forgot Her Name for 2 Arma Gems).",
    "twinRestriction": "Reynn",
    "notes": "Battle BGM swap: \" Torn from the Heavens \" from Final Fantasy XIV. While equipped, grants Reynn the abilities Ethereal Pulse and HP++.",
    "tags": [
      "maxima"
    ]
  }
];

export const ABILITY_SEEDS: AbilitySeedEntry[] = [
  {
    "id": "seed-001",
    "name": "Fire Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Fire.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "3,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-002",
    "name": "Fira Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Fira.",
    "source": "Reward: The Coliseum, Miniventure; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-003",
    "name": "Firaga Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Firaga.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (Postscript)",
    "cost": "50,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-004",
    "name": "Blizzard Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Blizzard.",
    "source": "Find: Icicle Ridge; Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "3,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-005",
    "name": "Blizzara Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Blizzara.",
    "source": "Reward: The Coliseum, Intervention Quest; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-006",
    "name": "Blizzaga Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Blizzaga.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (Postscript)",
    "cost": "50,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-007",
    "name": "Thunder Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Thunder.",
    "source": "Find: Pyreglow Forest; Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "3,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-008",
    "name": "Thundara Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Thundara.",
    "source": "Reward: The Coliseum, Miniventure, Intervention Quest; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-009",
    "name": "Thundaga Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Thundaga.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (Postscript)",
    "cost": "50,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-010",
    "name": "Water Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Water.",
    "source": "Find: Saronia Harbor; Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "3,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-011",
    "name": "Watera Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Watera.",
    "source": "Reward: The Coliseum, Intervention Quest; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-012",
    "name": "Waterga Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Waterga.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (Postscript)",
    "cost": "50,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-013",
    "name": "Aero Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Aero.",
    "source": "Find: The Windswept Mire; Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "3,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-014",
    "name": "Aerora Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Aerora.",
    "source": "Reward: The Coliseum, Miniventure; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-015",
    "name": "Aeroga Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Aeroga.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (after Postscript)",
    "cost": "50,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-016",
    "name": "Quake Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Quake.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-017",
    "name": "Bio Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Bio.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-018",
    "name": "Drain Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Drain.",
    "source": "Reward: The Coliseum, Miniventure; Shop: Chocolatte Mart (after Chapter 9)",
    "cost": "30,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-019",
    "name": "Death Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Death.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-020",
    "name": "Meteor Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Meteor.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-021",
    "name": "Flare Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Flare.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-022",
    "name": "Holy Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Holy.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-023",
    "name": "Ultima Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Ultima.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "15 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-024",
    "name": "Cure Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Cure.",
    "source": "Find: The Watchplains, The Dragon Scars; Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "3,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-025",
    "name": "Cura Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Cura.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-026",
    "name": "Curaga Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Curaga.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (Postscript)",
    "cost": "50,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-027",
    "name": "Regen Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Regen.",
    "source": "Reward: Miniventure; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-028",
    "name": "Esuna Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Esuna.",
    "source": "Reward: Miniventure; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-029",
    "name": "Raise Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Raise.",
    "source": "Find: The Phantom Sands; Reward: Intervention Quest; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-030",
    "name": "Arise Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Arise.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-031",
    "name": "Protect Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Protect.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-032",
    "name": "Shell Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Shell.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-033",
    "name": "Haste Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Haste.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-034",
    "name": "Slow Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Slow.",
    "source": "Reward: The Coliseum, Miniventure; Shop: Chocolatte Mart",
    "cost": "20,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-035",
    "name": "Reflect Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Reflect.",
    "source": "Reward: Miniventure, Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-036",
    "name": "Dispel Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Dispel.",
    "source": "Reward: The Coliseum, Miniventure; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-037",
    "name": "Libra Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Libra.",
    "source": "Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "500 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-038",
    "name": "Berserk Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Berserk.",
    "source": "Reward: Miniventures; Shop: Chocolatte Mart (after Chapter 15)",
    "cost": "30,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-039",
    "name": "Bravery Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Bravery.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-040",
    "name": "Faith Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Faith.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-041",
    "name": "Balance Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Balance.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (after Chapter 6)",
    "cost": "3,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-042",
    "name": "Balancega Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Balancega.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (Postscript)",
    "cost": "50,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-043",
    "name": "Sleep Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Sleep.",
    "source": "Shop: Chocolatte Mart",
    "cost": "30,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-044",
    "name": "Confuse Seed",
    "category": "Support",
    "effect": "Allows a Mirage to use Confuse.",
    "source": "Reward: Intervention Quest; Shop: Chocolatte Mart (after Chapter 9)",
    "cost": "30,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-045",
    "name": "Banish Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Banish.",
    "source": "Shop: Chocolatte Mart (after Chapter 9)",
    "cost": "6,000 Gil",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-046",
    "name": "Banishra Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Banishra.",
    "source": "Reward: The Coliseum; Shop: Chocolatte Mart (After Postscript)",
    "cost": "30,000 Gil",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-047",
    "name": "Abyss Seed",
    "category": "Magic",
    "effect": "Allows a Mirage to use Abyss.",
    "source": "Reward: Miniventure; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-048",
    "name": "HP+ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's maximum HP by 5%.",
    "source": "Find: Pyreglow Forest; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-049",
    "name": "HP++ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's maximum HP by 10%.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-050",
    "name": "Strength+ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Strength by 5.",
    "source": "Find: Saronia Harbor; Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-051",
    "name": "Strength++ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Strength by 10.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-052",
    "name": "Defense+ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Defense by 5.",
    "source": "Reward: Miniventure; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-053",
    "name": "Defense++ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Defense by 10.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-054",
    "name": "Magic+ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Magic by 5.",
    "source": "Find: The Train Graveyard; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-055",
    "name": "Magic++ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Magic by 10.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-056",
    "name": "Magic Defense+ Seed",
    "category": "Magic",
    "effect": "Raises a Mirage's Magic Defense by 5.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-057",
    "name": "Magic Defense++ Seed",
    "category": "Magic",
    "effect": "Raises a Mirage's Magic Defense by 10.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-058",
    "name": "Agility+ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Agility by 3.",
    "source": "Find: Valley Seven; Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-059",
    "name": "Agility++ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Agility by 7.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-060",
    "name": "Agility+++ Seed",
    "category": "Stat",
    "effect": "Raises a Mirage's Agility by 10.",
    "source": "Reward: The Coliseum; Shop: N/A",
    "cost": "N/A",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-061",
    "name": "Accuracy+ Seed",
    "category": "Stat",
    "effect": "Slightly raises a Mirage's Accuracy.",
    "source": "Reward: The Coliseum, Miniventure; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-062",
    "name": "Accuracy++ Seed",
    "category": "Stat",
    "effect": "Moderately raises a Mirage's Accuracy.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-063",
    "name": "Evasion+ Seed",
    "category": "Stat",
    "effect": "Slightly raises a Mirage's Evasion.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-064",
    "name": "Evasion++ Seed",
    "category": "Stat",
    "effect": "Moderately raises a Mirage's Accuracy.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-065",
    "name": "Critical+ Seed",
    "category": "Stat",
    "effect": "Slightly raises a Mirage's Critical.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "2 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-066",
    "name": "Critical++ Seed",
    "category": "Stat",
    "effect": "Moderately raises a Mirage's Critical.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "4 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-067",
    "name": "Fire Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Fire Resistance by 25.",
    "source": "Find: The Dragon Scars; Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-068",
    "name": "Ice Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Ice Resistance by 25.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-069",
    "name": "Thunder Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Thunder Resistance by 25.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-070",
    "name": "Water Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Water Resistance by 25.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-071",
    "name": "Water Resistance++ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Water Resistance by 50.",
    "source": "Find: The Sunken Temple; Shop: N/A",
    "cost": "N/A",
    "tags": [
      "base"
    ]
  },
  {
    "id": "seed-072",
    "name": "Wind Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Wind Resistance by 25.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-073",
    "name": "Earth Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Earth Resistance by 25.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-074",
    "name": "Light Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Light Resistance by 25.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-075",
    "name": "Dark Resistance+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Dark Resistance by 25.",
    "source": "Find: The Train Graveyard; Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "1 Arma Gem",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-076",
    "name": "All Resistances+ Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's resistance to all elements by 5.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "20 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-077",
    "name": "Resist Stun Seed",
    "category": "Resistance",
    "effect": "Protects a Mirage against Stun.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-078",
    "name": "Resist Poison Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Resistance to Poison to 100.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-079",
    "name": "Resist Sleep Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Resistance to Sleep to 100.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-080",
    "name": "Resist Confusion Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Resistance to Confusion to 100.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-081",
    "name": "Resist Blindness Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Resistance to Blindness to 100.",
    "source": "Find: The Sunken Temple; Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-082",
    "name": "Resist Oblivion Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Resistance to Oblivion to 100.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-083",
    "name": "Resist Berserk Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Resistance to Berserk to 100.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-084",
    "name": "Resist Slow Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's Resistance to Slow to 100.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-085",
    "name": "Resist Strength ↓ Seed",
    "category": "Resistance",
    "effect": "Protects a Mirage against Strength ↓.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-086",
    "name": "Resist Defense ↓ Seed",
    "category": "Resistance",
    "effect": "Protects a Mirage against Defense ↓.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-087",
    "name": "Resist Magic ↓ Seed",
    "category": "Resistance",
    "effect": "Protects a Mirage against Magic ↓.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-088",
    "name": "Resist Magic Defense ↓ Seed",
    "category": "Resistance",
    "effect": "Protects a Mirage against Magic Defense ↓.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-089",
    "name": "Resist Accuracy ↓ Seed",
    "category": "Resistance",
    "effect": "Protects a Mirage against Accuracy ↓.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-090",
    "name": "Resist Evasion ↓ Seed",
    "category": "Resistance",
    "effect": "Protects a Mirage against Evasion ↓.",
    "source": "Reward: Intervention Quest; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-091",
    "name": "Safety Bit Seed",
    "category": "Resistance",
    "effect": "Raises a Mirage's resistance to Death when HP is low.",
    "source": "Reward: The Coliseum; Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-092",
    "name": "Stealth Seed",
    "category": "Support",
    "effect": "Lowers the chances of enemy encounters.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-093",
    "name": "Vigilance Seed",
    "category": "Support",
    "effect": "Prevents enemy ambushes.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  },
  {
    "id": "seed-094",
    "name": "First Strike Seed",
    "category": "Support",
    "effect": "Increases the chances of a preemptive strike.",
    "source": "Shop: The Girl Who Forgot Her Name",
    "cost": "10 Arma Gems",
    "tags": [
      "base",
      "postgame"
    ]
  }
];

export const WOFF_SHOPS: ShopSectionEntry[] = [
  {
    "id": "shop-01",
    "shopName": "Chocolatte Mart — Initial Selection",
    "location": "Nine Wood Hills / Dungeon Save Crystals (Chocolatte)",
    "currency": "Gil",
    "unlockPhase": "Chapter 1 onward (Initial Selection)",
    "notes": "Core recovery and status-ailment supplies available from your very first encounter with Chocolatte.",
    "items": [
      {
        "item": "Potion",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Phoenix Down",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Antidote",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Eye Drops",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Rememb Herbs",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Pick-Me-Up",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Smelling Salts",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Wobblestopper",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Poison Fang",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Dream Powder",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Loco Weed",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Flash Bomb",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "War Gong",
        "type": "Combat / Utility",
        "cost": "700 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      },
      {
        "item": "Lethean Chime",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Chapter 1 onward (Initial Selection)"
      }
    ]
  },
  {
    "id": "shop-02",
    "shopName": "Chocolatte Mart — Recovery & Support",
    "location": "Nine Wood Hills / Dungeon Save Crystals (Chocolatte)",
    "currency": "Gil",
    "unlockPhase": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)",
    "notes": "Expanded healing, status cures, and supportive Seeds added progressively as you clear story chapters.",
    "items": [
      {
        "item": "Potion",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Hi-Potion",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "X-Potion",
        "type": "Recovery",
        "cost": "10,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Half Mega-Potion",
        "type": "Recovery",
        "cost": "10,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Ether",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Hi-Ether",
        "type": "Recovery",
        "cost": "3,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Half Mega-Ether",
        "type": "Recovery",
        "cost": "20,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Phoenix Down",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Antidote",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Eye Drops",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Rememb Herbs",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Pick-Me-Up",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Smelling Salts",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Wobblestopper",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Gold Hourglass",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Tranquilizer",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Bomb Fragment",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Electro Marble",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Frigicite",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Fish Scale",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Chimeric Wing",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Gaia Drum",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Fire Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Blizzard Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Thunder Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Water Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Aero Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Cure Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Esuna Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Gysahl Greens",
        "type": "Combat / Utility",
        "cost": "100 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      },
      {
        "item": "Toy Hammer",
        "type": "Combat / Utility",
        "cost": "100 Gil",
        "available": "Chapters 1 – Postscript (Expanding Recovery & Support Stock)"
      }
    ]
  },
  {
    "id": "shop-03",
    "shopName": "Chocolatte Mart — Battle & Elemental Items",
    "location": "Nine Wood Hills / Dungeon Save Crystals (Chocolatte)",
    "currency": "Gil",
    "unlockPhase": "Chapters 1 – Postscript (Full Battle & Elemental Catalog)",
    "notes": "Complete chapter-by-chapter unlock schedule for elemental damage items, debuff items, and battle utilities.",
    "items": [
      {
        "item": "Potion",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Initial selection"
      },
      {
        "item": "Hi-Potion",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "X-Potion",
        "type": "Recovery",
        "cost": "10,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Ether",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Hi-Ether",
        "type": "Recovery",
        "cost": "3,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Phoenix Down",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Initial"
      },
      {
        "item": "Phoenix Pinion",
        "type": "Recovery",
        "cost": "5,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Antidote",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Initial"
      },
      {
        "item": "Eye Drops",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "Initial"
      },
      {
        "item": "Rememb Herbs",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Initial"
      },
      {
        "item": "Pick-Me-Up",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Initial"
      },
      {
        "item": "Smelling Salts",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Initial"
      },
      {
        "item": "Wobblestopper",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "Initial"
      },
      {
        "item": "Gold Hourglass",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Tranquilizer",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Remedy",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Bomb Fragment",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Bomb Core",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Electro Marble",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Lightning Marble",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Frigicite",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Solid Frigicite",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Fish Scale",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Dragon Scale",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Chimeric Wing",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Dragon Wing",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Gaia Drum",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Earth Hammer",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Protect Stone",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 12"
      },
      {
        "item": "Shell Stone",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 12"
      },
      {
        "item": "Spider Silk",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Poison Fang",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Initial"
      },
      {
        "item": "Dream Powder",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Initial"
      },
      {
        "item": "Loco Weed",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Initial"
      },
      {
        "item": "Flash Bomb",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Initial"
      },
      {
        "item": "War Gong",
        "type": "Combat / Utility",
        "cost": "700 Gil",
        "available": "Initial"
      },
      {
        "item": "Lethean Chime",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Initial"
      },
      {
        "item": "Seraphone",
        "type": "Combat / Utility",
        "cost": "3,000 Gil",
        "available": "Initial"
      },
      {
        "item": "Fire Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Fira Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Firaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Blizzard Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Blizzara Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Blizzaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Thunder Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Thundara Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Thundaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Water Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Watera Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Waterga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Aero Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Aerora Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Aeroga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Banish Seed",
        "type": "Ability Seed",
        "cost": "6,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Banishra Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Cure Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Cura Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Curaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Balance Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Balancega Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Postscript"
      },
      {
        "item": "Esuna Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Raise Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Protect Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Shell Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Libra Seed",
        "type": "Ability Seed",
        "cost": "500 Gil",
        "available": "After Chapter 5"
      },
      {
        "item": "Berserk Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Drain Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Sleep Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "Late-Game / Postscript"
      },
      {
        "item": "Confuse Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "After Chapter 8"
      },
      {
        "item": "Slow Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Late-Game / Postscript"
      },
      {
        "item": "Eldbox",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "After Chapter 15"
      },
      {
        "item": "Gysahl Greens",
        "type": "Combat / Utility",
        "cost": "100 Gil",
        "available": "After Chapter 5"
      }
    ]
  },
  {
    "id": "shop-04",
    "shopName": "Chocolatte Mart — Ability Seeds",
    "location": "Nine Wood Hills / Dungeon Save Crystals (Chocolatte)",
    "currency": "Gil",
    "unlockPhase": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)",
    "notes": "Full late-game Chocolatte stock covering elemental Seeds, status Seeds, and combat supplies for Time Attacks and Puzzle Switches.",
    "items": [
      {
        "item": "Potion",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Hi-Potion",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "X-Potion",
        "type": "Recovery",
        "cost": "10,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Half Mega-Potion",
        "type": "Recovery",
        "cost": "10,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Ether",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Hi-Ether",
        "type": "Recovery",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Half Mega-Ether",
        "type": "Recovery",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Phoenix Down",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Phoenix Pinion",
        "type": "Recovery",
        "cost": "5,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Antidote",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Eye Drops",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Rememb Herbs",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Pick-Me-Up",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Smelling Salts",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Wobblestopper",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Gold Hourglass",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Tranquilizer",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Remedy",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Bomb Fragment",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Bomb Core",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Electro Marble",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Lightning Marble",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Frigicite",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Solid Frigicite",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Fish Scale",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Dragon Scale",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Chimeric Wing",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Dragon Wing",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Gaia Drum",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Earth Hammer",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Protect Stone",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Shell Stone",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Spider Silk",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Poison Fang",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Dream Powder",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Loco Weed",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Flash Bomb",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "War Gong",
        "type": "Combat / Utility",
        "cost": "700 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Lethean Chime",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Seraphone",
        "type": "Combat / Utility",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Fire Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Fira Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Firaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Blizzard Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Blizzara Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Blizzaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Thunder Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Thundara Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Thundaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Water Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Watera Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Waterga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Aero Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Aerora Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Aeroga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Banish Seed",
        "type": "Ability Seed",
        "cost": "6,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Banishra Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Cure Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Cura Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Curaga Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Balance Seed",
        "type": "Ability Seed",
        "cost": "3,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Balancega Seed",
        "type": "Ability Seed",
        "cost": "50,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Esuna Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Raise Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Protect Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Shell Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Libra Seed",
        "type": "Ability Seed",
        "cost": "500 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Berserk Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Drain Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Sleep Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Confuse Seed",
        "type": "Ability Seed",
        "cost": "30,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Slow Seed",
        "type": "Ability Seed",
        "cost": "20,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Eldbox",
        "type": "Combat / Utility",
        "cost": "1,000 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Gysahl Greens",
        "type": "Combat / Utility",
        "cost": "100 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      },
      {
        "item": "Toy Hammer",
        "type": "Combat / Utility",
        "cost": "100 Gil",
        "available": "Chapters 6 – Postscript (Full Ability Seed & Item Catalog)"
      }
    ]
  },
  {
    "id": "shop-05",
    "shopName": "Girl’s Tearoom — Champion Medals & Jewels",
    "location": "Girl’s Tearoom (Nine Wood Hills — Girl Who Forgot Her Name)",
    "currency": "Arma Gems",
    "unlockPhase": "Chapter 5 – Maxima Postgame",
    "notes": "Purchase all 14 Base Champion Medals (28 Arma Gems total for Canon Fodder) and Maxima Champion Jewels (2 Arma Gems each for Avatar Change / Save the World).",
    "items": [
      {
        "item": "Warrior of Light's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Warrior of Light's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Refia's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Refia's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Tifa's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Tifa's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Snow's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Snow's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Lightning's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Lightning's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Squall's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Squall's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Shelke's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Shelke's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Bartz's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Bartz's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Cloud's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Cloud's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Celes's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Celes's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Shantotto's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Shantotto's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Tidus's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Tidus's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Terra's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Terra's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Yuna's Champion Medal",
        "type": "Champion Medal",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Yuna's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Serah's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Cecil's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Zack's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Firion's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      },
      {
        "item": "Y'shtola's Champion Jewel",
        "type": "Champion Jewel",
        "cost": "2 Arma Gems",
        "available": "Chapter 5 – Maxima Postgame"
      }
    ]
  },
  {
    "id": "shop-06",
    "shopName": "Girl’s Tearoom — Ability Seeds & Special",
    "location": "Girl’s Tearoom (Nine Wood Hills — Girl Who Forgot Her Name)",
    "currency": "Arma Gems",
    "unlockPhase": "Post-41 Base Interventions & 14 Base Champion Medals",
    "notes": "High-tier Ability Seeds (Ultima, Flare, Holy, Meteor, Death, Stealth, Vigilance, First Strike, Resistance+ Seeds) unlocked after completing all Base Interventions and Medals.",
    "items": [
      {
        "item": "Quake Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Bio Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Death Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Meteor Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Flare Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Holy Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Ultima Seed",
        "type": "Ability Seed",
        "cost": "15 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Regen Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Arise Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Haste Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Reflect Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Dispel Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Bravery Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Faith Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Abyss Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "HP+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "HP++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Strength+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Strength++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Defense+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Defense++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Magic+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Magic++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Magic Defense+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Magic Defense++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Agility+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Agility++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Accuracy+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Accuracy++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Evasion+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Evasion++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Critical+ Seed",
        "type": "Ability Seed",
        "cost": "2 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Critical++ Seed",
        "type": "Ability Seed",
        "cost": "4 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Fire Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Ice Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Thunder Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Water Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Wind Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Earth Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Light Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Dark Resistance+ Seed",
        "type": "Ability Seed",
        "cost": "1 Arma Gem",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "All Resistances+ Seed",
        "type": "Ability Seed",
        "cost": "20 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Stun Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Poison Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Sleep Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Confusion Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Blindness Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Oblivion Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Berserk Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Slow Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Strength ↓ Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Defense ↓ Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Magic ↓ Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Magic Defense ↓ Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Accuracy ↓ Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Resist Evasion ↓ Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Safety Bit Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Stealth Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "Vigilance Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      },
      {
        "item": "First Strike Seed",
        "type": "Ability Seed",
        "cost": "10 Arma Gems",
        "available": "Post-41 Base Interventions & 14 Base Champion Medals"
      }
    ]
  },
  {
    "id": "shop-07",
    "shopName": "Girl’s Tearoom — Arma Gem Exchange",
    "location": "Girl’s Tearoom (Nine Wood Hills — Girl Who Forgot Her Name)",
    "currency": "Arma Gems",
    "unlockPhase": "After unlocking Tearoom Exchange",
    "notes": "Surplus Arma Gems can be exchanged for 50,000 Gil each — never sell Arma Gems before buying all 41 Base Interventions (82 Gems), 14 Medals (28 Gems), and 20 Champion Jewels (38 Gems; Noctis is awarded directly).",
    "items": [
      {
        "item": "Arma Gem",
        "type": "Currency Exchange",
        "cost": "50,000 Gil",
        "available": "After unlocking Tearoom Exchange"
      }
    ]
  },
  {
    "id": "shop-08",
    "shopName": "Underground Prison Shop",
    "location": "Figaro Castle — Underground Prison (Chapter 14)",
    "currency": "Gil",
    "unlockPhase": "Chapter 14 onward",
    "notes": "Emergency recovery and status-cure vendor stationed inside Figaro’s Underground Prison before Death Machine.",
    "items": [
      {
        "item": "Potion",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Phoenix Down",
        "type": "Recovery",
        "cost": "1,000 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Antidote",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Eye Drops",
        "type": "Recovery",
        "cost": "200 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Rememb Herbs",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Pick-Me-Up",
        "type": "Recovery",
        "cost": "100 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Smelling Salts",
        "type": "Recovery",
        "cost": "300 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Wobblestopper",
        "type": "Recovery",
        "cost": "500 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Poison Fang",
        "type": "Combat / Utility",
        "cost": "500 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Dream Powder",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Loco Weed",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Flash Bomb",
        "type": "Combat / Utility",
        "cost": "600 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "War Gong",
        "type": "Combat / Utility",
        "cost": "700 Gil",
        "available": "Chapter 14 onward"
      },
      {
        "item": "Lethean Chime",
        "type": "Combat / Utility",
        "cost": "800 Gil",
        "available": "Chapter 14 onward"
      }
    ]
  }
];
