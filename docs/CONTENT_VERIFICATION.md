# World of Final Fantasy: Maxima — Multi-Source Content Verification Log

Every trophy count, treasure chest breakdown, Mirage Manual total, Mirage Board mastery rule, Intervention Quest unlock, Miniventure requirement, Puzzle Switch threshold, Minigame rule, and Base-vs-Maxima patch difference in `WoFF-Guide` was cross-verified across at least two independent authoritative sources.

---

## Primary Authoritative Sources
1. **PSNProfiles Trophy Guide & Trophy List (PS4 / PS Vita — 49 Trophies):** `https://psnprofiles.com/guide/5986-world-of-final-fantasy-trophy-guide`, `https://psnprofiles.com/trophies/5451-world-of-final-fantasy`
2. **TrueAchievements *World of Final Fantasy Maxima* Complete Walkthrough (Parts 1–14) & 58-Achievement List:** `https://www.trueachievements.com/game/World-of-Final-Fantasy-Maxima/walkthrough`, `https://www.trueachievements.com/game/World-of-Final-Fantasy-Maxima/achievements`
3. **TrueSteamAchievements (Steam AppID `552700` — 49 Achievements) & Game Rover (Live Xbox Gamerscore Metadata):** `https://truesteamachievements.com/game/WORLD-OF-FINAL-FANTASY/achievements`, `https://gamerover.io/games/world-of-final-fantasy-maxima`
4. **GameFAQs Complete Walkthrough (`chris-williams`) & *Legendary Caretaker* Mastery Guide (`LysanderxX`):** `https://gamefaqs.gamespot.com/pc/248174-world-of-final-fantasy-maxima/faqs/74241`, `https://gamefaqs.gamespot.com/ps4/248172-world-of-final-fantasy-maxima/faqs/75694`
5. **Final Fantasy Wiki (Mirage Manual, Achievements & Trophies, Intervention Quests, Puzzle Switches, Saronia Docks, EX Dungeons, Noctis, Items/Shops):** `https://finalfantasy.fandom.com/wiki/Mirage_Manual`, `https://finalfantasy.fandom.com/wiki/World_of_Final_Fantasy_achievements_and_trophies`, `https://finalfantasy.fandom.com/wiki/Puzzle_Switch`
6. **Gematsu Official Square Enix *Maxima* Pre-Launch Live Stream & Mirage Reveal Summaries:** `https://www.gematsu.com/2018/11/world-of-final-fantasy-maxima-pre-launch-special-live-stream-summarizes-new-features`, `https://www.gematsu.com/2018/10/world-of-final-fantasy-maxima-details-meli-melo-and-summon-based-mirages-special-boss-battle`
7. **RPG Site (True Ending Postscript Guide & Mirage Guides), Prima Games Official eGuide, PlayStationTrophies, and Steam 100% Guides:** `https://www.rpgsite.net/feature/5049-world-of-final-fantasy-guide-how-to-get-the-true-ending-by-completing-the-postscript`, `https://primagames.com/eguides/world-of-final-fantasy-eguide/the-mechanics-of-grymoire/adventure-mechanics`

---

## Verified Counts & Discrepancy Resolutions

### 1. Platform Trophies / Achievements (`49` PS4/Vita/Steam vs. `58 / 1,000G` Xbox One vs. Switch Checklist)
- **PS4 & PS Vita:** **49 trophies** (`1 Platinum, 2 Gold, 12 Silver, 34 Bronze` = 1,350 PSN pts). PS Vita never received *Maxima*. The PS4 *Maxima* Upgrade DLC adds **0 new trophies** because PS4 and PS Vita share a single trophy list.
- **Steam (PC, AppID `552700`):** **49 achievements** (1:1 identical to PS4/Vita, including `True Grymoirian`). The Steam *Maxima* Upgrade DLC adds **0 new achievements**.
- **Xbox One / Series X|S (*Maxima* built-in):** **58 achievements / 1,000G** — all 49 base achievements (`True Grymoirian` = 10G) **plus 9 Maxima-exclusive achievements**: `Fishing Up a Dream` (10G), `Cycle of Battle` (30G), `Nicely Done` (30G), `Avatar Change` (10G), `Save the World` (30G), `Dark Dragon` (30G), `Bahamutian Redux` (30G), `Speed Test` (10G), and `Speedster` (**30G**).
  - *Conflict Resolved:* Final Fantasy Wiki erroneously lists `Speedster` as `10G` (making the 58 achievements sum to 980G). Live Xbox metadata on Game Rover confirms `Speedster` is **30G**, bringing the total to exactly **1,000G** (`2×40G + 18×30G + 38×10G = 1,000G`).
- **Nintendo Switch (*Maxima* built-in):** 0 platform/in-game trophies; the guide tracks all **58** milestones as a full 100% completion checklist.
- **Progress Denominators (`src/data/progressIds.ts`):** `ps4` / `steam` = `48` core (49 total excluding Platinum `ach-01`); `xbox` = `57` core (58 total excluding `ach-01`); `switch` = `58` checklist items.

### 2. Exact Treasure Chests (`253` Exact Across `38` Areas — Saronia Docks = `20`)
- **Total:** **253 treasure chests** for `Treasure Liberator` in both **Base** and **Maxima** (100 for `Treasure Hunter`).
- **Mimics & EX Dungeons Count:** All Mimic monster-in-a-box chests count, and all **36** chests across **EX Dungeons A (10), B (11), C (14), and Z (1)** count.
- **Saronia Docks `19` vs. `20` Conflict Resolved:** Early community lists (e.g., TrueTrophies comment) listed 19 chests by miscounting the Ghost Ship or omitting one of the 3 Mimics. Cross-verification across Final Fantasy Wiki (17 item chests + 3 Mimics) and TrueAchievements Ch. 8 Walkthrough confirms **20 chests exact** (`Station 1: 2 [1 Mimic]`, `Station 2: 4`, `Ghost Ship: 11 [1 Mimic]`, `Station 3: 3 [1 Mimic]`).
- **Base vs. Maxima Chests:** *Maxima* added **0** trophy-counting treasure chests; instead it added **38 overworld sparkle pickups** (e.g., *WOFF Apocrypha*, *Old Journalist Notes*, *Old Personal Postings*, new Mirajewels) and the post-True-Ending reusable **`Treasure Tracker`** item (emits No Signal / Faint Sound / Loud Sound for unopened chests).
- **Unrevisitable Story Segments Have 0 Trophy Chests:** Faris's Pirate Ship Deck (Ch. 8) and the Besaid swim (Ch. 18) hold zero trophy chests (Besaid swim gems are sparkle pickups).
- **Jiant Form Required for Elevated Town Chests:** Cornelia, Sherlotta's Solace Inn, Saronia Harbor (×2), Agarthir, Nibelheim, Tometown Library, Port Besaid Lab roof, and Airship Interior.

### 3. Mirage Manual Totals (`210` Base → `229` Pre-Maxima DLC → `247` Maxima)
- **Base Core Game:** **210** Mirage Manual entries (includes unimprismable boss/story entries that auto-highlight on encounter). Only non-DLC base Mirages are required for `Mirage Master` on PS4/Vita/Steam (every entry must be highlighted via imprism or transfiguration, not merely seen).
- **Pre-Maxima DLC (+19 → `229` entries):** White Chocobo, Glow Moogle, Red Bonnetberry, Cactuar Johnny, Crimson Armor, Magitek Armor P, Sky Dragon, Kaguya Flan, Nidhogg, 2P Serafie, Iris, Dark Behemoth, Astraea, Kobold Mimic, Topaz Carbuncle, 2P Tama, Boko, Mo, and Omega God.
  - *Conflict Resolved:* FF Wiki prose says "230", whereas the numbered index ends at `#229 Federation Guard`.
  - *Platform Bundle Difference:* Switch & Xbox One *Maxima* bundle all 19 pre-Maxima DLC Mirages. Steam Base bundled 14 of them. On PS4 & Steam, buying the *Maxima* Upgrade DLC does **not** retroactively bundle missing PS4 pre-order/Creature Pack Mirages.
- **Maxima Additions (+18 → `247` entries, `#230–#247`):** Mecha Choco, Ponini, Dramut, Sylphine, Devil Wolf, Lesser Coeurl, Moomba, Coeurl, Daigoro, Gamit, Yojimbo, Marilith, Lich, Largebuncle, **Syldra★**, Shiva-Ixion, Garland, and Mel.
  - *Conflict Resolved:* FF Wiki intro text states "17 new Mirages" because base unimprismable `#221 Syldra` already existed, overlooking that imprismable **`Syldra★`** occupies its own distinct Maxima entry, making **18** new entries (`#230–#247`).

### 4. *Legendary Caretaker* (`100` Mastered Mirage Boards — Exact `142` Disjoint Silver Star Boards)
- **Exact Partition (`142` Disjoint Boards = `109` Base + `19` Pre-Maxima DLC + `14` Maxima):** Cross-verified 1:1 across **GameFAQs #75694** (`LysanderxX`, `levels-to-mastery` & `what-does-it-mean-to-master-a-mirage-board`: `https://gamefaqs.gamespot.com/ps4/168651-world-of-final-fantasy/faqs/75694/levels-to-mastery`) and **Final Fantasy Wiki** (`https://finalfantasy.fandom.com/wiki/Mirage_Board`, `https://finalfantasy.fandom.com/wiki/Sylphine`). Every single one of the **236** playable Mirages belongs to **exactly 1** immediate Mirage Board (`∑ memberIds.length === 236`, zero overlaps); the 11 unimprismable boss/story entries have no Mirage Board (`boardId === undefined`).
  - *Conflict Resolved:* GameFAQs #75694 lists `108` Base families in its summary table because it omits Base `#215 Miney` (standalone, `69 SP` / `Lv. 52`); including `Miney` matches Final Fantasy Wiki's exact **109 Base + 19 Pre-Maxima DLC + 14 Maxima = 142** boards.
  - *Exact Grouping Rules Verified:* Starter 4-form families (`Fritt/Affrite/Ifrit/Ifreeta` `129 SP / Lv. 91`, `Bablizz/Mishiva/Shiva/Shivalry` `131 SP / Lv. 93`, `Zapt/Zaphr/Ramuh/Ramewl` `133 SP / Lv. 95`) and `Mindflayer/Kraken/Ultros` (`97 SP / Lv. 71`) are **1** immediate board each; `Mini Golem / Water Golem / Golem Head`, `Mordskull / Metalliskull`, `Right Claw / Left Claw`, `Sand Worm / Sea Worm`, and `Magna Roader (Purple / Yellow / Red)` are distinct standalone 1-box boards; and cross-family 1-box boards (`Kupicaroon`, `Quachacho`, `Flammantoise`, `Wind Toad`, `Death Searcher`, `Garchimacera`, `Nightmare`, `Iron Muscles`, `Elite Entom`, and Maxima `Sylphine`) have strict 1-member ownership.
- **Silver Stars COUNT (`Lv. 24–95`, `82` boards at `Lv. ≤ 60`):** Unlocking every SP node across every immediately connected transfiguration box in a single family line earns a **Silver Star**, which counts as **+1 mastered board** toward the 100 required for *Legendary Caretaker*. **Gold Stars** (100% full genus sync) are optional. DLC & Maxima Mirages count (`Topaz Carbuncle` Lv. 24, `Omega God` Lv. 35–45 / `46 SP`, `★` Sui Generis lines Lv. 50–60).
- **Fastest Grind:** EX Dungeon Z Area 6 (Wellspring Woods save-crystal room) with `EXP Boost` Mirajewel (EX Dungeon A Chest #1) + `Bahamut★` (`Megaflare`) or auto-battle fast-forward.

### 5. Sandstalker & Maduin Memento — Base vs. Maxima Patch
- **Source:** Intervention Quest **`The Five Cogna Lords: Figaro`** (Ch. 21, repeatable for free in Girl's Tearoom). Note: the Twins' Room console unlocks the `Magitek Knight` trophy (10 wins), whereas **Maduin Memento** is awarded from the Figaro Intervention Quest victory.
- **Base Game Rule:** Win in **fewer than 20 total turns** (`10` player turns + `10` enemy turns) with **0 player unit deaths**.
- **Maxima Patch Rule:** Verified via Gematsu's Square Enix live stream summary, Steam guides, and PlayStationTrophies — *Maxima* explicitly patched Sandstalker so **enemy turns no longer count toward the turn limit**, effectively doubling player allowance to **<20 player turns** with **0 unit deaths**.

### 6. Noctis Fishing (`10,000` vs. `20,000` Points Reconciliation — Maxima Only)
- **Conflict Resolved:** TrueAchievements Walkthrough (p. 10/11) and FF Wiki state **20,000 points** for Noctis's Champion Jewel, while TrueAchievements solution comments, Reddit, and RPG Soluce state **10,000 points** to hook Leviathan and unlock the Jewel.
- **Actual Mechanic:** Reaching **10,000+ points** during the Besaid Shore fishing run triggers the **`!` Leviathan** bite (`Fishing Up a Dream` achievement — mash all 4 face buttons with **no wrong-button penalty** during Leviathan). Successfully reeling in Leviathan grants the catch bonus that pushes the final score past **20,000 points**, awarding **Noctis's Champion Jewel** directly in the same run (ensure Mirajewel inventory is `< 99`!).

### 7. Champion Medals (`14` Base + `3` DLC) vs. Maxima Champion Jewels (`20`)
- **Base Champion Medals:** **14 non-DLC Medals** required for `Canon Fodder` at `2` Arma Gems each = **28 Arma Gems** (resolving PSNProfiles' "24" arithmetic typo). 3 DLC Medals (Sephiroth, Balthier, and the permanently delisted 2017 PS4/Vita Sora promo) are never required.
- **Maxima Champion Jewels (Avatar Change):** **20 total Jewels** (`14` Base + `6` Maxima-exclusive: **Cecil**, **Zack**, **Serah** via post-True-Ending Interventions; **Noctis** via Besaid fishing; **Firion** via 5 *Old Journalist Notes*; **Y'shtola** via 5 *Old Personal Postings* from white cats). Gender-locked per twin (male → Lann, female → Reynn), 1 equipped per twin, permanent Lilikin transformation + BGM swap with zero gauge cost.

### 8. Intervention Quests (`45`), Miniventures (`35`), Murkrifts (`19`), Secret Areas (`17`), Puzzle Switches (`20`)
- **45 Intervention Quests:** `41` Base (`82` Arma Gems, required for `Transcender of Time`) + `1` Free DLC (*A Bridge's Woes* for Omega God) + `3` Maxima (*Bloom in the Moonlight*, *SOLDIER Honor*, *Angel in the Flower Field*).
- **Pre-True-Boss EX Dungeon Gate:** Clear all **41 Base Interventions** *before* telling Serafie "Yes" for Operation Salvation so **EX Dungeons A, B, and C** unlock immediately upon True Ending without re-fighting the final boss.
- **Xbox `Transcender of Time` Bug Workaround:** Documented on TrueAchievements — if the achievement does not pop after the 41st base quest, replay 1–2 early Intervention Quests.
- **Other Verified Totals:** **35** Townspeople Miniventures (`People Pleaser`), **19** Base Murkrifts (`13` dungeon/town + `6` Lv. 60 Airship World Map for `All in a Day's Murk`), **17** Dungeon Secret Areas (`Thirst for the Undiscovered`), and **20** Puzzle Switches (`14` Base + `6` Maxima Airship Elemental Seals for the Immortal Dark Dragon).

### 9. Zero Permanent Missables & High-Value Watchpoints
Confirmed across PSNProfiles, TrueAchievements, Steam 100% guides, and GameFAQs: **0 permanently missable trophies, achievements, Mirages, treasure chests, Intervention Quests, Miniventures, or Who's Who entries**. Key watchpoints tracked in `VALID_WATCHPOINT_IDS`:
1. ***The Sunken Temple's Secret* (`int-27`):** **Not repeatable** after completion; opens `Quacheon 7` (Secret Area with **3 treasure chests** required for `Treasure Liberator`) and features a one-time optional Shantotto victory dialogue (360k HP, non-trophy quirk). Open all 3 chests on your clear!
2. **99-Mirajewel Inventory Cap:** Hard inventory limit of **99 Mirajewels**. Discard duplicates (`Square` / `X`) before finishing Mirage Boards or claiming Noctis's Champion Jewel.
3. **Temporary Ch. 20–Postscript Cogna Lockout:** Towns like Agarthir, Saronia Harbor, and Castle Exnine lock temporarily during the late-game crisis; every area reopens permanently after clearing the True Ending.
4. **Spellstones Debunked:** Fire and Wind Spellstones are **farmable** (Buer/Nightmare Bombs/Ifreeta for Fire; Tiamat/Coliseum Time Attacks/Hidden Dungeon for Wind) — *Taking Care of Bizzy-izzyness V* and *The Spellstone Scholar* are not missable. Note that *Her Jiggly Highness* in Caravan requires a **Flan** in your active party to appear.
5. **Unstacked Lann Finishing Blow (`Accursed Man-thing!`):** Lann must be **unstacked** when landing the killing blow on Quacho Queen (refightable anytime in Sunken Temple throne room by speaking to her as Reynn).
6. **Who's Who 100% (Non-Trophy):** Always completable postgame — remember to manually open & read all 15 Girl's Diaries, 2 Herald Reports, and 4 Occult Fans in Key Items, read all Tometown Library & Agarthir books, and exhaust town Champion & Cid/Celes dialogue loops.

### 10. Encyclopedia Catalogs (`src/data/itemsAndShops.ts` & `src/data/arenaAndAchievements.ts`)
- **Items (`67`) & Bidirectional Drop Cross-Links:** `26` Recovery + `19` Attack + `5` Status & Support + `8` Elemental + `4` Field/Utility + `4` Special + `1` Maxima Misc (`Transfig Fruit`), with in-game tooltip descriptions merged into their parent entries, uncapped clickable `"Dropped By"` Mirage jump chips (`mirageBoardLookup.ts`), and **142** Mirages populated with verified reverse `drops` lists displayed inline in both `MirageManualView` and `StoryWalkthroughView`.
- **Exact Individual Chest Contents (`253` across `38` Areas):** Every `ChestAreaEntry` carries a verified `chestItems` array matching `area.chestCount` 1:1 (including Saronia Docks = 20, Nether Nebula #4 = Potion, Sunken Temple Secret Quacheon 7 = Curaga Mirajewel / Water Resistance++ Seed / Resist Blindness Seed, EX Dungeon B = Megalixir / Arise Mirajewel), rendered inline in both `StoryWalkthroughView` and `ChestsAndPuzzlesView`.
- **Mirajewels (`125`):** `105` standard Mirajewels (`48` Active, `19` Stat Boost, `38` Passive — preserving Mirage Board sources) + `20` Maxima Champion Jewels (`14` Base Champions + `6` Maxima-exclusive Champions).
- **Ability Seeds (`94`):** Complete deduplicated catalog of Magic, Physical, Support, Resistance, and Stat Seeds.
- **Shops (`8` Sections / `300` Stock Rows):** Chocolatte Mart (4 unlock tiers), Girl's Tearoom (Champion Medals/Jewels, Post-Intervention Ability Seeds, Arma Gem Gil Exchange), and Underground Prison Shop.
- **Coliseum (`110` Bouts):** `74` Base + `19` Pre-Maxima DLC Coliseum Ticket bouts + `17` Maxima bouts (`109` with Time Attack level caps & goal times; `#41 The Nebula Nitwits` has no Time Attack).
