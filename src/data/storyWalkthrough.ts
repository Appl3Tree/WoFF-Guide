import type { WalkthroughVolume } from '../types/guide';
import { WALKTHROUGH_VOLUME_META } from './volumeMeta';

const VOLUME_STEPS: WalkthroughVolume['steps'][] = [
  // =========================================================================
  // VOLUME I: Prologue – Chapter 9 (vol1-01 .. vol1-07)
  // =========================================================================
  [
    {
      id: 'vol1-01',
      volume: 1,
      chapterLabel: 'Prologue & Chapter 1',
      title: 'Nine Wood Hills & Wellspring Woods',
      region: 'Nine Wood Hills',
      kind: 'story',
      chestCount: 2,
      details:
        'In the prologue, head to Nine Bean Coffee on the North Promenade. Follow the scenes and play Lann and Tama’s first fight; you can’t lose it. Take the Gate from Sylver Park to Wellspring Woods to start Chapter 1, then follow these steps.',
      fieldNotes: [
        {
          title: 'Wellspring Woods Entrance: Jiant and Lilikin Forms',
          kind: 'rule',
          details:
            'Each twin can switch between a Large (L) Jiant and a Medium (M) Lilikin outside battle. Follow the on-screen controls to switch each twin separately.',
        },
        {
          title: 'The Chocochick Fight: Imprisming and Prismariums',
          kind: 'encounter',
          details:
            'Imprisming means catching a Mirage: hit Chocochick with a normal attack, wait for the glowing ring (a Prismtunity), then choose Imprism before the ring fades. The game gives you a prism for the first catch of each kind; a prismarium holds a Mirage you’ve already caught or been given.',
        },
        {
          title: 'After Catching Chocochick: Mirage Stacking and Topple',
          kind: 'rule',
          details:
            'Open Stack Setup and put Chocochick on top of Reynn: a full stack shares HP and abilities, with Small (S) on top, Medium in the middle, and Large at the bottom. A Lilikin twin fits in the middle and a Jiant twin goes at the bottom; heavy hits or critical hits can make a stack topple (fall apart), so use a Wobblestopper if yours starts to wobble.',
        },
        {
          title: 'At the Gimme Golem: Mirage Board and Stroll',
          kind: 'rule',
          details:
            'When the Gimme Golem asks for a Lusterleaf, spend the Skill Points (SP) your Mirage earns from leveling up to learn Stroll on Chocochick’s Mirage Board. With Chocochick walking beside you, check the bush southwest of the golem for the Lusterleaf, then give it to the golem.',
        },
        {
          title: 'Open Both Forest Chests Before the Behemoth Fight',
          kind: 'pickup',
          badge: '2 Chests',
          details:
            'After the golem moves, take the left fork for Potion ×3 and check the clearing on the right for a Phoenix Down. Then head north to the Murkrift, a dark cube that holds a tough fight. The game makes you lose this first fight; you can head past it on your next trip and come back around Lv. 26 to catch the Mirage by lowering its HP.',
        },
        {
          title: 'If Your Bag Is Full',
          kind: 'rule',
          details:
            'If your bag already holds 99 copies of an item, its chest can close without giving you anything. It won’t count toward “Treasure Liberator” (253 chests) until you use or sell a few copies and open it again.',
        },
        {
          title: 'Back in Nine Wood Hills: Prism Case and Transfiguration',
          kind: 'rule',
          details:
            'After the loss, meet Chocolatte on the North Promenade, then talk to Serafie in Plaza 99 for a free Sylph Prismarium and a Seraphone. The Prism Case stores Mirages you aren’t carrying; open it with Serafie, a Save Crystal, or a Gate, or use a Seraphone away from them. To change a Mirage into another form (Transfiguration), unlock that form on its Mirage Board, then select it in the Prism Case. You can switch back later.',
        },
      ],
      tactics: [
        'Take the Gate at Sylver Park back to Wellspring Woods. Catch a Mu with physical attacks on your way past the Murkrift to Bridge Overlook.',
        'Ask Serafie what’s on her head when you return to Plaza 99. She gives away items such as Ethers or Movers. Keep at least one Mirage from each family so you can change its form later.',
      ],
      shopUnlocks: [
        {
          shopId: 'shop-01',
          shopName: 'Chocolatte Mart — Initial Stock',
          trigger: 'Meet Chocolatte on the North Promenade after losing to Behemoth in Chapter 1',
          currency: 'Gil',
          recommendedBuySummary:
            'Chocolatte is your main shop for supplies. Keep some Potions and Phoenix Downs, and buy a few Lethean Chimes for Mirages you need to inflict with Oblivion before catching.',
          items: [
            { item: 'Potion', cost: '100 Gil', recommended: true, note: 'Early stack healing' },
            { item: 'Phoenix Down', cost: '1,000 Gil', recommended: true, note: 'Emergency revive' },
            { item: 'Lethean Chime', cost: '800 Gil', recommended: true, note: 'Inflicts Oblivion for Prismtunities' },
            { item: 'Antidote / Pick-Me-Up', cost: '100 Gil each' },
            { item: 'Eye Drops', cost: '200 Gil' },
            { item: 'Rememb Herbs / Smelling Salts', cost: '300 Gil each' },
            { item: 'Wobblestopper', cost: '500 Gil', note: 'Steadies a wobbling stack' },
            { item: 'Poison Fang', cost: '500 Gil' },
            { item: 'Dream Powder / Flash Bomb', cost: '600 Gil each' },
            { item: 'War Gong', cost: '700 Gil' },
            { item: 'Loco Weed', cost: '800 Gil' },
            { item: 'Seraphone', cost: '3,000 Gil', note: 'Opens the Prism Case when you’re away from a Gate or Save Crystal' },
          ],
        },
      ],
      linkedMirageIds: ['mir-001', 'mir-006', 'mir-014', 'mir-017'],
      linkedChestAreaIds: ['chest-01'],
      linkedMurkriftIds: ['murk-04'],
      linkedAchievementIds: ['ach-04', 'ach-09'],
      tags: ['base'],
    },
    {
      id: 'vol1-02',
      volume: 1,
      chapterLabel: 'Chapter 2',
      title: 'Cornelia and the Rooftop Chest',
      region: 'Cornelia Region',
      kind: 'watchpoint',
      chestCount: 1,
      watchpointNote:
        'Switch to Jiant form to reach the rooftop chest for Occult Fan, Issue 1. Nine town chests across Grymoire are too high to reach in Lilikin form, so check rooftops and high shelves as a Jiant.',
      recoveryStatus: 'recoverable',
      recoveryLabel: 'You Can Return Through a Gate',
      details:
        'At Bridge Overlook, take the Cactuar Express to Cornelia. Defeat the Goblin Guard first so it stops protecting the two Goblins; you can’t catch this group. Speak to Princess Sarah, then look for the guard with a question mark in the main square. That’s a Miniventure, a short request from a townsperson: accept “Best Helm in the Realm” and bring him 1 Earth Hammer from The Nether Nebula.',
      fieldNotes: [
        {
          title: 'Old Journalist Notes 1',
          kind: 'pickup',
          details:
            'If you see a glowing sparkle on Cornelia’s highest floor beside the Cactuar Express station (included in the expanded edition), pick up Old Journalist Notes 1 and hang on to it — collecting all five notes unlocks a bonus reward later.',
        },
      ],
      linkedMiniventureIds: ['mini-01'],
      linkedChestAreaIds: ['chest-02'],
      linkedAchievementIds: ['ach-29'],
      tags: ['base', 'watchpoint'],
    },
    {
      id: 'vol1-03',
      volume: 1,
      chapterLabel: 'Chapter 3',
      title: 'The Nether Nebula & Starter Trio Secret Cavern',
      region: 'Cornelia Region',
      kind: 'story',
      chestCount: 10,
      supportAbilities: ['Smash', 'Flutter'],
      details:
        'Leave Cornelia and take the right fork along the cliff for Potion ×3 before entering The Nether Nebula. Look for Copper Gnome, Mini Golem, Mandragora, and Floating Eye inside. There are six chests on the main path and three in the hidden cavern you can return for later.',
      fieldNotes: [
        {
          title: 'Cavern 1: Libra Mirajewel',
          kind: 'pickup',
          details:
            'Open the chest northeast of the entrance and equip the Libra Mirajewel on either twin to see what each Mirage needs before you can catch it. Mirajewels give you a skill or bonus, and Mu can also learn Libra on its Mirage Board.',
        },
        {
          title: 'Cavern 2: Sleekstone and Three Chests',
          kind: 'pickup',
          details:
            'Climb the first two ramps to the north chest and give its Sleekstone to the Gimme Golem. Check the upper cliff to the east and south for Potion ×3, then drop to the middle ledge for the Potion on the north cliff.',
        },
        {
          title: 'Cavern 3: Earth Puzzle Switches',
          kind: 'rule',
          details:
            'A Puzzle Switch only works when the Mirages on it meet both the weight and resistance shown. Place a Copper Gnome by itself on the south switch (5 weight and 50 Earth resistance). Cross the bridge and head east to the second switch (5 weight and 75 Earth resistance); add Chocochick or Mini Golem to raise the north bridge to the Phoenix Down and Earth Hammer chests.',
        },
        {
          title: 'Cavern 4: Starter Mirage and Secret Cavern',
          kind: 'pickup',
          details:
            'Save before entering the Threshold: losing inside it means game over. Defeat Ifrit for Fritt, Shiva for Bablizz, or Ramuh for Zapt. Return to the south branch once you have Smash (learn it after changing a Lv. 10 Copper Gnome into Mythril Giant) and Flutter (Floating Eye). Break the boulder and glide across the gap to catch the two starters you didn’t pick and open the last three chests: Mega-Potion, Mega-Ether ×2, and Mega Phoenix ×2.',
        },
      ],
      tactics: [
        'Give the Earth Hammer from Cavern 3 to the guard in Cornelia for “A Helping Hand.”',
        'If two members of a stack know Fire, Blizzard, or Thunder, the stack can cast the stronger version, such as Fira. Three copies unlock the next version, such as Firaga.',
      ],
      linkedMirageIds: ['mir-028', 'mir-032', 'mir-037', 'mir-040', 'mir-044', 'mir-051', 'mir-058'],
      linkedChestAreaIds: ['chest-03', 'chest-04'],
      linkedSecretAreaIds: ['sec-01'],
      linkedSwitchIds: ['sw-01', 'sw-02'],
      tags: ['base'],
    },
    {
      id: 'vol1-04',
      volume: 1,
      chapterLabel: 'Chapter 4',
      title: 'The Watchplains, Bahamutian Raid & Coliseum Opening',
      region: 'Cornelia Region',
      kind: 'boss',
      chestCount: 9,
      supportAbilities: ['Smash'],
      details:
        'Cross The Watchplains and defeat the Bahamutian Commander and Giant Goblin. Before leaving Backroad 3, walk left past the exit Gate for the ninth chest and Black Chocochick. Heal the Black Chocochick to catch it; it learns Flee, which helps you escape tough fights. After the battle, Cornelia’s second Miniventure, “Who Watches the Watchplains,” becomes available.',
      fieldNotes: [
        {
          title: 'After the Watchplains: The Coliseum',
          kind: 'rule',
          details:
            'Visit the North Promenade in Nine Wood Hills after Chapter 4 to open the Coliseum. Choose a fight at the desk: you start with full HP and AP, and wins earn items instead of EXP.',
        },
        {
          title: 'Coliseum Time Attacks in Maxima',
          kind: 'rule',
          details:
            'In Maxima, choose Time Attack at the Coliseum to race a target time. These fights can lower your level to the bout’s limit, but you keep your learned abilities.',
        },
      ],
      bossQuickCards: [
        {
          boss: 'Bahamutian Commander & Giant Goblin',
          weakness: 'Use strong Fire or Thunder attacks on the Commander and your strongest physical attacks or spells on the Giant Goblin.',
          immuneOrResist: 'Neither boss is immune to an element. Watch when they guard.',
          keyDropOrImprism: 'You can’t catch either boss. Beating them opens the Coliseum and Cornelia’s second request.',
          staggerOrBreak: 'Use heavy attacks or critical hits to knock stacks out of balance.',
          killMoveWarning: 'Keep Potions handy for Goblin Punch and the Commander’s heavy hits.',
        },
      ],
      tactics: [
        'Win “FF Mascots 1” at the Coliseum for “A New Challenger.” In Maxima, pick up Old Journalist Notes 5 by the wall to the right of the Administration Desk.',
        'Return to Watchplains Backroad 1 to defeat 8 Goblins for “Who Watches the Watchplains.” You can also catch Goblins now that the Commander is gone. If you defeated Black Chocochick without catching it, its Memento is a key item that lets you unlock that form on Chocochick’s Mirage Board.',
      ],
      linkedMirageIds: ['mir-009', 'mir-023', 'mir-024', 'mir-026', 'mir-068', 'mir-220'],
      linkedMiniventureIds: ['mini-02'],
      linkedChestAreaIds: ['chest-05'],
      linkedSecretAreaIds: ['sec-02'],
      linkedAchievementIds: ['ach-05', 'ach-41'],
      tags: ['base'],
    },
    {
      id: 'vol1-05',
      volume: 1,
      chapterLabel: 'Chapter 5',
      title: 'Pyreglow Forest, Forest Lake & The Girl’s Tearoom',
      region: 'Cornelia Region',
      kind: 'story',
      chestCount: 9,
      supportAbilities: ['Sizzle', 'Flutter'],
      details:
        'When Chapter 5 starts, return to Nine Wood Hills to open the Girl’s Tearoom. Then head to Pyreglow Forest. Burn the vines in Branches 2 and 4 with Sizzle, and clear the Sharqual Murkrift in Branch 2 for “Sweet Revenge.” In Branch 5, follow the pyreflies for Magic Jar and Girl’s Diary, Entry 2. Open the chest beside the Forest Lake on the way out.',
      bossQuickCards: [
        {
          boss: 'Yuna & Valefor (Forest Lake)',
          weakness: 'Valefor is weak to Ice, Dark, and Slow.',
          immuneOrResist: 'Valefor resists Wind, and Yuna casts Protect and Shell.',
          keyDropOrImprism: 'Drops Valefor Memento and 2 Arma Gems. You can catch Valefor later in the Coliseum using Earth attacks such as Throw Stone.',
          staggerOrBreak: 'Take out Yuna first or knock Valefor off balance with Ice and Dark attacks.',
          killMoveWarning: 'When Valefor uses Focus, Energy Ray is coming next — heal up or Defend before it hits both stacks.',
        },
      ],
      fieldNotes: [
        {
          title: 'Girl’s Tearoom: Intervention Quests',
          kind: 'rule',
          details:
            'Intervention Quests let you step into someone else’s story: spend Arma Gems to start one in the Girl’s Tearoom. In “The Girl Who Forgot Her Name,” defeat the two Goblins and the Bahamutian Soldier, then select the quest again to claim your reward.',
        },
        {
          title: 'Girl’s Tearoom: Champion Medals',
          kind: 'rule',
          details:
            'A Champion Medal calls a hero to use a special move in battle. Buy Warrior of Light’s medal for 2 Arma Gems, equip it in the Champions menu, and select Champion in battle once the gauge fills enough for Oversoul.',
        },
        {
          title: 'Magic Jar in Secret Branch 5',
          kind: 'encounter',
          badge: '1,437 HP',
          details:
            'Follow the four exits hinted at in Occult Fan, Issue 1: Southwest → Northwest → Northeast → Northwest. Magic Jar has 1,437 HP and −150 resistance to Light and Dark. It’s also vulnerable to Blind, Oblivion, and Slow. Give it an Elixir to catch it, or beat it with physical or Dark attacks for its Memento. It can drop an Elixir or Megalixir.',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Opening Champion Stock',
          trigger: 'Opens in Nine Wood Hills during Chapter 5',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Warrior of Light’s Champion Medal first. Equip it before “Where Art Thou, Smoochy-Poo?” and use Oversoul for the final blow to earn “Love Tap.”',
          items: [
            {
              item: 'Warrior of Light’s Champion Medal',
              cost: '2 Arma Gems',
              recommended: true,
              note: 'Oversoul finisher earns “Love Tap” in Quest #2',
            },
          ],
        },
        {
          shopId: 'shop-03',
          shopName: 'Chocolatte Mart — Chapter 5 Expansion',
          trigger: 'Unlocks after clearing Chapter 5',
          currency: 'Gil',
          recommendedBuySummary:
            'Buy Libra Seed immediately, stock elemental attack items for Prismtunities + Gysahl Greens for Chocobos, and pick just ONE core elemental Seed rather than buying all six.',
          items: [
            { item: 'Libra Seed', cost: '500 Gil', recommended: true, note: 'Must-buy to read every Prismtunity' },
            { item: 'Gysahl Greens', cost: '100 Gil', recommended: true, note: 'Chocobo-family Prismtunities' },
            {
              item: 'Bomb Fragment / Electro Marble / Frigicite / Fish Scale / Chimeric Wing / Gaia Drum',
              cost: '500 Gil each',
              recommended: true,
              note: 'Tier-1 elemental items for weaknesses & captures',
            },
            {
              item: 'Fire / Blizzard / Thunder / Water / Aero / Cure / Balance Seeds',
              cost: '3,000 Gil each',
              note: 'Pick 1–2 missing elements to round out stacks',
            },
          ],
        },
      ],
      tactics: [
        'Keep the Warrior of Light medal equipped for “Where Art Thou, Smoochy-Poo?” and finish Princess Goblin★ with Oversoul for “Love Tap.” You can replay this quest for free if you miss the finishing blow.',
        'The quest battle won’t let you catch Princess Goblin★. After the quest, look for her in the Cornelia Region and inflict Blind to catch her. If you beat her there instead, you can fight her again at the Coliseum.',
        'Catch Babyhemoth and Moogle here. The Branch 2 Sharqual Murkrift is Lv. 12–13 (varies across guides). Return around Lv. 14 with Thunder for damage and Fire to open a Prismtunity.',
      ],
      linkedMirageIds: ['mir-070', 'mir-076', 'mir-080', 'mir-086', 'mir-104', 'mir-217'],
      linkedInterventionIds: ['int-01', 'int-02'],
      linkedChestAreaIds: ['chest-06', 'chest-07'],
      linkedMurkriftIds: ['murk-01'],
      linkedSecretAreaIds: ['sec-03'],
      linkedChampionIds: ['champ-01'],
      linkedAchievementIds: ['ach-16', 'ach-22', 'ach-25', 'ach-40'],
      tags: ['base'],
    },
    {
      id: 'vol1-06',
      volume: 1,
      chapterLabel: 'Chapters 6–7',
      title: 'Sherlotta’s Solace & Icicle Ridge',
      region: 'Ice Region',
      kind: 'boss',
      chestCount: 9,
      supportAbilities: ['Sizzle', 'Smash'],
      details:
        'Reach the Ice Region and switch to Jiant form at Sherlotta’s Solace to open the inn’s chest (and examine the white cat in the corner in Maxima for Old Personal Posting 1). Ascend Icicle Ridge, imprism White Nakk, Quachacho, Baby Paleberry, and Ice Bat (plus Ponini in Maxima), clear the Slip 4 Flan Murkrift, defeat Grandfenrir, and return with Smash + an 11+ Weight / 100+ Earth Resistance stack for Slip 3’s Secret Slip (Holy Dragon ×2).',
      recoveryStatus: 'irreversible-shift',
      recoveryLabel: 'Slip 3 Changes for Good; All 8 Chests Stay Reachable',
      bossQuickCards: [
        {
          boss: 'Grandfenrir & White Nakk Pack',
          weakness: 'Fire (Grandfenrir & all White Nakks)',
          immuneOrResist: 'High Ice Resistance',
          keyDropOrImprism: 'Fenrir Memento, Mega Phoenix + 2 Arma Gems (Unimprismable storyline boss)',
          staggerOrBreak: 'Sweep the initial White Nakks first with Fire spells / Bomb Fragments, then focus Grandfenrir',
          killMoveWarning: 'Summons four fresh White Nakks at low HP — save AP/Bomb Fragments to clear reinforcements before they topple your stacks!',
        },
      ],
      fieldNotes: [
        {
          title: 'Irreversible Slip 3 Switch (11 Wt / 100 Earth + Smash)',
          kind: 'rule',
          badge: 'Irreversible Shift',
          details:
            'Break the boulder with Smash and use a stack with 11 weight and 100 Earth resistance on the Slip 3 switch. It changes the ice layout to Form 2 for good. You can still reach all eight Icicle Ridge chests, including the Elixir behind the Sizzle barrier, and the Secret Slip with two Holy Dragons. Use the Form 2 directions after the change.',
        },
        {
          title: 'How to Slide Through Slips 1–3',
          kind: 'pickup',
          badge: 'Ice Slides',
          details:
            'Slip 1 (from N): Potion ×3 Sizzle = R→D→L→U→R (or D→L→U→R once on the top tile); Blizzard Seed = L→D→L→D→R→D; Exit = U→R→D→R→U→R. Slip 2 (from S): First pass = U→R→U→R→D; Defense+ Sizzle = D→L (then R→U); exit right to loot Squishsparkly & hand it to the Gimme Golem (returns you to N entry); Exit = D→L→D→R→D. Slip 3 Form 1 (from S): Fast exit to Save Crystal = L→U→L→D→R→U→R→U→R→U; Save Crystal to Switch = D→L→D→L→D→L (Smash + 11 Wt / 100 Earth). Slip 3 Form 2: Center to bottom = D→L→D→R; bottom to Elixir Sizzle = U→R→U→R→U; Elixir to Slip 4 = L→U→R→U; center to NW Secret Slip = D→L→U→L→U→R→U→L→U→R→U→R→U→R→U→L→D→L.',
        },
      ],
      tactics: [
        'In Maxima, examine the white cat inside Sherlotta’s Solace for the first of five Old Personal Postings.',
        'In the ice routes, U means up, R means right, D means down, and L means left. Use the directions for the layout you’re in.',
        'Grandfenrir and the White Nakks are weak to Fire. Bring Fritt or Bomb Fragments and keep both stacks healed.',
        'Return to the Secret Slip around Lv. 30. Use Light attacks to catch Holy Dragon, a strong Large Mirage for Light damage and timed Coliseum fights.',
      ],
      linkedMirageIds: ['mir-065', 'mir-109', 'mir-113', 'mir-120', 'mir-141', 'mir-222', 'mir-231'],
      linkedChestAreaIds: ['chest-08', 'chest-09'],
      linkedMurkriftIds: ['murk-02'],
      linkedSecretAreaIds: ['sec-04'],
      linkedSwitchIds: ['sw-03'],
      linkedAchievementIds: ['ach-10', 'ach-18'],
      tags: ['base'],
    },
    {
      id: 'vol1-07',
      volume: 1,
      chapterLabel: 'Chapters 8–9',
      title: 'Saronia Harbor, the Ghost Ship, and Rainbow Shore',
      region: 'Saronia & Low Seas',
      kind: 'watchpoint',
      chestCount: 23,
      supportAbilities: ['Sizzle', 'Zap'],
      watchpointNote:
        'Saronia Docks has 20 chests, including 11 on the Secret Ghost Ship. Three chests contain Mimics, which still count. There are no chests on Faris’s pirate ship deck.',
      recoveryStatus: 'temporary-lockout',
      recoveryLabel: 'Visit Saronia Harbor Before Its Temporary Closure in Chapter 20',
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Saronia / Rainbow Shore Medal',
          trigger: 'Unlocks upon reaching Saronia / Rainbow Shore',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Refia’s Champion Medal (2 Arma Gems) for strong party healing + status cure and steady progress toward “Canon Fodder.”',
          items: [
            { item: 'Refia’s Champion Medal', cost: '2 Arma Gems', recommended: true, note: 'Party heal & cure Champion' },
          ],
        },
        {
          shopId: 'shop-03',
          shopName: 'Chocolatte Mart — After Chapter 8 Expansion',
          trigger: 'Unlocks after clearing Chapter 8 (Saronia Docks)',
          currency: 'Gil',
          recommendedBuySummary:
            'Stock Hi-Potions, Remedies, and Banish Seed (huge for Light weaknesses & Holy Dragon’s Prismtunity); buy Tier-2 elemental items only as needed for captures.',
          items: [
            { item: 'Hi-Potion', cost: '500 Gil', recommended: true },
            { item: 'Remedy', cost: '1,000 Gil', recommended: true, note: 'Full ailment cleanse' },
            { item: 'Banish Seed', cost: '6,000 Gil', recommended: true, note: 'Light attack for Holy Dragon & Undead' },
            { item: 'Tranquilizer / Gold Hourglass', cost: '200 / 300 Gil' },
            { item: 'Earth Hammer / Spider Silk', cost: '500 Gil each', note: 'Spider Silk inflicts Slow (Cactuar capture!)' },
            {
              item: 'Bomb Core / Lightning Marble / Solid Frigicite / Dragon Scale / Dragon Wing',
              cost: '1,000 Gil each',
              note: 'Tier-2 elemental attack items',
            },
            { item: 'Drain Seed / Confuse Seed', cost: '30,000 Gil each', note: 'Optional; pricey at this stage' },
          ],
        },
      ],
      details:
        'Switch to Jiant form for both high chests in Saronia Harbor. In Maxima, check the tree next to the Gate for Old Journalist Notes 2. At the docks, each switch needs 5 weight and 50 Water resistance. Clear the Mega Sharqual Murkrift in Station 2, then ring the bells in the order 2nd, 1st, then 3rd to call the Secret Ghost Ship, where you’ll find 11 chests and Kupicaroon. Cross the Low Seas to Rainbow Shore, buy Refia’s Champion Medal, and clear Tearoom quests #3–#5.',
      tactics: [
        'Exact Saronia Docks chest split (20 total): Station 1 (2, 1 Mimic), Station 2 (4), Ghost Ship (11, 1 Mimic), Station 3 (3, 1 Mimic).',
        'Pick up the two high harbor chests and the note before Chapter 20. The harbor closes for a while, but you can return for anything you left behind when it reopens.',
        'Replay “Never Cross the Boss” 10 times for “Never Give Up the Ghost.” Replays cost 0 Arma Gems. The quest also makes the one-time Undead Princess★ fight appear outside Icicle Ridge: use Light attacks to catch her. If you beat her instead, you can fight her again at the Coliseum.',
      ],
      linkedMirageIds: [
        'mir-041',
        'mir-077',
        'mir-078',
        'mir-122',
        'mir-126',
        'mir-127',
        'mir-131',
        'mir-135',
        'mir-219',
        'mir-221',
        'mir-232',
      ],
      linkedInterventionIds: ['int-03', 'int-04', 'int-05'],
      linkedChestAreaIds: ['chest-10', 'chest-11', 'chest-12'],
      linkedMurkriftIds: ['murk-03'],
      linkedSecretAreaIds: ['sec-05'],
      linkedSwitchIds: ['sw-04', 'sw-05'],
      linkedChampionIds: ['champ-02'],
      linkedAchievementIds: ['ach-39'],
      tags: ['base', 'watchpoint'],
    },
  ],

  // =========================================================================
  // VOLUME II: Chapter 10 – Chapter 15 (vol2-01 .. vol2-07)
  // =========================================================================
  [
    {
      id: 'vol2-01',
      volume: 2,
      chapterLabel: 'Chapter 10',
      title: 'The Dragon Scars, Mega Red Dragon & First Avatar Change Jewels',
      region: 'Babil Region',
      kind: 'boss',
      chestCount: 17,
      supportAbilities: ['Flutter'],
      details:
        'Bring Flutter to The Dragon Scars. There are 16 chests: 3 in Scar 1, 5 in Scar 2, 6 in Scar 3, 1 behind Cerberus in Secret Scar, and 1 in Scar 4. Use Ice and Water attacks to defeat Mega Red Dragon, then take Scar 5 to the Babil Region. In Agarthir, get the town chest in Jiant form, accept “Needle for Speedle,” and, in Maxima, look to the right of the Gate for Old Journalist Notes 3.',
      fieldNotes: [
        {
          title: 'Dragon Scars 1–4 & Secret Scar Route (16 Chests)',
          kind: 'pickup',
          badge: 'Room Route',
          details:
            'In Scar 1, take the left fork for Frigicite ×5, check the east nest for Hi-Potion ×3, then Flutter west and drop for Phoenix Down ×2. In Scar 2, cross north past the Red Dragons for Wobblestopper ×3, then check the east cave for Frigicite ×4. Drop twice on the left cliffs for Ether ×3, once on the right for Remedy ×2, and Flutter southeast for a Cure Seed. In Scar 3, take the two west Flutter paths for a Remedy and Hi-Potion ×2. Loop east for Dragon Scale ×4, then beat the three Red Dragons to the south. In Secret Scar, use one hit each of Fire, Ice, and Thunder to make Cerberus catchable, or beat it. Take the Fluffiflower back to the golem, then drop down the northeast cliffs for Wobblestopper ×2, a Phoenix Down, and a Fire Resistance+ Seed. In Scar 4, Flutter to the first ledge on the right for a Hi-Potion before the boss.',
        },
        {
          title: 'Secret Scar: Mega Mirages',
          kind: 'rule',
          details:
            'Cerberus is a Mega Mirage (XL). Carry it with you and choose Mega Mirage in battle to call it in place of both stacks, spending AP to summon it and use its moves.',
        },
        {
          title: 'After Mega Red Dragon: Champion Jewels in Maxima',
          kind: 'rule',
          details:
            'After you beat Mega Red Dragon, buy Warrior of Light, Refia, or Tifa’s Champion Jewel in the Tearoom for 2 Arma Gems. Equip it as a Mirajewel on the matching twin and fight in Lilikin form to change into that hero, with their skills and music, without using gauge; you can’t summon Champions while using Avatar Change.',
        },
      ],
      bossQuickCards: [
        {
          boss: 'Mega Red Dragon',
          weakness: 'Ice, Water',
          immuneOrResist: 'High Fire Resistance',
          keyDropOrImprism: 'Key of Prophecy, Mega Phoenix · Unlocks Tifa Medal + first 3 Maxima Champion Jewels',
          staggerOrBreak: 'Chain Blizzard/Water spells (Bablizz, Frigicites, Fish/Dragon Scales) to break its stance cleanly',
          killMoveWarning: 'Heavy Fire breath AoE punishes Fire-weak Ice Mirages — check stack Fire resistance before entering!',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Tifa Medal & First Maxima Champion Jewels',
          trigger: 'Unlocks immediately after defeating Mega Red Dragon (Ch. 10)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Tifa’s Champion Medal (2 Gems), and in Maxima grab at least one Champion Jewel right away to unlock Avatar Change.',
          items: [
            { item: 'Tifa’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            {
              item: 'Warrior of Light / Refia / Tifa Champion Jewels (Maxima)',
              cost: '2 Arma Gems each',
              recommended: true,
              note: 'Unlocks “Avatar Change” immediately upon first Jewel purchase',
            },
          ],
        },
      ],
      tactics: [
        'Buy your first Champion Jewel after Mega Red Dragon to earn “Avatar Change” (10G on Xbox).',
        'Clear the new Tearoom quests: “Underdog Day,” “A Duo of Three” for “The Cranberry Knights,” “Treasure Island Ahoy!”, and “I Hate Lightning!” for the Mimic Queen Memento.',
        'In Chapter 13, defeat 3 Cactuars in The Phantom Sands for “Needle for Speedle.” Catching them doesn’t count.',
      ],
      linkedMirageIds: ['mir-042', 'mir-067', 'mir-093', 'mir-138', 'mir-139', 'mir-223'],
      linkedInterventionIds: ['int-06', 'int-07', 'int-08', 'int-09'],
      linkedMiniventureIds: ['mini-03'],
      linkedChestAreaIds: ['chest-13', 'chest-14'],
      linkedSecretAreaIds: ['sec-06'],
      linkedChampionIds: ['champ-03'],
      linkedAchievementIds: ['ach-06', 'ach-33', 'ach-53'],
      tags: ['base', 'maxima'],
    },
    {
      id: 'vol2-02',
      volume: 2,
      chapterLabel: 'Chapter 11',
      title: 'Nibelheim, Valley Seven & Firion’s Five Old Journalist Notes',
      region: 'Babil Region',
      kind: 'boss',
      chestCount: 9,
      supportAbilities: ['Chill', 'Smash'],
      details:
        'In Nibelheim, switch to Jiant form for the town chest and pick up “The Birthday Present” and “Hot Hot Hunting” as they become available. In Maxima, check the alley between the inn and Honey Bee Inn for Old Journalist Notes 4. In Valley Seven, find the Jaggejaw in Cauldron 1 and follow Rydia to Cauldron 3. Rescue her on the east side to put out the wall of fire in Cauldron 2. Take the newly opened path to Cauldron 4 and use Water attacks on King Bomb for the first Key of Prophecy.',
      fieldNotes: [
        {
          title: 'Valley Seven Cauldron 1 Switches & Secret Cauldron Route (8 Chests)',
          kind: 'pickup',
          badge: 'Room Route',
          details:
            'Cauldron 1 has three chests. Follow the spiral below the middle platform for an Agility+ Seed, then go west to switches that need 4 and 5 weight, both with 50 Fire resistance. Take the Jaggejaw from the northwest chest to the golem on the east, then use Chill on the north lava bridge for Hi-Ether ×2. In Cauldron 3, Smash the rock on the north platform for a Treasure Trove, then drop for Hi-Potion ×2. To the west, use Chill and defeat the three Lv. 30 Memecoleous. The switch to Secret Cauldron needs 12 weight and 150 Fire resistance; use Red Dragon (6), Bomb (4), and Fritt (2), or Red Dragon, Cockatrice (3), and Flammantoise (3). Heal Phoenix with an X-Potion or Elixir to catch it; there are no chests here. On the east platform, Smash to the south for Bomb Fragment ×4 and to the east for a Phoenix Pinion, then head northeast to rescue Rydia from six Bombs. Back in Cauldron 2, take the spiral path past the cleared fire for a Phoenix Down. In Cauldron 4, check northeast of the Save Crystal for a Hi-Potion before King Bomb.',
        },
      ],
      bossQuickCards: [
        {
          boss: 'King Bomb',
          weakness: 'Water, Confuse, Berserk, Death',
          immuneOrResist: 'High Fire Resistance / Fire Absorb',
          keyDropOrImprism: 'King Bomb Memento, Mega Phoenix (Coliseum imprism: reduce HP once per battle)',
          staggerOrBreak: 'Burst down rapidly with Water spells / Dragon Scales before repeated swell phases',
          killMoveWarning: 'Swells after taking damage toward an explosive Fire retaliation — bring Fire resistance (also needed for Valley Seven’s 150 Fire Resistance switch route!)',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Firion’s Champion Jewel (Maxima)',
          trigger: 'Unlocks once all 5 Old Journalist Notes are collected (Note 4 in Nibelheim + Note 5 at Coliseum)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Firion’s Champion Jewel (2 Arma Gems) once all 5 Notes are turned in — grants Ultima 1 + Conserve Item.',
          items: [
            { item: 'Firion’s Champion Jewel (Maxima)', cost: '2 Arma Gems', recommended: true, note: 'Ultima 1 + Conserve Item' },
          ],
        },
      ],
      tactics: [
        'Maxima Collectible: Old Journalist Notes 4 (Nibelheim back alley) + Note 5 (Coliseum right of Administration Desk) unlock Firion’s Champion Jewel (Ultima 1 + Conserve Item) for 2 Arma Gems!',
        'For “Caretaker,” spend SP on every space in all directly connected forms of one Mirage Board line. The Silver Star means that line counts as mastered.',
        'Bring Water items/spells for King Bomb and keep Flame-resistant Mirages handy for the 150 Fire Resistance switch.',
      ],
      linkedMirageIds: ['mir-030', 'mir-035', 'mir-071', 'mir-137', 'mir-144', 'mir-145', 'mir-146'],
      linkedMiniventureIds: ['mini-04', 'mini-05'],
      linkedChestAreaIds: ['chest-15', 'chest-16'],
      linkedMurkriftIds: ['murk-05'],
      linkedSecretAreaIds: ['sec-07'],
      linkedSwitchIds: ['sw-06', 'sw-07', 'sw-08'],
      linkedChampionIds: ['champ-19'],
      linkedAchievementIds: ['ach-14'],
      tags: ['base', 'maxima'],
    },
    {
      id: 'vol2-03',
      volume: 2,
      chapterLabel: 'Chapter 12',
      title: 'The Windswept Mire, Golden Flan & Secret Fen',
      region: 'Babil Region',
      kind: 'boss',
      chestCount: 4,
      supportAbilities: ['Chill'],
      details:
        'In Fen 1, imprism the golden Lucky Toad (mandatory — it cannot be KO’d) to uncurse Snow, who provides Chill across Fen 2’s ice bridges. Imprism Flan, Water Toad, Nut Eater, and Malboro, defeat Golden Flan (weak to every element — unleash elemental chains) to unlock Snow’s Champion Medal and Jewel, and bring your own Chill Mirage for Fen 3’s western chest after Snow leaves. Step onto Fen 2’s Puzzle Switch (west of the Save Crystal) with a 14+ Weight / 25+ Water Resistance stack to enter Secret Fen, home to Flan Princess and Malboro Menace.',
      bossQuickCards: [
        {
          boss: 'Golden Flan',
          weakness: 'Every Element (Fire, Ice, Thunder, Water, Wind, Earth, Light, Dark)',
          immuneOrResist: 'High Physical Defense',
          keyDropOrImprism: 'Mega Phoenix · Unlocks Snow’s Champion Medal & Jewel (Unimprismable storyline boss)',
          staggerOrBreak: 'Skip physical attacks completely — chain every elemental spell and attack item for massive weakness multipliers',
          killMoveWarning: 'Prolonged fights invite counter-magic and self-healing — keep elemental spells firing every turn',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Snow Medal & Jewel',
          trigger: 'Unlocks after defeating Golden Flan (Ch. 12)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Snow’s Champion Medal (2 Arma Gems) toward “Canon Fodder” and grab Snow’s Champion Jewel in Maxima.',
          items: [
            { item: 'Snow’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Snow’s Champion Jewel (Maxima)', cost: '2 Arma Gems' },
          ],
        },
        {
          shopId: 'shop-03',
          shopName: 'Chocolatte Mart — After Chapter 12 Expansion',
          trigger: 'Unlocks after clearing Chapter 12 (Windswept Mire)',
          currency: 'Gil',
          recommendedBuySummary:
            'Pick up a few Protect Stones & Shell Stones — casting them on Mythril Giants & Iron Giants triggers their Prismtunities cleanly!',
          items: [
            { item: 'Protect Stone', cost: '500 Gil', recommended: true, note: 'Triggers Mythril/Iron Giant Prismtunity' },
            { item: 'Shell Stone', cost: '500 Gil', recommended: true, note: 'Triggers Mythril/Iron Giant Prismtunity' },
          ],
        },
      ],
      tactics: [
        'Imprism a Flan here and keep it in your active party for the next chapter so “Her Jiggly Highness” triggers immediately at Caravan.',
        'Bring your own Chill Mirage for Fen 3’s western Remedy ×2 bridge once Snow departs after Golden Flan.',
        'Secret Fen (return Lv. 40–45): For Flan Princess, KO Malboro Menace first, unstack, and KO your own party down to 1 active twin (bring Tranquilizers for Berserk). For Malboro Menace, inflict Oblivion with Lethean Chimes.',
        'Clear your 10th Intervention Quest in the Girl’s Tearoom whenever ready to unlock “Time Tamperer.”',
      ],
      linkedMirageIds: ['mir-021', 'mir-029', 'mir-031', 'mir-123', 'mir-124', 'mir-148', 'mir-224'],
      linkedChestAreaIds: ['chest-17'],
      linkedSecretAreaIds: ['sec-08'],
      linkedSwitchIds: ['sw-09'],
      linkedChampionIds: ['champ-04'],
      linkedAchievementIds: ['ach-26'],
      tags: ['base'],
    },
    {
      id: 'vol2-04',
      volume: 2,
      chapterLabel: 'Chapter 13',
      title: 'Desert Caravan & The Phantom Sands (Flan Party Watchpoint)',
      region: 'Desert Region',
      kind: 'watchpoint',
      chestCount: 8,
      watchpointNote:
        'Have any Flan-family Mirage in your active party when speaking to the girl by the Caravan portal so “Her Jiggly Highness” spawns.',
      recoveryStatus: 'recoverable',
      recoveryLabel: 'Recoverable · Bring Any Flan Anytime via Gate',
      bossQuickCards: [
        {
          boss: 'Sand Worm Trio (×3)',
          weakness: 'Ice, Water, Wind',
          immuneOrResist: 'Resists Earth',
          keyDropOrImprism: 'Unlocks Lightning’s Champion Medal & Jewel (Wild Sand Worm imprism: counterattack)',
          staggerOrBreak: 'Focus one Sand Worm down at a time with Ice/Water/Wind AoE to shrink incoming turn volume quickly',
          killMoveWarning: 'Stacked Earthquake & Sandstorm waves inflict Blind and drain both stacks — keep Eye Drops / Remedies ready',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Lightning Medal & Jewel',
          trigger: 'Unlocks after defeating the three Sand Worms (Ch. 13)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Lightning’s Champion Medal (2 Arma Gems) for high single-target burst and her Maxima Jewel when ready.',
          items: [
            { item: 'Lightning’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Lightning’s Champion Jewel (Maxima)', cost: '2 Arma Gems' },
          ],
        },
      ],
      details:
        'At Caravan, open the camp chest, accept “Her Jiggly Highness” (with a Flan in your party) and the first two “Taking Care of Bizzy-izzyness” deliveries. Cross The Phantom Sands (imprism Chocobo with Gysahl Greens, Cactuar with Slow, and Sand Worm with a counterattack; Maxima also spawns Moomba here), drop into Toil 2’s central sandpit for Secret Toil (Sphinx + Lure Mirajewel), and defeat the three Sand Worms to unlock Lightning’s Medal and Jewel.',
      tactics: [
        'Defeat (do not imprism!) 3 Cactuars in Phantom Sands to finish Agarthir’s “Needle for Speedle” Miniventure.',
        'Get the Lure Mirajewel in Secret Toil. Equip it when you want more encounters to level up faster.',
        'Opening chests thoroughly through Phantom Sands typically crosses 100 total chests for “Treasure Hunter.”',
      ],
      linkedMirageIds: ['mir-007', 'mir-088', 'mir-096', 'mir-152', 'mir-153', 'mir-154', 'mir-155', 'mir-236'],
      linkedMiniventureIds: ['mini-06', 'mini-07', 'mini-08'],
      linkedChestAreaIds: ['chest-18', 'chest-19'],
      linkedSecretAreaIds: ['sec-09'],
      linkedChampionIds: ['champ-05'],
      linkedAchievementIds: ['ach-20'],
      tags: ['base', 'watchpoint'],
    },
    {
      id: 'vol2-05',
      volume: 2,
      chapterLabel: 'Chapter 14',
      title: 'Figaro Castle & The Underground Prison',
      region: 'Desert Region',
      kind: 'boss',
      chestCount: 17,
      supportAbilities: ['Zap', 'Flutter'],
      details:
        'In Maxima, check the white cat at the foot of Figaro Castle for Old Personal Posting 2, the second of five for Y’shtola. Stock up at the Man in Rags Shop in Ophion 1 if you need supplies. Open 12 Underground Prison chests during Chapter 14, then use Thunder and Water attacks on Death Machine to unlock Squall’s Medal and, in Maxima, his Jewel. Start Chapter 15 before returning for the five remaining chests. You can also go back to Toil 6 of The Phantom Sands for the Chrome Giant Murkrift after Chapter 14.',
      recoveryStatus: 'recoverable',
      recoveryLabel: 'Ophion 1 Shop is Ch. 14 Only · All 17 Chests Revisit-Safe',
      bossQuickCards: [
        {
          boss: 'Death Machine',
          weakness: 'Thunder, Water, Confuse, Oblivion',
          immuneOrResist: 'High Physical Defense; resists Fire & Earth',
          keyDropOrImprism: 'Hi-Potion / Lightning Marble · Unlocks Squall’s Medal & Jewel (Imprism later in Mako Reactor 0 / Coliseum via critical hit)',
          staggerOrBreak: 'Unleash Thunder & Water magic plus the Electro/Lightning Marbles looted behind Ophion force fields',
          killMoveWarning: 'Heavy AoE laser attacks punish under-restored stacks — stock Potions/Phoenix Downs at the Ophion 1 vendor before engaging!',
        },
      ],
      fieldNotes: [
        {
          title: 'All 17 Prison Chests Across Chapters 14 and 15',
          kind: 'pickup',
          badge: '17/17 Chests',
          details:
            'In Chapter 14, there are no chests in Ophion 1, five each in Ophion 2 and 3, and two on the main floor of Ophion 4. In Chapter 15, after Shelke restores your Mirage powers, open the two chests in Ophion 5: Turbo Ether ×2 in the outer ring and Lightning Spellstone ×2 in the inner ring. Go back to the Save Crystal in Ophion 4 and Flutter east for Turbo Ether ×2 outside the door. Inside Secret Ophion, open the chests for Occult Fan, Issue 4 and Girl’s Diary, Entry 5.',
        },
        {
          title: 'Secret Ophion (Ophion 4) — Mist Dragon Revisit & Prismtunity',
          kind: 'encounter',
          badge: 'Needs Flutter (Ch. 15)',
          details:
            'Return to Ophion 4 with Flutter once Mirage powers return in Chapter 15 (after grabbing both Ophion 5 chests) to reach Secret Ophion’s 2 chests and Mist Dragon ×2. Prismtunity: heal Mist Dragon with an X-Potion, Mega-Potion, or Elixir!',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-08',
          shopName: 'Ophion 1 Man in Rags Shop (Temporary Ch. 14 Vendor)',
          trigger: 'Available inside Underground Prison Ophion 1 during Chapter 14 only',
          currency: 'Gil',
          recommendedBuySummary:
            'Restock Potions, Phoenix Downs, and status cures before Death Machine — this vendor disappears after Chapter 14 (zero exclusive items; mirrors initial Chocolatte stock).',
          temporaryNote: 'Temporary Chapter 14 vendor — disappears once Chapter 14 ends (all items remain at Chocolatte).',
          items: [
            { item: 'Potion / Antidote / Pick-Me-Up', cost: '100 Gil each', recommended: true },
            { item: 'Phoenix Down', cost: '1,000 Gil', recommended: true },
            { item: 'Eye Drops / Rememb Herbs / Smelling Salts / Wobblestopper', cost: '200 – 500 Gil' },
            { item: 'Poison Fang / Dream Powder / Flash Bomb / War Gong / Loco Weed / Lethean Chime', cost: '500 – 800 Gil' },
          ],
        },
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Squall Medal & Jewel',
          trigger: 'Unlocks after defeating Death Machine (Ch. 14)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Pick up Squall’s Champion Medal (2 Arma Gems) and his Maxima Champion Jewel when ready.',
          items: [
            { item: 'Squall’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Squall’s Champion Jewel (Maxima)', cost: '2 Arma Gems' },
          ],
        },
      ],
      tactics: [
        'Maxima Collectible: Examine the white cat at the foot of Figaro Castle for Old Personal Posting 2 (2/5).',
        'Zero random encounters here — stay out of patrolling Searchers’ vision cones (hide in Ophion 3’s west circle trash bin) and imprism a Searcher on Ophion 2’s east stairs immediately for Zap.',
        'Return to Ophion 4 with Flutter after regaining Mirage powers in Ch. 15 (grab both Ophion 5 chests first!) for Secret Ophion — throw an X-Potion, Mega-Potion, or Elixir at Mist Dragon to trigger its Prismtunity.',
        'Death Machine is vulnerable to Thunder and Water; use the Electro/Lightning Marbles looted behind the prison force fields.',
      ],
      linkedMirageIds: ['mir-140', 'mir-157', 'mir-158', 'mir-159'],
      linkedChestAreaIds: ['chest-20'],
      linkedMurkriftIds: ['murk-12'],
      linkedSecretAreaIds: ['sec-10'],
      linkedChampionIds: ['champ-06'],
      tags: ['base'],
    },
    {
      id: 'vol2-06',
      volume: 2,
      chapterLabel: 'Chapter 15',
      title: 'Mako Reactor 0 & Figaro Miniventure Sweep',
      region: 'Desert Region',
      kind: 'boss',
      chestCount: 9,
      supportAbilities: ['Zap', 'Flutter'],
      details:
        'Pick up “The Battle for Teatime I” and “Picking Up the Slacker’s Slack” at Figaro Castle, and “Taking Care of Bizzy-izzyness III” at Caravan. Bring Zap and Flutter to Mako Reactor 0. Open all 9 chests, including 2 Mimic Jackpots that count toward the 253 total. Beat the Lv. 35 Mythril Giant Murkrift in Sector 4 for the Dazzledisk and use the four terminals in the order below. Shut down the meltdown at the switch behind the east Gimme Golem in Sector 4, then defeat the Black Mages to unlock Shelke’s Medal and, in Maxima, her Jewel.',
      shopUnlocks: [
        {
          shopId: 'shop-03',
          shopName: 'Chocolatte Mart — After Chapter 15 Expansion',
          trigger: 'Unlocks after clearing Chapter 15 (Mako Reactor 0)',
          currency: 'Gil',
          recommendedBuySummary:
            'Stock Ethers, buy the -ra elemental Seed matching your main stack build, and grab Raise Seed if neither stack has a board Revive.',
          items: [
            { item: 'Ether', cost: '1,000 Gil', recommended: true, note: 'AP recovery for multi-boss fights' },
            { item: 'Raise Seed', cost: '20,000 Gil', recommended: true, note: 'Essential if no Mirage Board has Raise' },
            {
              item: 'Fira / Blizzara / Thundara / Watera / Aerora / Cura Seeds',
              cost: '20,000 Gil each',
              recommended: true,
              note: 'Pick the element matching your active stack plan',
            },
            { item: 'Esuna / Protect / Shell / Berserk Seeds', cost: '20,000 Gil each' },
            { item: 'Eldbox', cost: '1,000 Gil' },
          ],
        },
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Shelke Medal & Jewel',
          trigger: 'Unlocks after defeating the Black Mages (Ch. 15)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Shelke’s Medal (2 Gems) and in Maxima strongly consider Shelke’s Jewel (gives Reynn innate Dispel!).',
          items: [
            { item: 'Shelke’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Shelke’s Champion Jewel (Maxima)', cost: '2 Arma Gems', recommended: true, note: 'Innate Dispel for Reynn' },
          ],
        },
      ],
      tactics: [
        'You have 15 minutes during the meltdown. Give the Dazzledisk to the east Gimme Golem in Sector 4 and use the switch behind it to keep Secret Sector (Gigantuar and Gigantrot) open. If you stop the timer at the Sector 3 Save Crystal instead, you’ll have to run the meltdown again to reach Secret Sector.',
        'Sector 4 four-terminal order (terminal 3 hides west of terminal 1): South (1) → East → West (3) → North → Main Generator.',
        'Gigantuar’s Mirage Board awards the Treasure Hunter Mirajewel (boosts drop rates for rare items and Spellstones), and Shelke’s Champion Jewel grants innate Dispel to Reynn.',
      ],
      linkedMirageIds: ['mir-097', 'mir-099', 'mir-117', 'mir-143', 'mir-168', 'mir-225'],
      linkedMiniventureIds: ['mini-09', 'mini-12', 'mini-15'],
      linkedChestAreaIds: ['chest-21'],
      linkedMurkriftIds: ['murk-06'],
      linkedSecretAreaIds: ['sec-11'],
      linkedChampionIds: ['champ-07'],
      tags: ['base'],
    },
    {
      id: 'vol2-07',
      volume: 2,
      chapterLabel: 'Mid-Game Prep',
      title: 'Coliseum Checkpoint: The Nebula Nitwits & Calling Ramuh',
      region: 'Coliseum',
      kind: 'story',
      details:
        'After three Coliseum wins, clear “The Nebula Nitwits” against Ifrit★ and Shiva★. Then win the solo Ifrit★, Shiva★, and Ramuh★ bouts to catch them and earn their Mementos. The ★ marks a special form with its own Mirage Manual entry and Mirage Board. Calling Ramuh now meets a requirement for the later Tearoom quests “Fire Drill” and “Cold, Hard Justice.”',
      tactics: [
        'Use Fire on Ifrit★, Ice on Shiva★, and Thunder on Ramuh★ to catch them. Each has its own board you can master around Lv. 56 for “Legendary Caretaker.”',
        'Beat the early Coliseum opponents to earn Arma Gems and work toward 30 wins for “Winning Streak.” Catch any Mirages you still need for 50% Mirage Manual completion and “Mirage Enthusiast.”',
      ],
      linkedMirageIds: ['mir-199', 'mir-200', 'mir-201', 'mir-046', 'mir-053', 'mir-060'],
      linkedColiseumIds: ['col-041', 'col-047', 'col-048', 'col-049'],
      linkedAchievementIds: ['ach-11', 'ach-42'],
      tags: ['base'],
    },
  ],

  // =========================================================================
  // VOLUME III: Chapter 16 – Chapter 20 (vol3-01 .. vol3-06)
  // =========================================================================
  [
    {
      id: 'vol3-01',
      volume: 3,
      chapterLabel: 'Chapter 16',
      title: 'Clash on Big Bridge, Gilgamesh & Secret Tower',
      region: 'Eclipsed Region',
      kind: 'boss',
      chestCount: 8,
      details:
        'Pick up Caravan’s “Taking Care of Bizzy-izzyness IV & V” and Figaro’s “The Battle for Teatime II & III.” If you run out of Fire Spellstones, Buer and Ifreeta drop more. On Big Bridge, walk down the long west side path from the top of Segment 2 for an Elixir and the Stealth Mirajewel. In Segments 3 and 4, beat every standing Mythril Giant so Iron Giant crashes down to the left of Segment 4’s Save Crystal and opens Secret Tower. Defeat Gilgamesh to unlock Bartz’s Medal and, in Maxima, his Jewel, then clear “A Friendship Forged in Figaro.”',
      bossQuickCards: [
        {
          boss: 'Gilgamesh',
          weakness: 'No single elemental weakness; use your strongest neutral/stacked combos & Champion Medals',
          immuneOrResist: 'High status resistance',
          keyDropOrImprism: 'Unlocks Bartz’s Champion Medal & Jewel',
          staggerOrBreak: 'Maintain stack balance while pressuring with high-potency skills and Champion Medals',
          killMoveWarning: 'Multi-hit sword combos spike damage in the second half — keep Cura/Protect on hand',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Bartz Medal & Jewel',
          trigger: 'Unlocks after defeating Gilgamesh on Big Bridge (Ch. 16)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Bartz’s Champion Medal (2 Arma Gems) for strong party buffs and his Maxima Jewel.',
          items: [
            { item: 'Bartz’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Bartz’s Champion Jewel (Maxima)', cost: '2 Arma Gems' },
          ],
        },
      ],
      tactics: [
        'Grab the Stealth Mirajewel at the bottom of Segment 2’s long west side path — paired with Black Chocochick’s Flee, it lets you skip random battles cleanly whenever you backtrack or explore late-game dungeons.',
        'Cast Protect, Shell, or Haste (or throw Protect/Shell Stones) on Iron Giant inside Segment 4’s Secret Tower to trigger its Prismtunity.',
        'Imprism Magic Pot (give it an Elixir) and Baby Tonberry on Big Bridge (plus Devil Wolf in Maxima); Segment 2 is also the sole spawn point for Minotaurs in a late-game Miniventure (#35).',
      ],
      linkedMirageIds: ['mir-033', 'mir-034', 'mir-073', 'mir-101', 'mir-110', 'mir-166', 'mir-169', 'mir-173', 'mir-234'],
      linkedInterventionIds: ['int-10'],
      linkedMiniventureIds: ['mini-10', 'mini-11', 'mini-13', 'mini-14'],
      linkedChestAreaIds: ['chest-22'],
      linkedSecretAreaIds: ['sec-12'],
      linkedChampionIds: ['champ-08'],
      tags: ['base'],
    },
    {
      id: 'vol3-02',
      volume: 3,
      chapterLabel: 'Chapter 17',
      title: 'Tometown of the Ancients & The Train Graveyard (5 Murkrifts)',
      region: 'Eclipsed Region',
      kind: 'boss',
      chestCount: 21,
      supportAbilities: ['Zap', 'Smash'],
      details:
        'In Tometown of the Ancients, switch to Jiant form inside the Library of the Ancients for the high chest. In Maxima, also check Largebuncle in the library and examine the white cat in Tometown’s back alley for Old Personal Posting 3 (3/5 for Y’shtola). Open the Eclipsed Region Train Station chest, then bring Zap and Smash to collect all 19 chests in The Train Graveyard. Step on Necropolis 5’s switch (11 weight, 100 Thunder resistance) to reach Secret Necropolis, and clear all four outer Murkrifts (Manticore, Korrigan, Reaver Mu, Red Cap) to make the 5th Nightmare Murkrift appear. Beat Vampire Prime with Water and Light attacks to unlock Cloud and Celes’s Medals and Jewels, then clear Interventions #11–#12.',
      bossQuickCards: [
        {
          boss: 'Vampire Prime',
          weakness: 'Water, Light',
          immuneOrResist: 'Resists / Absorbs Dark',
          keyDropOrImprism: 'Vampire Prime Memento · Unlocks Cloud & Celes Medals/Jewels (Coliseum imprism: Light attacks)',
          staggerOrBreak: 'Sweep Werebat escorts quickly, then burst Vampire Prime with Banish / Holy Torches & Watera',
          killMoveWarning: 'HP-draining bites and status ailments (Confuse/Blind) snowball fast — keep Remedies & Smelling Salts ready',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Cloud & Celes Medals / Jewels',
          trigger: 'Unlocks after defeating Vampire Prime (Ch. 17)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy both Cloud’s and Celes’s Champion Medals (4 Arma Gems total) — Omnislash is a top physical finisher.',
          items: [
            { item: 'Cloud’s Champion Medal', cost: '2 Arma Gems', recommended: true, note: 'High-damage Omnislash' },
            { item: 'Celes’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Cloud & Celes Champion Jewels (Maxima)', cost: '2 Arma Gems each' },
          ],
        },
      ],
      tactics: [
        'Maxima Collectible: Examine the white cat in Tometown’s back alley for Old Personal Posting 3 (3/5 for Y’shtola).',
        'Necropolis 4’s top Zap panel must be triggered TWICE: first Zap aligns the bridge to SW Phoenix Pinion ×3, second Zap opens the exit to Necropolis 5.',
        'Save at Necropolis 5’s crystal before fighting the 5th Secret Necropolis Murkrift (Lv. 35 Nightmare) and bring a Dark attack to catch it — Nightmare learns Gravity, which cuts massive chunks off high-HP bosses later on.',
      ],
      linkedMirageIds: ['mir-018', 'mir-036', 'mir-082', 'mir-118', 'mir-119', 'mir-121', 'mir-176', 'mir-243'],
      linkedInterventionIds: ['int-11', 'int-12'],
      linkedChestAreaIds: ['chest-23', 'chest-24', 'chest-25'],
      linkedMurkriftIds: ['murk-07', 'murk-08', 'murk-09', 'murk-10', 'murk-11'],
      linkedSecretAreaIds: ['sec-13'],
      linkedSwitchIds: ['sw-10'],
      linkedChampionIds: ['champ-09', 'champ-10'],
      tags: ['base'],
    },
    {
      id: 'vol3-03',
      volume: 3,
      chapterLabel: 'Chapter 18 (Towns)',
      title: 'Port Besaid, Tometown & The Young Mirage Hunter Requests',
      region: 'Besaid Region',
      kind: 'story',
      chestCount: 2,
      details:
        'Open the Eclipsed Station chest (Turbo Ether ×2), the Besaid Beach south chest (Star Curtain ×5), and Port Besaid’s Jiant Lab rooftop chest (Remedy+), and examine the white cat near Port Besaid’s Gate for Old Personal Posting 4 in Maxima. Sweep Tometown, Eclipsed Station, and Port Besaid’s Chapter 18 Miniventures (#16–#28), including “The Spellstone Scholar” (Wind Spellstone is farmable from Tiamat/Time Attacks) and the sequential “Young Mirage Hunter” showings on the Besaid Shore pier.',
      fieldNotes: [
        {
          title: 'Besaid Shore & Pier Order — Young Mirage Hunter I–VIII',
          kind: 'pickup',
          badge: 'Pier Order',
          details:
            '1. Eclipsed Station: Clear “Dancer’s Dilemma” (#19, show any female Mirage) and open the chest up the stairs. 2. Besaid Beach: Walk south for Star Curtain ×5, then head north to talk to the man by the Gate for a free Gold Hourglass. 3. Port Besaid Plaza: Turn in “Scaling the Walls of Love” (#20, 5 Fish Scales), check the white cat near the Gate for Old Personal Posting 4 (Maxima), and switch to Jiant form for the Lab rooftop chest. 4. Besaid Shore Pier: Talk to the woman at the end of the pier and swap Mirages at the Port Besaid Gate to show I–VII in order before entering The Sunken Temple: I White Nakk, II Water Toad, III Mimic Queen, IV Malboro, V Magitek Armor, VI Manticore, and VII Mordskull. Return for VIII Mega Nightsqual after catching one in The Sunken Temple (or transfiguring Sharqual to Nightsqual to Mega Nightsqual). Requests IX–XII unlock in Chapter 19 and the epilogue.',
        },
      ],
      tactics: [
        'Maxima Collectible: Examine the white cat near Port Besaid’s Gate for Old Personal Posting 4 (4/5 for Y’shtola).',
        'The one-time Besaid underwater swim sequence with Tidus holds ZERO trophy chests — only sparkle pickups.',
        'For “Dancer’s Dilemma” (#19), simply show any female-type Mirage (such as Mishiva, Shiva, or Undead Princess).',
      ],
      linkedMiniventureIds: [
        'mini-16',
        'mini-17',
        'mini-18',
        'mini-19',
        'mini-20',
        'mini-21',
        'mini-22',
        'mini-23',
        'mini-24',
        'mini-25',
        'mini-26',
        'mini-27',
        'mini-28',
      ],
      linkedChestAreaIds: ['chest-26', 'chest-27'],
      tags: ['base'],
    },
    {
      id: 'vol3-04',
      volume: 3,
      chapterLabel: 'Chapter 18 (Dungeon)',
      title: 'The Sunken Temple — Unstacked Lann Watchpoint & Secret Quacheon 7',
      region: 'Besaid Region',
      kind: 'watchpoint',
      chestCount: 14,
      watchpointNote:
        'Unstack Lann before he lands the final blow on Quacho Queen for “Accursed Man-thing!” In Chapter 21, when you clear the one-time quest “The Sunken Temple’s Secret,” open all 3 chests in Secret Quacheon 7 before leaving.',
      recoveryStatus: 'permanent',
      recoveryLabel: 'One-Time Quest; You Can Fight Quacho Queen Again',
      bossQuickCards: [
        {
          boss: 'Quacho Queen',
          weakness: 'Thunder, Dark, Poison, Confuse, Death',
          immuneOrResist: 'Resists Water & Ice',
          keyDropOrImprism: 'Quacho Queen Memento · Unlocks Tidus Medal/Jewel (Coliseum imprism: restore HP)',
          staggerOrBreak: 'WATCHPOINT TRIGGER: Unstack Lann BEFORE landing the final hit to earn “Accursed Man-thing!” (recoverable anytime by talking to her as Reynn)',
          killMoveWarning: 'Water AoE & status pressure punish careless unstacking — drop her into deep red HP before unstacking Lann for the finisher',
        },
        {
          boss: 'Tonberry King',
          weakness: 'Thunder, Light, Confuse, Death',
          immuneOrResist: 'Resists Dark',
          keyDropOrImprism: 'Tonberry King Memento · Four Keys of Prophecy · Unlocks Shantotto Medal/Jewel',
          staggerOrBreak: 'Focus Tonberry King directly with Thunder/Light rather than KO’ing Tonberry minions first',
          killMoveWarning: 'Everyone’s Grudge deals devastating Dark revenge damage — 100 Dark Resistance (Floating Eye / Werebat / Mordskull / Undead Princess) completely nullifies it!',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Tidus & Shantotto Medals / Jewels',
          trigger: 'Unlocks after defeating Quacho Queen & Tonberry King (Four Keys of Prophecy)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy both Tidus’s and Shantotto’s Champion Medals (4 Arma Gems total) toward “Canon Fodder.”',
          items: [
            { item: 'Tidus’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Shantotto’s Champion Medal', cost: '2 Arma Gems', recommended: true },
            { item: 'Tidus & Shantotto Champion Jewels (Maxima)', cost: '2 Arma Gems each' },
          ],
        },
      ],
      details:
        'Climb the seagrass gravity walls through Quacheon 1–6 (no Field Support Abilities needed). Pick up both Charmchimes for the Gimme Golems, open 11 chests, and use Reflect or Star Curtains against the Mindflayer and Squidraken Murkrift in Quacheon 3. In the throne room, unstack Lann before landing the final blow on Quacho Queen to earn “Accursed Man-thing!” (if you miss it, speak to her as Reynn later to try again). Next, follow the giant clamshell to Tonberry King — hit it with Thunder and Light, and stack 100 Dark Resistance so Everyone’s Grudge deals zero damage. Claim all Four Keys of Prophecy (“A Prophecy Fulfilled”), buy Tidus and Shantotto’s Medals and Jewels, and clear Intervention #13. Once you finish the Five Cogna Lords quests in Chapter 21, clear the non-repeatable Intervention #27 (“The Sunken Temple’s Secret”) and open all 3 chests in Secret Quacheon 7 right away for 14/14 chests.',
      tactics: [
        'Unstack Lann cleanly when Quacho Queen drops into red HP and finish her with Lann’s solo attack or item for “Accursed Man-thing!”',
        '100 Dark Resistance (Floating Eye, Undead Princess, Mordskull, Deathskull, Werebat) completely nullifies Tonberry King’s Everyone’s Grudge.',
        'Shantotto has 360,000 HP in the first fight of “The Sunken Temple’s Secret” (reported; some guides estimate 225k–300k). The fight ends on its own after several turns if you just want to clear the quest; winning gives different dialogue. Then beat Cenchos to open Secret Quacheon 7 and collect the Curaga Mirajewel and two Ability Seeds.',
      ],
      linkedMirageIds: ['mir-107', 'mir-111', 'mir-112', 'mir-129', 'mir-130', 'mir-133', 'mir-156', 'mir-181', 'mir-214', 'mir-215'],
      linkedInterventionIds: ['int-13'],
      linkedChestAreaIds: ['chest-28'],
      linkedMurkriftIds: ['murk-13'],
      linkedSecretAreaIds: ['sec-14'],
      linkedChampionIds: ['champ-11', 'champ-12'],
      linkedAchievementIds: ['ach-07', 'ach-38'],
      tags: ['base', 'watchpoint'],
    },
    {
      id: 'vol3-05',
      volume: 3,
      chapterLabel: 'Chapter 19',
      title: 'Nonary Region & The Crystal Tower',
      region: 'Nonary Region',
      kind: 'boss',
      chestCount: 11,
      supportAbilities: ['Smash', 'Flutter'],
      details:
        'Open the Nonary Region exterior chest, show Ramuh, Shiva, and Ifrit at Besaid Shore for Miniventures #29–#31, then ascend The Crystal Tower (10 chests total) with Smash and Flutter. Activate the 3F Wind switch (9 Wt / 75 Wind) and 5F Earth switch (10 Wt / 75 Earth), defeat all 4 fixed Kuza Beast / Kuza Kit encounters (2F optional, 4F NE optional, 5F mandatory bridge, 1F descending stairs) to collect all 4 Clearcrysts for the 4 Ground Floor Gimme Golems, and unlock Secret Respite (Titan). Overcome Buer & Kraken (Water/Thunder/Light) and Asterius & Tiamat (Ice/Water/Wind) at the summit.',
      bossQuickCards: [
        {
          boss: 'Buer & Kraken (Chamber of Fire & Water)',
          weakness: 'Water, Thunder, Light (Kraken: Thunder, Light, Slow)',
          immuneOrResist: 'Kraken resists Water; Buer resists Dark',
          keyDropOrImprism: 'Buer Memento & Kraken Memento (Coliseum imprism: Confuse Buer, Poison Kraken)',
          staggerOrBreak: 'Burn down one boss fast with Thundara / Banish chains to cut incoming AoE turns in half',
          killMoveWarning: 'Dual-boss elemental AoE plus Blind/Confuse/Poison chains — keep Esuna and Remedies ready',
        },
        {
          boss: 'Asterius & Tiamat (Chamber of Wind & Earth)',
          weakness: 'Ice, Water, Wind (Asterius also Dark; Tiamat also Blind)',
          immuneOrResist: 'Strong resistance to Fire & Earth',
          keyDropOrImprism: 'Asterius Memento & Tiamat Memento (Coliseum imprism: Berserk Asterius, Oblivion Tiamat)',
          staggerOrBreak: 'Sweep with Ice/Water/Wind AoE and land Blind/Oblivion on Tiamat to cut breath damage',
          killMoveWarning: 'Asterius physical cleaves paired with Tiamat multi-element breaths can topple frail stacks in one turn',
        },
      ],
      tactics: [
        'On 4F, IGNORE the Green Crystal next to the NE Kuza Beast (Clearcryst 2/4) — take the eastern Red Crystal instead to advance!',
        'Titan inside Secret Respite has huge HP/Defense: trigger its Prismtunity with critical hits (Cross Slash via Kuza Beast or Helldiver) and bring a floating L Mirage to evade Gaia’s Wrath.',
        'Keep the Crystal Tower’s Warp Crystals in mind — extra endgame challenges will open here after you finish the main story. Catching the tower’s Mirages also pushes you past 75% Mirage Manual completion for “Mirage Scholar.”',
      ],
      linkedMirageIds: [
        'mir-038',
        'mir-043',
        'mir-074',
        'mir-092',
        'mir-094',
        'mir-114',
        'mir-150',
        'mir-171',
        'mir-172',
        'mir-174',
        'mir-177',
        'mir-178',
        'mir-182',
      ],
      linkedMiniventureIds: ['mini-29', 'mini-30', 'mini-31'],
      linkedChestAreaIds: ['chest-29', 'chest-30'],
      linkedSecretAreaIds: ['sec-15'],
      linkedSwitchIds: ['sw-11', 'sw-12'],
      linkedAchievementIds: ['ach-12'],
      tags: ['base'],
    },
    {
      id: 'vol3-06',
      volume: 3,
      chapterLabel: 'Chapter 20',
      title: 'The Ultima Gate, Brandelis & Balamb Garden',
      safeTitle: 'The Ultima Gate & Balamb Garden',
      region: 'Nonary Region',
      kind: 'watchpoint',
      chestCount: 1,
      watchpointNote:
        'Temporary Town Lockout: Saronia Harbor, Agarthir, and other hubs close briefly during the world crisis — every single area reopens permanently after the True Ending.',
      recoveryStatus: 'temporary-lockout',
      recoveryLabel: 'Temporary Lockout · Zero Permanent Missables (Reopens Post-True Ending)',
      bossQuickCards: [
        {
          boss: 'Brandelis',
          safeBoss: 'The Bahamutian Sovereign',
          weakness: 'No fixed elemental weakness; punish with consistent neutral/stacked burst & Champion Medals',
          immuneOrResist: 'High status resistance',
          keyDropOrImprism: '18 Arma Gems + Airship unlock (Unimprismable storyline boss)',
          staggerOrBreak: 'Trade direct damage + steady healing rather than wasting turns building multi-buff setups',
          killMoveWarning: 'Dispelga wipes long Protect/Shell/Haste buffs off both stacks — heal directly instead of over-buffing!',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Yuna, Terra & Y’shtola (“Canon Fodder” Bundle)',
          trigger: 'Unlocks after receiving the Airship in Chapter 20 (Y’shtola requires all 5 white cats)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Buy Yuna & Terra’s Medals immediately to complete all 14 Base Champion Medals (28 Arma Gems total) for “Canon Fodder” — Yuna’s Sending Medal is clutch for endgame bosses!',
          items: [
            { item: 'Yuna’s Champion Medal', cost: '2 Arma Gems', recommended: true, note: 'Sending full-party heal/revive' },
            { item: 'Terra’s Champion Medal', cost: '2 Arma Gems', recommended: true, note: 'Completes 14/14 Base Medals' },
            { item: 'Yuna & Terra Champion Jewels (Maxima)', cost: '2 Arma Gems each' },
            { item: 'Y’shtola’s Champion Jewel (Maxima)', cost: '2 Arma Gems', recommended: true, note: 'After 5th white cat in Balamb left wing' },
          ],
        },
      ],
      details:
        'Cross the Ultima Gate to confront Brandelis (avoid stacking long buffs since Dispelga wipes them; win for 18 Arma Gems!) and regroup aboard Balamb Garden. Complete Miniventures #33–#34 (“A Plight for Sore Eyes” & “Research Assistant”), loot Balamb Garden’s deck chest to the right of the elevator, and examine the white cat in the left wing for Old Personal Posting 5 (unlocking Y’shtola’s Champion Jewel!). Unlocking the Airship makes Yuna and Terra’s Medals/Jewels purchasable — buying all 14 Base Medals (28 Arma Gems) earns “Canon Fodder.”',
      tactics: [
        'Maxima Collectible: Old Personal Posting 5 in Balamb Garden’s left wing finishes all 5 white cats and unlocks Y’shtola’s Champion Jewel (Ethereal Pulse + HP++).',
        'Purchase Yuna and Terra’s Medals right after receiving the Airship to complete all 14 Base Medals for “Canon Fodder.”',
        'Do not worry if you left a collectible in Saronia or Agarthir — zero trophies or items are permanently missable.',
      ],
      linkedMiniventureIds: ['mini-33', 'mini-34'],
      linkedChestAreaIds: ['chest-33'],
      linkedChampionIds: ['champ-13', 'champ-14', 'champ-20'],
      linkedAchievementIds: ['ach-17'],
      tags: ['base', 'maxima', 'watchpoint'],
    },
  ],

  // =========================================================================
  // VOLUME IV: Chapter 21 & Postscript (vol4-01 .. vol4-08)
  // =========================================================================
  [
    {
      id: 'vol4-01',
      volume: 4,
      chapterLabel: 'Chapter 21 (Part 1)',
      title: 'Airship Murkrifts & Five Cogna Lords: Figaro (Sandstalker Watchpoint)',
      region: 'Airship World Map',
      kind: 'watchpoint',
      chestCount: 1,
      watchpointNote:
        'Sandstalker Maduin Memento: Win Quest #19 with 0 unit deaths (<20 total turns in Base / <20 player turns in Maxima — Maxima patched enemy turns out!).',
      recoveryStatus: 'recoverable',
      recoveryLabel: 'Recoverable · Free Quest #19 Replay (0 Arma Gems)',
      details:
        'Select “Airship Interior” at Sylver Park’s Gate and switch to Jiant form for the bridge chest. Fly the Airship across the world map to clear all 6 Lv. 60 Airship Murkrifts (Southwest Void, Balamb Upper Sky, Ice Twin Peaks, Under Big Bridge, East of Dragon Scars Volcano, and Southwest of Valley Seven Lake) for “All in a Day’s Murk.” Then clear Tearoom Interventions #14–#18 (unlocking “An Inseparable Pair”) and start the Five Cogna Lords minigame quests, beginning with Sandstalker in “The Five Cogna Lords: Figaro.”',
      fieldNotes: [
        {
          title: 'Chapter 21 Unlock: Minigames & The Twins’ Room Game Console',
          kind: 'rule',
          details:
            'The Five Cogna Lords quests introduce minigames with their own rules, starting with Sandstalker, where you hunt enemy pieces on a hidden grid. Replay them at the Game Console in the Twins’ Room for trophies, but replay Quest #19 itself for the Maduin Memento; it costs 0 Arma Gems to try again.',
        },
      ],
      tactics: [
        'Optimal Sandstalker opening grid: L (Terra) on B2, M (Shelke) on D4, S (Vivi) on A5; record enemy movement directions on paper.',
        'Maduin Memento ONLY drops from Intervention Quest #19 (freely replayable for 0 Arma Gems), whereas “Magitek Knight” counts wins across both Quest #19 and the Twins’ Room.',
        'Clearing the 6 Airship Murkrifts completes all 19 core Murkrifts for “All in a Day’s Murk.”',
      ],
      linkedMirageIds: ['mir-069', 'mir-183', 'mir-190', 'mir-192', 'mir-209'],
      linkedInterventionIds: ['int-14', 'int-15', 'int-16', 'int-17', 'int-18', 'int-19'],
      linkedChestAreaIds: ['chest-34'],
      linkedMurkriftIds: ['murk-14', 'murk-15', 'murk-16', 'murk-17', 'murk-18', 'murk-19'],
      linkedMinigameIds: ['mg-01'],
      linkedAchievementIds: ['ach-23', 'ach-35', 'ach-46'],
      tags: ['base', 'watchpoint'],
    },
    {
      id: 'vol4-02',
      volume: 4,
      chapterLabel: 'Chapter 21 (Part 2)',
      title: 'Remaining Four Cogna Lords & Base Minigame Mastery',
      region: 'Girl’s Tearoom',
      kind: 'boss',
      details:
        'Finish the remaining Five Cogna Lords Intervention Quests (#20–#25): Cornelia Part I unlocks Nebula Storm (finish under 1:00 for “The Fast and the Nebulous”), Cornelia Part II pits you against Omega (bring Dispel and Thunder), and Nibelheim pits you against Supraltima Weapon (its lost HP carries over if time runs out). Tometown Part I unlocks Whack-a-Cactuar (score 5,000+ points in the Twins’ Room for “Zip Zip WHACK!”), Tometown Part II fights War Machine (weak to Thunder and Water), and Port Besaid unlocks Einhänder Invasion (score 3,000+ points in the Twins’ Room for “Blitzball Ace”). Clearing all five reveals Castle Exnine (“The Final Reckoning”).',
      tactics: [
        'Twins’ Room Console lets you retry Nebula Storm (timer freezes when paused!), Whack-a-Cactuar (fairer timing; Conductor → Gigantaur → Cactuar), and Einhänder Invasion (fixed wave pattern; zero penalty for ignoring safe drones) instantaneously with zero cutscenes.',
        'Bring Dispel against Omega to strip Reflect/Haste/Berserk, then hit hard with Thunder.',
        'Supraltima Weapon keeps its damaged HP if time runs out — unleash Champions and XL Mega Mirages.',
      ],
      linkedMirageIds: ['mir-162', 'mir-189', 'mir-194', 'mir-195', 'mir-213'],
      linkedInterventionIds: ['int-20', 'int-21', 'int-22', 'int-23', 'int-24', 'int-25'],
      linkedMinigameIds: ['mg-02', 'mg-03', 'mg-04'],
      linkedAchievementIds: ['ach-08', 'ach-27', 'ach-47', 'ach-48', 'ach-49'],
      tags: ['base'],
    },
    {
      id: 'vol4-03',
      volume: 4,
      chapterLabel: 'Chapter 21 (Part 3)',
      title: 'Post-Cogna-Lords Tearoom Sweep (Ultima Weapon, Ifreeta & Ultros)',
      region: 'Girl’s Tearoom',
      kind: 'boss',
      details:
        'Before scaling the Chainroad, clear the huge wave of newly unlocked Tearoom Interventions (#26–#34 & #36): “The Sad Spiral” (Nirvalefor & Ultima Weapon), “The Sunken Temple’s Secret” (#27 — remember to open all 3 Secret Quacheon 7 chests!), “The Eye of the Desert” (Omega Bane), “Fire Drill” (Ifreeta★ for “Soul Eater”), “Finger-Whistle Crisis” (Bismarck), “For Friends or Vengeance” (Iron Muscles), “Investigating the Garden,” “Freak of Nature,” “Operation Opera” (Ultros★ for “Inking Up a Stink”), and “No One’s Tools” (Golem Head).',
      tactics: [
        'If “Fire Drill” is not visible yet, make sure you cleared “The Nebula Nitwits” and called Ramuh to the Coliseum.',
        'You can play “The Sunken Temple’s Secret” (#27) only once. After beating Cenchos, go to Secret Quacheon 7 and open all three chests: Curaga Mirajewel, Water Resistance++ Seed, and Resist Blindness Seed.',
        'Blind shuts down Ultima Weapon’s dangerous physical hits and opens its Coliseum Prismtunity later.',
      ],
      linkedMirageIds: ['mir-039', 'mir-089', 'mir-128', 'mir-184', 'mir-191', 'mir-193', 'mir-211', 'mir-218'],
      linkedInterventionIds: ['int-26', 'int-27', 'int-28', 'int-29', 'int-30', 'int-31', 'int-32', 'int-33', 'int-34', 'int-36'],
      linkedAchievementIds: ['ach-32', 'ach-34'],
      tags: ['base'],
    },
    {
      id: 'vol4-04',
      volume: 4,
      chapterLabel: 'Chapter 21 (Part 4)',
      title: 'Agarthir Cathedral & The Chainroad (Secret Ascent)',
      region: 'Castle Exnine',
      kind: 'story',
      chestCount: 5,
      details:
        'Head to Agarthir Cathedral (catch Magna Roader Purple outside so you can transfigure into all three Roader colors), examine the central altar, and climb The Chainroad. Open all 5 chests along the chain links and head south on exterior Ascent 5 to use the lower pad into Secret Ascent. Defeat or catch Paleberry King (weak to Fire and Dark; land a critical hit to open its Prismtunity) for a massive 1,100,250 base EXP payout and its Memento.',
      tactics: [
        'Skip ambush Touch Pads by going right on Ascent 2 link 2 and right on Ascent 3/4 link 3. On Exterior 2 (Ascent 5), head south first for Secret Ascent, then skip the first upper pad and step on the second to enter Final Ascent.',
        'Paleberry King’s huge EXP reward brings your whole active party up to speed for Castle Exnine.',
        'Imprism Trihyde, Lucky Toad, Manticore, Security Eye, and Entom Guard along the links to keep your Manual moving.',
      ],
      linkedMirageIds: ['mir-091', 'mir-115', 'mir-149', 'mir-151', 'mir-160', 'mir-170', 'mir-185', 'mir-188'],
      linkedChestAreaIds: ['chest-31'],
      linkedSecretAreaIds: ['sec-16'],
      tags: ['base'],
    },
    {
      id: 'vol4-05',
      volume: 4,
      chapterLabel: 'Chapter 21 Finale',
      title: 'Castle Exnine (27 Chests), Segwarides, Pellinore & Brandelis',
      safeTitle: 'Castle Exnine (27 Chests) & Normal Ending',
      region: 'Castle Exnine',
      kind: 'boss',
      chestCount: 27,
      details:
        'Navigate the mapless pipe-and-cube labyrinth of Castle Exnine (Ordeals 1–10 + Ordeal 11 Boss Chamber, 0 chests) to open all 27 treasure chests — 12 of them are packed into Ordeal 8, including Chests #25–#27 behind the 11 Wt / 125 Ice Resistance Puzzle Switch. Activate all 3 entrance Warp Crystals (Ordeals 4, 7, and 10), defeat all 5 Auto-Reflect Carbuncles with physical attacks (claiming Carbuncle Memento on the 5th), imprism Yurugu once Tama departs in Ordeal 9, and defeat Segwarides, Pellinore, and Brandelis in Ordeal 11 to unlock “The End?” Save your cleared file after the credits.',
      bossQuickCards: [
        {
          boss: 'Castle Exnine Finale: Auto-Reflect Carbuncles & Brandelis Group',
          safeBoss: 'Castle Exnine Finale: Auto-Reflect Carbuncles & Ordeal 11 Bosses',
          weakness: 'Carbuncles: Dark Physical (Eclipse Bite) · Segwarides: Light · Pellinore: Water, Dark',
          immuneOrResist: 'All 5 Carbuncles carry permanent Auto-Reflect (magic bounces back!)',
          keyDropOrImprism: 'Carbuncle Memento (5th Carbuncle) + Normal Ending clear save (“The End?”)',
          staggerOrBreak: 'Physical attacks ONLY on Carbuncles; against Brandelis, summon XL Behemonster and trigger low-HP Revenge Blast for massive burst',
          killMoveWarning: 'Ordeal 10 has a Warp Crystal ONLY (no Save Crystal) — warp back to entrance to save before the 5th Carbuncle and Ordeal 11!',
        },
      ],
      tactics: [
        'Mapless Orientation: After every random battle your party leader keeps facing their exact pre-battle direction, and pipes with flowing crystal souls always point forward toward the exit.',
        'Prep an 11+ Weight / 125+ Ice Resistance stack at Ordeal 7’s Save/Warp Crystal (or carry a Seraphone) for Ordeal 8’s switch — note Ordeal 10 has a Warp Crystal only (no Save Crystal; warp out to save before the 5th Carbuncle!).',
        'Carbuncles carry permanent Reflect — stick to physical strikes (Dark physical like Eclipse Bite melts them); summon XL Behemonster and unleash Revenge Blast at low HP to shred Brandelis.',
      ],
      linkedMirageIds: ['mir-003', 'mir-019', 'mir-072', 'mir-161', 'mir-163', 'mir-180', 'mir-186', 'mir-187'],
      linkedChestAreaIds: ['chest-32'],
      linkedSwitchIds: ['sw-13'],
      linkedAchievementIds: ['ach-02'],
      tags: ['base'],
    },
    {
      id: 'vol4-06',
      volume: 4,
      chapterLabel: 'Postscript (Part 1)',
      title: 'Reload Save, Answer “No!” & Subdue the Seven Pleiades',
      region: 'Girl’s Tearoom',
      kind: 'postscript',
      details:
        'Reload your cleared save after the Castle Exnine credits and answer “No!” when Serafie asks if you accept the outcome to begin the Postscript. Check Serafie’s rumors in Plaza 99, catch the three Coliseum Pleiades (Ifrit★, Shiva★, and Ramuh★ in “Hot Temper, Warm Heart,” “The Ice Sculpture Collector,” and “The Responsible One”) if you have not already, and clear the four Pleiad Tearoom Interventions (#37 “The Demon Dyad Revealed” for Bahamut★, #38 “When the Past Still Haunts” for Diabolos★, #39 “Ancestral Acrimony” for Leviathan★, and #40 “A Clash of Swords” for Odin★) to earn their XL Prismariums, Girl’s Diaries 7–10, and “The Dyad’s Servants.”',
      fieldNotes: [
        {
          title: 'How the Postscript & True Ending Work',
          kind: 'rule',
          details:
            'Beating Castle Exnine gives you the Normal Ending. Reloading that cleared save and telling Serafie “No!” rewinds the story into the Postscript epilogue, where recruiting the Seven Pleiades and finishing the remaining quests leads to the True Ending and opens postgame content.',
        },
      ],
      tactics: [
        'Clear any unfinished Tearoom quests before you say “Yes” to Serafie. Finish the 41 original-game quests and claim their rewards to avoid repeating the final fight later.',
        'Bahamut★ (Megaflare) and Odin★ join Behemonster as top-tier XL Mega Mirages for postgame farming and superbosses.',
        'Open and read every Girl’s Diary in Key Items for Who’s Who. On PS4 and Switch, a New Game+ bug hides Rydia’s “Prismarium Prison Breaks” section even if Who’s Who shows 100%. Keep your original save if you want to read it; it is not required for any trophy.',
      ],
      linkedMirageIds: ['mir-202', 'mir-203', 'mir-204', 'mir-205'],
      linkedInterventionIds: ['int-37', 'int-38', 'int-39', 'int-40'],
      linkedAchievementIds: ['ach-36'],
      tags: ['base', 'postgame'],
    },
    {
      id: 'vol4-07',
      volume: 4,
      chapterLabel: 'Postscript (Part 2)',
      title: 'Vestiges of Life, Tamamohimé, Diva Serafie & The 41-Quest EX Gate',
      safeTitle: 'Vestiges of Life, Final Miniventures & The 41-Quest EX Gate',
      region: 'Girl’s Tearoom',
      kind: 'watchpoint',
      watchpointNote:
        'Before telling Serafie “Yes” for Operation Salvation, finish all 41 Base Intervention Quests and claim their rewards. That opens the three bonus areas, EX Dungeons A, B, and C, as soon as you reach the True Ending and saves you a rematch. Only #1–#41 count: skip the free add-on #42 “A Bridge’s Woes” and Maxima #43–#45 for this check.',
      recoveryStatus: 'recoverable',
      recoveryLabel: 'Recoverable via Final-Boss Replay · Clear All 41 Now to Avoid Rematch',
      shopUnlocks: [
        {
          shopId: 'shop-06',
          shopName: 'Girl’s Tearoom — High-Tier Endgame Ability Seeds',
          trigger: 'Unlocks after clearing all 41 Base Interventions & buying all 14 Base Champion Medals',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Prioritize Dispel, Haste, and Reflect Seeds (4 Gems each), then Death (for EX Dungeon Z XP farming), Flare, and Ultima only for active endgame stacks. Never trade Arma Gems for Gil until all Medals & Jewels are bought!',
          items: [
            { item: 'Dispel / Haste / Reflect Seeds', cost: '4 Arma Gems each', recommended: true, note: 'Core endgame utility trio' },
            { item: 'Death Seed', cost: '10 Arma Gems', recommended: true, note: 'Can instantly KO EX Dungeon Z Behemoth stacks (odds not confirmed)' },
            { item: 'Flare / Holy / Meteor / Arise Seeds', cost: '10 Arma Gems each', recommended: true, note: 'Endgame superboss & Time Attack staples' },
            { item: 'Ultima Seed', cost: '15 Arma Gems', recommended: true, note: 'Top AoE finisher for Time Attacks' },
            { item: 'Quake / Bio / Regen / Bravery / Faith / Abyss Seeds', cost: '4 Arma Gems each' },
            { item: 'Elemental Resistance+ Seeds (All 8 Elements)', cost: '1 Arma Gem each', note: 'Great for Maxima 6-Seal switches' },
            { item: 'All Resistances+ Seed', cost: '20 Arma Gems' },
            { item: 'Safety Bit / Stealth / Vigilance / First Strike / Status-Resist Seeds', cost: '10 Arma Gems each' },
          ],
        },
      ],
      details:
        'Start “Vestiges of Life” with Serafie: speak to the Girl in the Tearoom, visit Sherlotta, fight through the short Icicle Ridge path to defeat Kyubi, then return to the Tearoom and answer “No” when Serafie asks to start the finale. Claim the Miniventure reward in your Adventure Log for the Tamamohimé and Kyubi Mementos and transfigure Tama for “Nine Lives.” Show Tamamohimé at Besaid Shore (#32) and defeat 6 Minotaurs in Big Bridge Segment 2 (#35) to finish all 35 Miniventures (“People Pleaser”). Before starting Operation Salvation, finish and claim rewards for all 41 Base Tearoom Interventions (#1–#41 Base only, ending with #35 “A Smidge of Micro-Envy” and #41 “Cold, Hard Justice”) for “Transcender of Time.” Free DLC #42 “A Bridge’s Woes” (Omega God) is optional and does not count toward the 41-quest gate.',
      tactics: [
        'Verify 41/41 Base Interventions (82 Arma Gems) with rewards claimed in the Girl’s Tearoom — do NOT count Free DLC #42 or Maxima #43–#45 toward the 41-base pre-Salvation gate.',
        'If “Transcender of Time” does not unlock on Xbox after all 41 Base Interventions, finish the three Maxima postgame quests and try replaying the first Tearoom quest for free (reported; exact unlock trigger not confirmed). The EX Dungeon gate still only checks the 41 Base Interventions.',
        'Miniventure #35 Minotaurs ONLY spawn in Big Bridge Segment 2 — do not hunt Segments 1, 3, or 4.',
        'Omega God (#42 “A Bridge’s Woes”) masters around Lv. 35–45 (46 SP), making it one of the fastest free boards toward Legendary Caretaker.',
      ],
      linkedMirageIds: ['mir-002', 'mir-004', 'mir-013', 'mir-015', 'mir-198', 'mir-212'],
      linkedInterventionIds: ['int-35', 'int-41', 'int-42'],
      linkedMiniventureIds: ['mini-32', 'mini-35'],
      linkedAchievementIds: ['ach-28', 'ach-30', 'ach-31', 'ach-37'],
      tags: ['base', 'dlc', 'postgame', 'watchpoint'],
    },
    {
      id: 'vol4-08',
      volume: 4,
      chapterLabel: 'Postscript Finale',
      title: 'Operation Salvation & Exnine Bahamut (True Ending)',
      safeTitle: 'Operation Salvation & The True Ending',
      region: 'Castle Exnine',
      kind: 'boss',
      details:
        'Once all 41 Base Interventions (#1–#41 Base only; Free DLC #42 and Maxima #43–#45 do not count) are finished with rewards claimed, speak with Serafie in Plaza 99 and confirm Operation Salvation to start the multi-part True Ending boss sequence (Lann solo against Segwarides, Reynn solo against Plumed Knight, both against Pellinore, then Brandelis and Exnine Bahamut). Winning earns “Turn Those Corners Up,” permanently reopens every locked town across Grymoire, opens EX Dungeons A, B, and C in the Girl’s Tearoom, and (in Maxima) gives you the reusable Treasure Tracker chest radar.',
      bossQuickCards: [
        {
          boss: 'Exnine Bahamut',
          safeBoss: 'The Exnine Final Boss',
          weakness: 'During Megaflare countdown: −200 vulnerable to EVERY element except its most recently used element',
          immuneOrResist: 'Becomes immune to its most recently used element',
          keyDropOrImprism: 'True Ending (“Turn Those Corners Up”) · Reopens all towns · Unlocks EX Dungeons A/B/C & Maxima Treasure Tracker',
          staggerOrBreak: 'Track its latest elemental attack and slam any opposite element at −200 weakness (or summon XL Behemonster Revenge Blast during countdown)',
          killMoveWarning: 'Arcarmament 1-4-6 & Megaflare Cannon deal lethal party-wide bursts — carry Dispel, X-Potions, Mega-Ethers, and Yuna’s Sending Medal!',
        },
      ],
      shopUnlocks: [
        {
          shopId: 'shop-04',
          shopName: 'Chocolatte Mart — Full Postscript Selection',
          trigger: 'Unlocks upon entering Postscript',
          currency: 'Gil',
          recommendedBuySummary:
            'Stock X-Potions, Hi-Ethers, and Phoenix Pinions for Operation Salvation & EX Dungeons, plus Banishra Seed for fast Time Attack sweeps.',
          items: [
            { item: 'X-Potion', cost: '10,000 Gil', recommended: true, note: 'Full heal & instant-kills Hidden Dungeon Lich!' },
            { item: 'Hi-Ether', cost: '3,000 Gil', recommended: true },
            { item: 'Phoenix Pinion', cost: '5,000 Gil', recommended: true },
            { item: 'Banishra Seed', cost: '30,000 Gil', recommended: true, note: 'Fast Light AoE for Time Attacks' },
            { item: 'Half Mega-Potion / Half Mega-Ether', cost: '10,000 / 20,000 Gil' },
            { item: 'Firaga / Blizzaga / Thundaga / Waterga / Aeroga / Curaga / Balancega Seeds', cost: '50,000 Gil each' },
            { item: 'Slow Seed / Sleep Seed', cost: '20,000 / 30,000 Gil' },
          ],
        },
      ],
      tactics: [
        'Pre-Gauntlet Loadout: Slot Resist Confusion + Banishra on Lann (counters Segwarides’s Disaster), Ice Resistance + Dark attacks on Reynn (for Plumed Knight/Pellinore), plus Libra, Reflect, Dispel, X-Potions, Mega-Ethers, Yuna’s Sending Medal, and XL Behemonster + Bahamut★.',
        'In Exnine Bahamut’s countdown phase (Champions disabled), cast Libra or track its last element and slam any other element at −200 weakness — or unleash Behemonster Revenge Blast before Megaflare Cannon.',
        'Save your True Ending clear file — EX Dungeons A/B/C, Castle Exnine Secret Ordeal, and the Maxima postgame chain (vol5-03–06, unlocking vol5-07 once Garland, The Immortal Dark Dragon, and Nine Bean Coffee are cleared) now open!',
      ],
      linkedAchievementIds: ['ach-03'],
      tags: ['base', 'postgame'],
    },
  ],

  // =========================================================================
  // VOLUME V: Postgame EX Dungeons & Maxima Superbosses (vol5-01 .. vol5-08)
  // =========================================================================
  [
    {
      id: 'vol5-01',
      volume: 5,
      chapterLabel: 'Postgame EX',
      title: 'EX Dungeons A, B, C & Z — EXP Boost, 253/253 Chests & XG',
      region: 'Girl’s Tearoom & EX',
      kind: 'ex-dungeon',
      chestCount: 36,
      supportAbilities: ['Sizzle', 'Zap', 'Flutter', 'Chill'],
      details:
        'Step into the right-hand Tearoom portal (EX Dungeon A) right away to open Chest #1 for the EXP Boost Mirajewel and equip it immediately. Next, visit Castle Exnine Ordeal 11 and take its purple crystal into the Secret Ordeal to defeat Elasmos for 17/17 Secret Areas (“Thirst for the Undiscovered”). Then clear EX Dungeon A (10 chests, Sizzle, 10 weight / 100 Water switch, Shivver trio), EX Dungeon B (11 chests, Zap, Mimic Jackpot, Rairamuh trio), and EX Dungeon C (14 chests, Flutter and Chill, Gleefrit trio) to unlock EX Dungeon Z. Open the 253rd chest (Girl’s Diary, Entry 14) in EX Dungeon Z Area 6 for “Treasure Liberator,” then defeat XG using Behemonster’s Revenge Blast for “Across the Unknown” and “Crossover Cogna.”',
      fieldNotes: [
        {
          title: 'Postgame Unlock: EX Dungeons & 3-Mirage Stacks',
          kind: 'rule',
          details:
            'After the True Ending and all 41 Base Intervention Quests, enter the three portals in the Girl’s Tearoom for EX Dungeons A, B, and C; beat their bosses to open EX Dungeon Z. The four dungeons hold 36 chests, tougher fights, and new Mirage forms. You can now also use Stack Setup to replace either twin with a third Mirage.',
        },
      ],
      bossQuickCards: [
        {
          boss: 'XG (EX Dungeon Z Pinnacle)',
          weakness: 'Berserk; neutral high-potency XL Mega Mirage bursts',
          immuneOrResist: 'High all-around resistances across Flight & Humanoid modes',
          keyDropOrImprism: 'XG Memento & Standalone XL Mirage Board (“Across the Unknown” & “Crossover Cogna”)',
          staggerOrBreak: 'Summon XL Behemonster, take hits down to low HP, and crush XG with Revenge Blast',
          killMoveWarning: 'Mode-shift beam barrages hit hard — heal and refill AP before summoning Behemonster or Bahamut★',
        },
      ],
      tactics: [
        'Equip Stealth + EXP Boost + Treasure Hunter + Haste Mirajewels and slot Black Chocochick (Flee) to zip straight to EX chests and bosses.',
        'If “Treasure Liberator” does not pop after EX Dungeon Z’s chest, use the Maxima Treasure Tracker (No Signal / Faint Sound / Loud Sound) against the 38-area chest checklist.',
        'Keep the EXP Boost Mirajewel on permanently while clearing EX Z and preparing for 100-Board Mastery.',
      ],
      linkedMirageIds: ['mir-048', 'mir-050', 'mir-055', 'mir-057', 'mir-062', 'mir-064', 'mir-134', 'mir-136', 'mir-197'],
      linkedChestAreaIds: ['chest-35', 'chest-36', 'chest-37', 'chest-38'],
      linkedSecretAreaIds: ['sec-17'],
      linkedSwitchIds: ['sw-14'],
      linkedAchievementIds: ['ach-21', 'ach-24', 'ach-44', 'ach-45'],
      tags: ['base', 'postgame'],
    },
    {
      id: 'vol5-02',
      volume: 5,
      chapterLabel: 'Postgame Mastery',
      title: 'EX Dungeon Z Area 6 XP Farm — Lv. 99 & 100 Mastered Mirage Boards',
      region: 'Girl’s Tearoom & EX',
      kind: 'watchpoint',
      watchpointNote:
        'Silver Stars COUNT (+1 per completed transfiguration line; Gold Stars are NOT required). Discard duplicate Mirajewels regularly so you never hit the 99-Mirajewel cap!',
      recoveryStatus: 'inventory-cap',
      recoveryLabel: 'Postgame Cleanup · Keep Mirajewels Below 99',
      details:
        'Camp beside the Wellspring Woods save crystal in EX Dungeon Z Area 6 with EXP Boost + Lure Mirajewels equipped (remove Stealth!). Power your two main endgame stacks (such as Ponini/Reynn/Holy Dragon + Zapt/Lann/Ramuh★) plus Behemonster and Bahamut★ to Lv. 99 while rotating 6 reserve Mirages through your party to master 100 Mirage Boards for “Legendary Caretaker” and cross 500 battles for “Battle Fanatic.”',
      tactics: [
        'The Death Mirajewel or Seed can instantly KO Area 6 Behemoth stacks when it lands (exact odds not confirmed). Keep Ramuh★ Judgement Bolt or Bahamut★ Megaflare ready for misses, Kraken, and the other waves.',
        'Master all standalone ★ Sui Generis and DLC/Maxima boards first (Lv. 45–60 each) before tackling multi-branch families.',
        'Heal free at the Area 6 save crystal after every wave — zero item burn.',
      ],
      linkedMirageIds: ['mir-206', 'mir-207', 'mir-208'],
      linkedAchievementIds: ['ach-15', 'ach-19'],
      tags: ['base', 'postgame', 'watchpoint'],
    },
    {
      id: 'vol5-03',
      volume: 5,
      chapterLabel: 'Maxima Endgame (1/5)',
      title: 'Maxima Interventions, Noctis Fishing & All 20 Champion Jewels',
      region: 'Besaid Region',
      kind: 'maxima',
      watchpointNote:
        'HARD 99-MIRAJEWEL CAP: Clear duplicate Mirajewels so you have open slots BEFORE fishing with Noctis or buying your final Champion Jewels!',
      recoveryStatus: 'inventory-cap',
      recoveryLabel: 'Inventory-Cap Trap (<99) · Zero Permanent Missables',
      shopUnlocks: [
        {
          shopId: 'shop-05',
          shopName: 'Girl’s Tearoom — Final Maxima Champion Jewels',
          trigger: 'Unlocks as you clear Maxima Interventions #43–#45 (Noctis’s Jewel is earned by fishing, NOT bought)',
          currency: 'Arma Gems',
          recommendedBuySummary:
            'Free inventory slots below the 99-Mirajewel hard cap BEFORE buying Cecil, Zack, and Serah’s Jewels or fishing with Noctis!',
          items: [
            { item: 'Cecil’s Champion Jewel (Maxima)', cost: '2 Arma Gems', recommended: true, note: 'After Intervention #43' },
            { item: 'Zack’s Champion Jewel (Maxima)', cost: '2 Arma Gems', recommended: true, note: 'After Intervention #44' },
            { item: 'Serah’s Champion Jewel (Maxima)', cost: '2 Arma Gems', recommended: true, note: 'After Intervention #45' },
            { item: 'Noctis’s Champion Jewel (Maxima)', cost: 'Fishing Reward (20,000+ pts)', recommended: true, note: 'Not bought — earned on Besaid pier' },
          ],
        },
      ],
      details:
        'Clear all three Maxima postgame Intervention Quests in order: #43 “Bloom in the Moonlight” (Cecil’s Jewel), #44 “SOLDIER Honor” (Zack’s Jewel), and #45 “Angel in the Flower Field” (Serah’s Jewel). Then visit the end of Port Besaid’s Shore pier to fish with Noctis: reach 10,000+ points accurately to trigger the “!” Leviathan bite, then mash all four face buttons (zero wrong-button penalty!) to land Leviathan (“Fishing Up a Dream”) and push your final score past 20,000 points for Noctis’s Champion Jewel. Buy any remaining Jewels in the Girl’s Tearoom to unlock “Save the World.”',
      fieldNotes: [
        {
          title: 'Postgame Unlock: Maxima Endgame Content',
          kind: 'rule',
          details:
            'In Maxima, the True Ending opens three new Intervention Quests and fishing at the end of the pier on Port Besaid’s shore. Look for Serafie’s rumors and new routes at The Crystal Tower to find the harder boss fights. If you’re playing without Maxima, skip to the final Coliseum and Mirage Manual step.',
        },
        {
          title: 'New Game+ in Maxima',
          kind: 'rule',
          details:
            'New Game+ appears on the title screen after the True Ending: it restarts the story with your levels and up to 200 stored Mirages, and adds the optional Nightmare difficulty in Config for harder fights and better drops. Finish this playthrough first if you want to keep all your progress, since starting New Game+ overwrites the cleared save and does not carry over everything.',
        },
      ],
      tactics: [
        'Don’t forget Mel (#247): speak with Mel to the right of The Coliseum counter and heal Mel with Potions to imprism.',
        'Clear the Maxima Coliseum bouts for Syldra★ (#244) and Shiva-Ixion (#245) and hunt Airship Mecha Choco (#230) while finishing your Maxima Mirage roster.',
        'Verify all 5 Firion Old Journalist Notes and all 5 Y’shtola white cat Old Personal Postings are turned in.',
      ],
      linkedMirageIds: ['mir-230', 'mir-244', 'mir-245', 'mir-247'],
      linkedInterventionIds: ['int-43', 'int-44', 'int-45'],
      linkedChampionIds: ['champ-15', 'champ-16', 'champ-17', 'champ-18'],
      linkedColiseumIds: ['col-100', 'col-101'],
      linkedMinigameIds: ['mg-05'],
      linkedAchievementIds: ['ach-50', 'ach-54'],
      tags: ['maxima', 'postgame', 'watchpoint'],
    },
    {
      id: 'vol5-04',
      volume: 5,
      chapterLabel: 'Maxima Endgame (2/5)',
      title: 'Maxima Hidden Dungeon — Four Fiends, Exclusive Mirages & Garland',
      region: 'Nonary Region',
      kind: 'maxima',
      details:
        'Ride The Crystal Tower’s red crystal to the former Ultima Gate to enter the Maxima Hidden Dungeon. Clear all four elemental crystal routes — Earth (imprism Daigoro/Gamit/Yojimbo in Watchplains, X-Potion kills Lich instantly!), Fire (Marilith — Water/Behemonster), Water (Kraken — Thunder/Light), and Wind (imprism Sylphine with Earth Hammers in Dragon Scars Room 1, then Tiamat). Enter the unlocked central route to face Garland alongside all Four Fiends for Garland’s Prismarium and “Cycle of Battle.”',
      bossQuickCards: [
        {
          boss: 'Garland & The Four Fiends (Hidden Dungeon)',
          weakness: 'Lich: X-Potion instant kill! · Marilith: Water · Kraken: Thunder, Light · Tiamat: Ice/Wind',
          immuneOrResist: 'Each elemental Fiend resists/absorbs its home element',
          keyDropOrImprism: 'Garland Prismarium (Standalone Mirage Board + Dark Resistance++ Mirajewel) & “Cycle of Battle”',
          staggerOrBreak: 'Optimal kill order: (1) X-Potion + hit insta-kills Lich, (2) Behemonster Revenge Blast sweeps Marilith & Kraken, (3) Mega-Ether → Bahamut★ Megaflare finishes Tiamat & Garland',
          killMoveWarning: 'Leaving Lich alive invites Death/Dark spikes while all four Fiends layer AoE — delete Lich on Turn 1!',
        },
      ],
      tactics: [
        'Route cheat sheet: Earth Room 1 = 2nd crystal in front of blocked door; Fire Room 1 = east then north back platform; Water Room 1 = left crystal; Wind Room 1 = right fork down ledges.',
        'Best Garland fight order: first use an X-Potion and one hit to knock out Lich right away, then use Behemonster’s Revenge Blast to clear Marilith and Kraken, and finally use a Mega-Ether and summon Bahamut★ to sweep Tiamat and Garland with Megaflare.',
        'You only need to imprism ONE of Daigoro/Gamit/Yojimbo (and Moomba already transfigures into Lesser Coeurl/Coeurl!).',
      ],
      linkedMirageIds: ['mir-233', 'mir-235', 'mir-237', 'mir-238', 'mir-239', 'mir-240', 'mir-241', 'mir-242', 'mir-246'],
      linkedAchievementIds: ['ach-51'],
      tags: ['maxima', 'postgame'],
    },
    {
      id: 'vol5-05',
      volume: 5,
      chapterLabel: 'Maxima Endgame (3/5)',
      title: 'Maxima Superboss: Six Airship Seals & The Immortal Dark Dragon',
      safeTitle: 'Maxima Superboss: Six Airship Seals & The Sealed Secret Dragon',
      region: 'Airship World Map',
      kind: 'maxima',
      details:
        'Enter the purple portal beside The Crystal Tower stairs and inspect the sealed throne. Fly the Airship to all six “? ? ?” Elemental Seal Puzzle Switches (Fire 15 Wt/150, Earth 14 Wt/200, Thunder 14 Wt/175, Ice 14 Wt/150, Water 14 Wt/150, Wind 14 Wt/175 — exact Mirage combinations listed in the Puzzle Switches tab). Return to the throne to battle The Immortal Dark Dragon, earn the Initial Haste Mirajewel, and unlock “Dark Dragon.”',
      bossQuickCards: [
        {
          boss: 'The Immortal Dark Dragon',
          safeBoss: 'The Sealed Secret Dragon',
          weakness: 'Neutral XL burst (Behemonster Revenge Blast & Bahamut★ Megaflare)',
          immuneOrResist: 'High elemental resistance & heavy Phase 1 physical counters',
          keyDropOrImprism: 'Initial Haste Mirajewel & “Dark Dragon”',
          staggerOrBreak: 'Dispel Bravery immediately in Phase 1; during the clone phase, summon Lv. 99 Behemonster, defend to half HP, and wipe BOTH dragons simultaneously with Revenge Blast',
          killMoveWarning: 'Clone phase demands synchronized AoE damage — killing one dragon early lets the survivor punish your party relentlessly!',
        },
      ],
      tactics: [
        'Dispel the dragon’s Bravery buffs immediately and expect heavy counterattacks during Phase 1.',
        'Once it summons a replica of itself, top off AP and summon Lv. 99 Behemonster — defend down to half HP, then sweep both dragons simultaneously with Revenge Blast (follow up with Bahamut★ Megaflare if needed).',
      ],
      linkedSwitchIds: ['sw-15', 'sw-16', 'sw-17', 'sw-18', 'sw-19', 'sw-20'],
      linkedAchievementIds: ['ach-55'],
      tags: ['maxima', 'postgame'],
    },
    {
      id: 'vol5-06',
      volume: 5,
      chapterLabel: 'Maxima Endgame (4/5)',
      title: 'Maxima Superboss: Enna Kros, Tama & Serafie (Nine Bean Coffee)',
      safeTitle: 'Maxima Superboss: Nine Bean Coffee Challenge',
      region: 'Nine Wood Hills',
      kind: 'maxima',
      details:
        'Read Serafie’s “Challenge from a God” rumor and walk into Nine Bean Coffee on Nine Wood Hills’ North Promenade to challenge Enna Kros, Tama, and Serafie. Tama can cast Timewalk exactly 8 times to revive fallen allies — burn through all 8 revives systematically by repeatedly KO’ing Ice/Dark-weak Serafie while chipping Enna Kros with Gravity and Flare, earning the Initial Regen Mirajewel and “Nicely Done.”',
      bossQuickCards: [
        {
          boss: 'Enna Kros, Tama & Serafie (Nine Bean Coffee)',
          safeBoss: 'Nine Bean Coffee Challenge (The Creator of Grymoire, Tama & Serafie)',
          weakness: 'Serafie: Ice, Dark · All three vulnerable to Gravity (Nightmare)',
          immuneOrResist: 'Enna Kros resists status ailments & elemental cheese',
          keyDropOrImprism: 'Initial Regen Mirajewel & “Nicely Done”',
          staggerOrBreak: 'Open with Haste + Gravity, then repeatedly KO Ice/Dark-weak Serafie to exhaust all 8 of Tama’s Timewalk revives before bursting Enna Kros with Bahamut★ Megaflare & Flare',
          killMoveWarning: 'Tama’s Timewalk revives fallen allies exactly 8 times — drain all 8 charges on Serafie first so you never waste burst turns!',
        },
      ],
      tactics: [
        'Bring Nightmare (Gravity), Blizzara/Abyss/Flare Mirajewels & Seeds, Dispel, Haste, Megalixirs, and Lv. 99 Behemonster + Bahamut★.',
        'Open with Haste + Gravity to halve all three HP bars, focus Serafie with Ice/Dark and Behemonster Revenge Blast to drain all 8 Timewalks, then finish Enna Kros with Bahamut★ Megaflare and Flare.',
      ],
      linkedAchievementIds: ['ach-52'],
      tags: ['maxima', 'postgame'],
    },
    {
      id: 'vol5-07',
      volume: 5,
      chapterLabel: 'Maxima Finale (5/5)',
      title: 'Maxima Finale: Enhanced Brandelis & The Secret Ending',
      safeTitle: 'Maxima Finale: Plaza 99 Rematch & The Secret Ending',
      region: 'Nine Wood Hills',
      kind: 'maxima',
      details:
        'After defeating Garland, The Immortal Dark Dragon, and Nine Bean Coffee, read Serafie’s new rumor and enter the portal in Nine Wood Hills Plaza 99 to challenge Enhanced Brandelis and the rematch finale. Clear both phases to earn the Conserve AP Mirajewel (all AP costs −1!), “Bahamutian Redux,” and the Maxima Secret Ending.',
      bossQuickCards: [
        {
          boss: 'Enhanced Brandelis (Plaza 99 Rematch)',
          safeBoss: 'The Enhanced Bahamutian Sovereign (Plaza 99 Rematch)',
          weakness: 'Gravity (Phase 1) · Low-HP Behemonster Revenge Blast (Phase 2)',
          immuneOrResist: 'High status resistance & Dispel-requiring self-buffs',
          keyDropOrImprism: 'Conserve AP Mirajewel (all AP costs −1!) · “Bahamutian Redux” & Maxima Secret Ending',
          staggerOrBreak: 'Phase 1: Gravity + Dispel + X-Potions. Phase 2: On the 10-turn Megaflare Cannon countdown, Megalixir → summon Behemonster, self-attack to half HP, and chain Revenge Blasts',
          killMoveWarning: 'Megaflare Cannon ends the 10-turn countdown with a devastating wipe — Behemonster’s Last Stand survives at 1 HP for a decisive final Revenge Blast!',
        },
      ],
      tactics: [
        'Phase 1: Open with Gravity, Dispel enemy buffs, and keep HP topped off with X-Potions.',
        'Phase 2: Once the 10-turn Megaflare Cannon countdown starts, use a Megalixir, summon Behemonster, attack yourself down to half HP while the boss waits, and chain Revenge Blasts — Last Stand keeps Behemonster alive at 1 HP for one more big hit.',
      ],
      linkedAchievementIds: ['ach-56'],
      tags: ['maxima', 'postgame'],
    },
    {
      id: 'vol5-08',
      volume: 5,
      chapterLabel: '100% Platinum / 1,000G',
      title: 'Coliseum Roster, All Time Attacks, Mirage Manual 100% & True Grymoirian',
      region: 'Coliseum',
      kind: 'maxima',
      details:
        'Finish the remaining normal Coliseum bouts for “Reigning Champ.” In Maxima, beat the target time for the first Time Attack to earn “Speed Test,” then all 109 for “Speedster” (30G on Xbox). Bout #41, “The Nebula Nitwits,” has no Time Attack. Check the Mirage Manual in the Twins’ Room: catch or change into each required form to highlight its entry. You need 210 Base entries on PS4, Vita, or Steam, or 247 on the Xbox and Switch checklists for “Mirage Master.” Finish the rest of your platform’s checklist for “True Grymoirian.”',
      tactics: [
        'Time Attack Dream Setup: Lv. 99 mastered Ponini/Reynn/Holy Dragon + Zapt/Lann/Ramuh★ with Death, Banishra, Flare, Haste, Ultima Seeds, Star Curtains (for permanent-Reflect Carbuncles), elemental Spellstones, and Behemonster.',
        'Remember: Time Attack scales your level down to the cap while keeping ALL mastered abilities and Seeds intact — fast-animation weakness hits and Death sweeps save critical minutes.',
        'If “Mirage Master” has not popped at 247/247 seen, actively transfigure into any newly unlocked Memento form at a Prism Case or with a Transfig Fruit.',
      ],
      linkedColiseumIds: ['col-106', 'col-107', 'col-108', 'col-109', 'col-110'],
      linkedAchievementIds: ['ach-13', 'ach-43', 'ach-57', 'ach-58', 'ach-01'],
      tags: ['base', 'maxima', 'postgame', 'platform-specific'],
    },
  ],
];

export const STORY_WALKTHROUGH: WalkthroughVolume[] = WALKTHROUGH_VOLUME_META.map((meta, idx) => ({
  volume: meta.volume,
  volumeCode: meta.volumeCode,
  shortLabel: meta.shortLabel,
  safeTitle: meta.safeTitle,
  realTitle: meta.realTitle,
  chapterSpan: meta.chapterSpan,
  regions: meta.regions,
  summary: meta.summary,
  ...(meta.watchpointBanner ? { watchpointBanner: meta.watchpointBanner } : {}),
  noteKey: meta.noteKey,
  steps: VOLUME_STEPS[idx] ?? [],
}));
