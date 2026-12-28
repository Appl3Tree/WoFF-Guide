# World of Final Fantasy: Maxima — Production Specification

**Repository:** `WoFF-Guide` (`VITE_GUIDE_SLUG=woff`, base `/WoFF-Guide/`)  
**Target Scope:** Base Game + Pre-Maxima DLC + *World of Final Fantasy: Maxima* across **PS4 / PS Vita** (`49` trophies), **Steam / PC** (`49` achievements), **Xbox One / Series X|S** (`58` achievements / `1,000G`), and **Nintendo Switch** (`58`-item in-guide completion checklist).

---

## 1. Bespoke Visual Identity — Grymoire Storybook Codex

Distinct in structure, mood, and lighting from every prior Final Fantasy guide in the series:

- **Default Light Sunlit Storybook Theme (with Dark Twilight Toggle):**
  - **Grymoire Sunlit Storybook (Light — Default):** Warm parchment ground (`#f7f1e3`), crisp storybook folio surface (`#fffdf7`), gilded elevated surface (`#fcf7eb`), inset vellum (`#efe7d3`), royal sapphire prism accent (`#254b9e` CTA / `#1b3a80` strong text), burnished storybook prism gold (`#a66208` / `#854d04` strong text / `#b88a3a` gilt ornament), rose-coral watchpoint accent (`#b22a49` / `#8e1e38`), emerald field-ability accent (`#176e50` / `#10543c`), high-contrast control border (`#86775a`), and deep ink text (`#1a2033` / `#39425a` / `#5a637a`).
  - **Nine Wood Hills Twilight (Dark — Toggleable):** Deep twilight navy ground (`#111524`), bound folio slate (`#181e33`), elevated prism slate (`#1f2742`), deep inset (`#13182a`), radiant azure prism (`#6e9dff` / `#93b7ff`), warm candlelight gold (`#eab349` / `#f4c86c`), blossom coral (`#f06584` / `#f68ba3`), emerald glow (`#44c496` / `#6fd8b2`), high-contrast control border (`#6d7ba3`), and soft cream ink (`#f5efe2` / `#d5dceb` / `#a6b1ca`).
  - Both themes enforce **WCAG 2.1 AA** contrast (`>= 4.5:1` body/label text and `>= 3.0:1` interactive control boundaries), zero `backdrop-filter`, zero live inline `style` attributes, and clean print/play-along readability.
- **Self-Hosted Typography (zero external font requests, strict CSP `font-src 'self'`):**
  - **`@fontsource/fraunces`:** Expressive soft-serif storybook headings, volume numerals, chapter folios, and Mirage family banners.
  - **`@fontsource/plus-jakarta-sans`:** Crisp geometric-humanist prose, Prismtunity instructions, chest breakdowns, and stat tables.
- **Shell Architecture — "The Illuminated Storybook of Grymoire":**
  - **Sticky Top Storybook Masthead (`60px`):** Custom `PrismStackCrest` inline SVG + single semantic `<h1>` (`World of Final Fantasy · Storybook Codex`), overall `% Complete` badge, `Search (Ctrl+K)`, `Save & Sync` (accessible `aria-label` across all viewports), Sunlit/Twilight theme toggle, and `<lg` `Chapters` focus-trapped slide-over drawer.
  - **Ruled Bookmark-Ribbon Navigation (`lg+`):** Single horizontal 8-tab rail (`Hub`, `Walkthrough`, `Mirages`, `Quests & Rifts`, `Chests & Seals`, `Arena`, `Items & Shops`, `Trophies`) with readable labels from `1024px–1440px+`, paired with Spoiler-Safe toggle (**ON by default**) and Backup controls; compact `<lg` utility strip displays Spoiler-Safe, Backup, and live Chests/Overall progress.

---

## 2. Custom Hand-Crafted Inline SVGs (Theme-Adaptive Light & Dark)

1. **`PrismStackCrest.tsx`** — Faceted sapphire Prismarium crystal framed in a storybook gold crest (`aria-hidden="true"`).
2. **`PrismariumLineageSvg.tsx`** — Verified `role="img"` schematic illustrating **Starter Trio Parallel Transfiguration Trees** (`Fritt/Affrite/Ifrit` + `Weeglee/Gleed/Gleefrit`, `Bablizz/Mishiva/Shiva` + `Brrblizz/Shivverina/Shivver`, `Zapt/Zaphr/Ramuh` + `Joult/Voultr/Rairamuh`), Silver Star vs. Gold Star Sync mastery rules, and standalone `★` Sui Generis boards (hosted in `MirageManualView`).
3. **`FieldActionsAndSwitchesSvg.tsx`** — Verified `role="img"` visual cheat sheet covering all **7 Field Support Abilities** (`Chill`, `Flutter`, `Sizzle`, `Smash`, `Zap`, `Joyride`, `Stroll`) and all **6 Maxima Airship Elemental Seals** / **20 Weight & Elemental Resistance Puzzle Switches** (hosted in `ChestsAndPuzzlesView`).
4. **`TrueEndingAndExFlowSvg.tsx`** — Verified `role="img"` full-width flowchart mapping **Ch. 21 Castle Exnine Normal Ending → Reload & Choose "No!" → Postscript (7 Pleiades + *Vestiges of Life* + 41 Base Interventions Gate) → Operation Salvation True Ending → EX Dungeons A/B/C/Z (XG) → Maxima Postgame (Hidden Dungeon / Garland, 6 Seals / Immortal Dark Dragon, Enna Kros, Enhanced Brandelis Secret Ending)** (hosted in a full-width band in `StorybookHubView`).

---

## 3. Zero-Redirect Play-Along Walkthrough & 8 Views

1. **`StorybookHubView` (`hub`)** — Eagerly loaded with zero heavy catalog imports. Features the primary Continue/Begin Adventure CTA, 41-Intervention Pre-Boss Gate tracker, 5-Volume Storybook Index, WAI-ARIA tabbed Grymoire Field Primer, 8-row Grymoire Completion Ledger (with tab-deep links into Interventions, Miniventures, Murkrifts, and Secret Areas), Platform Edition selector (`PS4 / Vita`, `Steam`, `Xbox One Maxima`, `Nintendo Switch`), **8 Critical Watchpoints** (`reviewedWatchpoints`), Hub Scratchpad, and a full-width collapsible `TrueEndingAndExFlowSvg` flowchart.
2. **`StoryWalkthroughView` (`walkthrough`)** — Chronological **5-Volume (`36`-step)** play-along walkthrough with **ZERO page redirects**: every Mirage Prismtunity, Intervention Quest, Miniventure, Treasure Chest breakdown, Murkrift, Secret Area, Champion unlock, and platform-filtered Trophy referenced in a step expands **inline in place**, backed by a sticky desktop Volume/Step index with `>= 44px` buttons that reveal hidden or scope-folded steps on jump.
   - **Vol. I (`vol1-01..07`):** Prologue – Ch. 9 (*Nine Wood Hills → Wellspring Woods → Cornelia → Nether Nebula → Watchplains → Pyreglow Forest → Icicle Ridge → Saronia Harbor & Docks → Rainbow Shore*).
   - **Vol. II (`vol2-01..07`):** Ch. 10 – Ch. 15 (*Dragon Scars → Valley Seven → Windswept Mire → Phantom Sands → Figaro Castle → Underground Prison → Mako Reactor 0*).
   - **Vol. III (`vol3-01..06`):** Ch. 16 – Ch. 20 (*Big Bridge → Tometown & Train Graveyard → Port Besaid & Sunken Temple → Crystal Tower → Ultima Gate & Balamb Garden*).
   - **Vol. IV (`vol4-01..08`):** Ch. 21 & Postscript (*Five Cogna Lords → Chainroad & Castle Exnine Normal Ending → 7 Pleiades → Vestiges of Life → 41-Intervention EX Gate → Operation Salvation True Ending*).
   - **Vol. V (`vol5-01..08`):** Postgame & Maxima (*EX Dungeons A, B, C, Z + XG → 100-Board Caretaker Farm → Maxima Avatar Change & Noctis Fishing → Maxima Hidden Dungeon & Garland → 6 Seals & Immortal Dark Dragon → Enna Kros → Enhanced Brandelis & Secret Ending*).
3. **`MirageManualView` (`mirages`)** — Complete **247-entry Mirage Manual** (`210` Base + `19` Pre-Maxima DLC + `18` Maxima `#230–#247`) searchable by name, size (`S/M/L/XL`), release, family, support ability, and Prismtunity, PLUS the **100-Board *Legendary Caretaker* Planner** (Silver Star vs. Gold Star guide, fastest Lv. 45–60 standalone `★` & DLC lines, EX Dungeon Z save-crystal XP farm).
4. **`QuestsAndExplorationView` (`quests`)** — Four WAI-ARIA tabs covering all **45 Intervention Quests** (`41` Base + `1` Free DLC *A Bridge's Woes* + `3` Maxima) with Arma Gem costs, unlock gates, unique Memento/trophy flags, and the *Sunken Temple's Secret* non-repeatable warning; all **35 Townspeople Miniventures** (`People Pleaser`) with exact NPC locations & Spellstone farm notes; all **19 Base Murkrifts** (`13` dungeon + `6` Airship); and all **17 Secret Areas** (`Thirst for the Undiscovered`).
5. **`ChestsAndPuzzlesView` (`chests`)** — All **38 Treasure Chest Areas (`253` exact chests, Mimics included; Saronia Docks = `20`)** with sub-area splits, Jiant-form callouts, notorious hidden chests, and *Maxima* `Treasure Tracker` tips; plus all **20 Puzzle Switches** (`14` Base + `6` Maxima Airship Seals) filterable by scope, element, and minimum weight.
6. **`ArenaAndMinigamesView` (`arena`)** — All **20 Champions** (`14` Base Medals + Jewels, `6` Maxima-exclusive Champion Jewels including 5 Old Journalist Notes & 5 Old Personal Postings, plus 3 DLC Medal notes), complete **110-bout Coliseum & Time Attack** roster, and all **5 Minigames** (Sandstalker Base vs. Maxima patch rules, Nebula Storm `<1:00`, Whack-a-Cactuar `5,000+`, Einhänder Invasion `3,000+`, Noctis Fishing `10,000+ → Leviathan → 20,000+`).
7. **`ItemsAndShopsView` (`items`)** — Tabbed encyclopedia of **67 Items**, **125 Mirajewels** (highlighting the 99-item inventory cap and lazily linking Mirage Boards via dedicated `mirageBoardLookup.ts`), **94 Ability Seeds**, and **8 Shop Catalogs (300 stock rows)** across Chocolatte Mart, Underground Prison Shop, and Girl's Tearoom with exact Gil and Arma Gem pricing.
8. **`TrophiesView` (`trophies`)** — Platform-aware **49 / 58 Trophies & Achievements** tracker (`PS4/Vita` 49, `Steam` 49, `Xbox One` 58 / 1,000G, `Switch` 58 checklist) with local `showAllEditions` search override (never mutating global platform preference), spoiler-safe descriptions, Xbox `Transcender of Time` replay workaround, and one-click links to related guide entries.

---

## 4. Security, Persistence & Sync Architecture

- **Guide Slug & Schema:** `VITE_GUIDE_SLUG=woff`, Firestore path `/users/{userId}/guides/woff`, `schemaVersion: 2`, localStorage key `woffGuide.state.v2`.
- **Strict Production CSP (`vite.config.ts`):** `style-src 'self'` in production (`'unsafe-inline'` allowed ONLY in `mode === 'development'`), strict Firebase auth origin validation via `firebaseAuthOrigin`, zero inline scripts, self-hosted fonts only.
- **Firestore Rules Lockstep (`firestore.rules`):**
  - `validChecked(c)`: `<= 450` keys (`268` currently tracked), regex `^[a-z0-9][a-z0-9_-]{0,31}$`, `values().hasOnly([true])`, prototype key exclusion.
  - `validNotes(n)`: exact **12** allowlisted note keys (`hub-notes`, `walkthrough-notes`, `mirages-notes`, `quests-notes`, `chests-notes`, `arena-notes`, `items-notes`, `vol-1`, `vol-2`, `vol-3`, `vol-4`, `postgame-notes`), `<= 4,000` chars each.
  - `validPreferences(p)`: exact **8** keys (`spoilerSafe`, `theme`, `platform`, `reviewedWatchpoints`, `activeVolume`, `routeBookmark`, `hideCompleted`, `activeScopes`).
- **Conflict-Safe 3-Way Cloud Sync (`GuideSyncEngine`):** Lazy-loaded Firebase Auth + Firestore Lite (`import('../lib/firebase')` only after auth hint or explicit sign-in), conditional CAS transactions, 3-way merge across checked items, notes, watchpoints, platform, and route bookmark, cross-tab `SyncMeta` alignment, and human-readable error messaging free of backend jargon.
