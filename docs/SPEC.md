# World of Final Fantasy: Maxima — Production Specification

**Repository:** `WoFF-Guide` (`VITE_GUIDE_SLUG=woff`, base `/WoFF-Guide/`)  
**Target Scope:** Base Game + Pre-Maxima DLC + *World of Final Fantasy: Maxima* across **PS4 / PS Vita** (`49` trophies), **Steam / PC** (`49` achievements), **Xbox One / Series X|S** (`58` achievements / `1,000G`), and **Nintendo Switch** (`58`-item in-guide completion checklist).

---

## 1. Bespoke Visual Identity — Grymoire Storybook Codex

Distinct in structure, mood, and lighting from every prior Final Fantasy guide in the series:

- **Default Light Sunlit Storybook Theme (with Dark Twilight Toggle):**
  - **Sunlit Storybook Parchment (Light — Default):** Warm cream vellum ground (`#faf4e6`), crisp storybook page surface (`#fffdf8`), gilded parchment elevated (`#f2e7cf`), Grymoire sapphire prism accent (`#1d4ed8` CTA / `#1e3a8a` strong text), burnished storybook gold (`#9a6700` / `#d97706` ornament), rose-coral watchpoint badge (`#be123c`), emerald field-ability accent (`#047857`), and warm espresso ink (`#1f1914`).
  - **Starlit Grymoire Twilight (Dark — Toggleable):** Deep Nine Wood Hills twilight navy (`#0f1420`), bound folio slate (`#171e2e`), prism glass elevated (`#212b40`), radiant azure prism (`#60a5fa`), warm candlelight gold (`#f5c451`), blossom coral (`#fb7185`), and soft cream ink (`#f7f1e3`).
  - Both themes enforce **WCAG 2.1 AA** contrast (`>= 4.5:1` body/label text and `>= 3.0:1` interactive control boundaries), zero `backdrop-filter`, and clean print/play-along readability.
- **Self-Hosted Typography (zero external font requests, strict CSP `font-src 'self'`):**
  - **`@fontsource/fraunces`:** Expressive soft-serif storybook headings, volume numerals, chapter folios, and Mirage family banners.
  - **`@fontsource/plus-jakarta-sans`:** Crisp geometric-humanist prose, Prismtunity instructions, chest breakdowns, and stat tables.
- **Shell Architecture — "The Illuminated Storybook of Grymoire":**
  - **Sticky Top Storybook Ribbon (`60px`):** Custom `GrymoirePrismCrest` inline SVG + single semantic `<h1>` (`WORLD OF FINAL FANTASY: MAXIMA · Storybook Codex`), `xl+` **5-Volume Storybook Ribbon** (`Vol. I`, `Vol. II`, `Vol. III`, `Vol. IV`, `Postgame & Maxima`), `Search (Ctrl+K)`, `Save & Sync`, and `<lg` `Volumes` slide-over drawer.
  - **Bookmark-Tab Navigation (`lg+`)** styled as woven cloth book-ribbons with gilded rules + **Completion Ledger Strip** displaying Overall %, Chests `X/253`, Interventions `X/45`, Champions `X/20`, Trophies (`X/48` on PS4/Steam, `X/57` on Xbox, `X/58` on Switch), Spoiler-Safe toggle (**ON by default**), Sunlit/Twilight theme switch, and Backup controls.

---

## 2. Custom Hand-Crafted Inline SVGs (Theme-Adaptive Light & Dark)

1. **`GrymoirePrismCrest.tsx`** — Faceted sapphire Prismarium crystal framed in a storybook gold diamond (`aria-hidden="true"`).
2. **`StorybookVolumeBanner.tsx`** — Illustrated region silhouettes adapting per active Volume (Nine Wood Hills & Cornelia Castle, Babil & Figaro Sandship, Big Bridge & Crystal Tower, Castle Exnine & Postscript, EX Dungeons & Maxima Hidden Dungeon).
3. **`PrismariumLineageSvg.tsx`** — Verified `role="img"` schematic illustrating **Starter Trio Parallel Transfiguration Trees** (`Fritt/Affrite/Ifrit` + `Weeglee/Gleed/Gleefrit`, `Bablizz/Mishiva/Shiva` + `Brrblizz/Shivverina/Shivver`, `Zapt/Zaphr/Ramuh` + `Joult/Voultr/Rairamuh`), Silver Star vs. Gold Star Sync mastery rules, and standalone `★` Sui Generis boards.
4. **`PuzzleSwitchMatrixSvg.tsx`** — Verified `role="img"` visual cheat sheet covering all **7 Field Support Abilities** (`Chill`, `Flutter`, `Sizzle`, `Smash`, `Zap`, `Joyride`, `Stroll`) and the **20 Weight & Elemental Resistance Puzzle Switches** (14 Base + 6 Maxima Airship Seals).
5. **`TrueEndingPostgameFlowSvg.tsx`** — Verified `role="img"` flowchart mapping **Ch. 21 Five Cogna Lords → Castle Exnine Normal Ending → Reload & Choose "No!" → Postscript (7 Pleiades + *Vestiges of Life* + 41 Base Interventions Gate) → Operation Salvation True Ending → EX Dungeons A/B/C/Z (XG) → Maxima Postgame (Hidden Dungeon / Garland, 6 Seals / Immortal Dark Dragon, Enna Kros, Enhanced Brandelis Secret Ending)**.

---

## 3. Zero-Redirect Play-Along Walkthrough & 8 Views

1. **`CodexHubView` (`hub`)** — Active Storybook Volume hero, Platform selector (`PS4 / Vita`, `Steam`, `Xbox One`, `Nintendo Switch`), 8-cell Completion Ledger (`268` max trackables, `253` exact chest counter), 5-Volume Progression Matrix, **8 Critical Completion Watchpoints** (`reviewedWatchpoints`: Sunken Temple's 3 one-time Intervention chests, 41-Intervention pre-True-Boss gate, 99-Mirajewel cap, Sandstalker turn rules, unstacked Lann Quacho Queen blow, Jiant-form town chests, temporary Cogna lockout, Silver Star 100-board rules), and WAI-ARIA tabbed Grymoire Mechanics Primer.
2. **`WalkthroughView` (`walkthrough`)** — Chronological **5-Volume (`36`-step)** play-along walkthrough with **ZERO page redirects**: every Mirage Prismtunity, Intervention Quest, Miniventure, Treasure Chest breakdown, Murkrift, Secret Area, Puzzle Switch, Champion unlock, and Trophy referenced in a step expands **inline in place**.
   - **Vol. I (`vol1-01..07`):** Prologue – Ch. 9 (*Nine Wood Hills → Wellspring Woods → Cornelia → Nether Nebula → Watchplains → Pyreglow Forest → Icicle Ridge → Saronia Harbor & Docks → Rainbow Shore*).
   - **Vol. II (`vol2-01..07`):** Ch. 10 – Ch. 15 (*Dragon Scars → Valley Seven → Windswept Mire → Phantom Sands → Figaro Castle → Underground Prison → Mako Reactor 0*).
   - **Vol. III (`vol3-01..06`):** Ch. 16 – Ch. 20 (*Big Bridge → Tometown & Train Graveyard → Port Besaid & Sunken Temple → Crystal Tower → Ultima Gate & Balamb Garden*).
   - **Vol. IV (`vol4-01..08`):** Ch. 21 & Postscript (*Five Cogna Lords → Chainroad & Castle Exnine Normal Ending → 7 Pleiades → Vestiges of Life → 41-Intervention EX Gate → Operation Salvation True Ending*).
   - **Vol. V (`vol5-01..08`):** Postgame & Maxima (*EX Dungeons A, B, C, Z + XG → 100-Board Caretaker Farm → Maxima Avatar Change & Noctis Fishing → Maxima Hidden Dungeon & Garland → 6 Seals & Immortal Dark Dragon → Enna Kros → Enhanced Brandelis & Secret Ending*).
3. **`MiragesView` (`mirages`)** — Complete **247-entry Mirage Manual** (`210` Base + `19` Pre-Maxima DLC + `18` Maxima `#230–#247`) searchable by name, size (`S/M/L/XL`), release, family, support ability, and Prismtunity, PLUS the **100-Board *Legendary Caretaker* Planner** (Silver Star vs. Gold Star guide, fastest Lv. 45–60 standalone `★` & DLC lines, EX Dungeon Z save-crystal XP farm).
4. **`QuestsView` (`quests`)** — All **45 Intervention Quests** (`41` Base + `1` Free DLC *A Bridge's Woes* + `3` Maxima) with Arma Gem costs, unlock gates, unique Memento/trophy flags, and the *Sunken Temple's Secret* non-repeatable warning + all **35 Townspeople Miniventures** (`People Pleaser`) with exact NPC locations & Spellstone farm notes.
5. **`ChestsAndMurkriftsView` (`chests`)** — All **38 Treasure Chest Areas (`253` exact chests, Mimics included)** with sub-area splits, Jiant-form callouts, notorious hidden chests, and *Maxima* `Treasure Tracker` tips; all **19 Base Murkrifts** (`13` dungeon + `6` Airship); all **17 Secret Areas**; and all **20 Puzzle Switches** (`14` Base + `6` Maxima Airship Seals).
6. **`ArenaAndMinigamesView` (`arena`)** — All **20 Champions** (`14` Base Medals + Jewels, `6` Maxima-exclusive Champion Jewels including 5 Old Journalist Notes & 5 Old Personal Postings, plus 3 DLC Medals), complete **Coliseum & Time Attack** roster, and all **5 Minigames** (Sandstalker Base vs. Maxima patch rules, Nebula Storm `<1:00`, Whack-a-Cactuar `5,000+`, Einhänder Invasion `3,000+`, Noctis Fishing `10,000+ → Leviathan → 20,000+`).
7. **`ItemsAndShopsView` (`items`)** — Tabbed encyclopedia of **Consumables / Combat / NG+ Items**, **Mirajewels** (highlighting the 99-item inventory cap), **Ability Seeds**, and **Chocolatte Mart / Underground Prison / Girl's Tearoom Shops** with exact Gil and Arma Gem pricing.
8. **`TrophiesView` (`trophies`)** — Platform-aware **49 / 58 Trophies & Achievements** tracker (`PS4/Vita` 49, `Steam` 49, `Xbox One` 58 / 1,000G, `Switch` 58 checklist) with spoiler-safe descriptions, Xbox `Transcender of Time` replay workaround, and one-click links to related guide entries.

---

## 4. Security, Persistence & Sync Architecture

- **Guide Slug & Schema:** `VITE_GUIDE_SLUG=woff`, Firestore path `/users/{userId}/guides/woff`, `schemaVersion: 2`, localStorage key `woffGuide.state.v2`.
- **Strict Production CSP (`vite.config.ts`):** `style-src 'self'` in production (`'unsafe-inline'` allowed ONLY in `mode === 'development'`), strict Firebase auth origin validation via `firebaseAuthOrigin`, zero inline scripts, self-hosted fonts only.
- **Firestore Rules Lockstep (`firestore.rules`):**
  - `validChecked(c)`: `<= 450` keys (`268` currently tracked), regex `^[a-z0-9][a-z0-9_-]{0,31}$`, `values().hasOnly([true])`, prototype key exclusion.
  - `validNotes(n)`: exact **12** allowlisted note keys (`hub-notes`, `walkthrough-notes`, `mirages-notes`, `quests-notes`, `chests-notes`, `arena-notes`, `items-notes`, `vol-1`, `vol-2`, `vol-3`, `vol-4`, `postgame-notes`), `<= 4,000` chars each.
  - `validPreferences(p)`: exact **8** keys (`spoilerSafe`, `theme`, `platform`, `reviewedWatchpoints`, `activeVolume`, `routeBookmark`, `hideCompleted`, `activeScopes`).
- **Conflict-Safe 3-Way Cloud Sync (`GuideSyncEngine`):** Lazy-loaded Firebase Auth + Firestore Lite (`import('../lib/firebase')` only after auth hint or explicit sign-in), conditional CAS transactions, 3-way merge across checked items, notes, watchpoints, platform, and route bookmark, cross-tab `SyncMeta` alignment, and human-readable error messaging free of backend jargon.
