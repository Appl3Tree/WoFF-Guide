# World of Final Fantasy: Maxima — Automated & Browser QA Report

## 1. Automated Verification Results (Post-Final-Edit, Exit Code 0)
- **`npm run typecheck` (`tsc -b`):** Passed — 0 errors.
- **`npm run lint` (`eslint .`):** Passed — 0 errors, 0 warnings.
- **`npm test` (`vitest run` v5.1.2):** Passed — **2 test files, 25/25 tests passed**:
  - `tests/syncEngine.test.ts` — optimistic concurrency sync, 3-way merge, conflict triggers, clean sign-out `SyncMeta` purge, and **offline uncheck + sign-out + remote cloud edit + re-sign-in** (including full-clear reset) proving `lastSyncedBase` retention without resurrecting unchecked items.
  - `tests/storage.test.ts` — backup import/export validation, `ALL_TRACKABLE_IDS` (`787` IDs, `MAX_CHECKED_KEYS = 1000`) allowlist guard + 1:1 `firestore.rules` lockstep (`c.size() <= 1000`, `joined.size() <= 33000`), prototype-pollution guards, byte/size caps, schema v2, platform achievement denominators, and spoiler redaction.
- **`npm run audit:data`:** Passed — `5 volumes, 36 steps, 247 mirages (210 Base / 19 Pre-Maxima DLC / 18 Maxima; 142 with reverse drops), 142 disjoint Mirage Boards (109 Base / 19 Pre-Maxima DLC / 14 Maxima; 236/236 playable Mirages strictly 1:1 disjoint), 45 interventions (41 Base / 1 Free DLC / 3 Maxima), 35 miniventures, 38 chest areas (253 exact chestItems; Saronia Docks = 20 incl. 11 Ghost Ship & 3 Mimics), 19 murkrifts, 17 secret areas, 20 puzzle switches (14 Base / 6 Maxima Airship Seals), 20 champions (14 Base Medals & Jewels / 6 Maxima Jewels), 110 coliseum & Time Attack bouts, 5 minigames, 67 items, 125 mirajewels (105 standard + 20 Champion Jewels), 94 ability seeds, 8 shop sections (300 rows), 58 achievements (49 Base + 9 Xbox Maxima = 1,000G with Speedster = 30G), 787/1000 trackable IDs (100% linked across STORY_WALKTHROUGH)`, zero-import `progressIds.ts`, isolated `ItemsAndShopsView` via `mirageBoardLookup.ts`, and `firestore.rules` lockstep verified.
- **`npm run audit:missables`:** Passed — all 8 critical watchpoints, Sunken Temple 3 non-repeatable chests, 41-Intervention pre-boss gate, 99-Mirajewel cap, Sandstalker Base vs. Maxima patch, unstacked Lann Quacho Queen rule, Silver Star 100-board mastery rules, Noctis 10k/20k fishing reconciliation, Firion 5 Notes / Y'shtola 5 Cats, and farmable Spellstones verified.
- **`npm run audit:search`:** Passed — `1,095` indexed records (`safe=1,095`, 0 spoiler leaks, guarded terms intact; `full=1,095`, all 7 content views & 26 relevance queries verified).
- **`npm audit --omit=dev --audit-level=moderate` & `npm audit --audit-level=high`:** Passed — **0 vulnerabilities** across both production and build dependencies.
- **`npm run build`:** Passed — `dist/404.html` SPA fallback copied, `assetsInlineLimit: 0` keeping every font subset under strict `font-src 'self'`, strict production CSP (`style-src 'self'`, zero `'unsafe-inline'`).

## 2. Production Bundle & Lazy Chunk Isolation
- **`dist/assets/index-Dq9o0k5x.js`:** **127.68 kB** (`35.64 kB` gzip) — zero catalog leakage (well under 150 kB budget).
- **`dist/assets/StoryWalkthroughView-BnxLZiLB.js`:** **29.35 kB** (`6.51 kB` gzip).
- **`dist/assets/ItemsAndShopsView-*.js`:** isolated via `mirageBoardLookup.ts` (imports only `vendor`, `index`, `itemsAndShops` `130.30 kB`, and `mirageManual` `179.05 kB`).
- **`dist/assets/firebase-Bu0EVV8I.js`:** **328.49 kB** (`72.62 kB` gzip) — strictly dynamic-imported only when Firebase Auth/Sync is invoked.

## 3. Real Headless Chromium Browser QA (`vite preview`)
Tested against production build (`http://127.0.0.1:4177/WoFF-Guide/`) across all three target viewports in both **Grymoire Sunlit Storybook (Light Default)** and **Nine Wood Hills Twilight (Dark)** themes:

| Viewport | Width × Height | Overflow-X | Live `[style]` Nodes | Visible `<h1>` | Console / Page / Network Errors |
| --- | --- | --- | --- | --- | --- |
| Desktop (Light & Dark) | `1440 × 900` | `false` (`scrollWidth === 1440`) | `0` | `1` | `0 / 0 / 0` |
| Tablet (Dark) | `768 × 1024` | `false` (`scrollWidth === 768`) | `0` | `1` | `0 / 0 / 0` |
| Mobile (Light & Dark) | `390 × 844` | `false` (`scrollWidth === 390`) | `0` | `1` | `0 / 0 / 0` |

### Verified Interactive Flows & Open-State Visual Inspections
- **All 8 Views & Hub Ledger Deep Links:** Clicked through all 8 views with zero console/page/network errors; verified clicking `Miniventures (0/35)` in Hub Completion Ledger lands directly on the `Miniventures` tab inside `Quests & Rifts`.
- **Zero-Redirect Story Walkthrough & Reload Persistence:** Expanded inline `<details>` dossiers inside Volume I Step 1, checked Step 1, reloaded page, and confirmed `localStorage` persistence.
- **Bidirectional Item ↔ Mirage Drop Links:** Expanded `+18 more` → `Show fewer` on `Items & Shops`, clicked `Ahriman` drop chip on `#item-001` (`Potion`), and verified jump directly to focused `#mir-041` (`Ahriman`) displaying its checkbox and reverse `Item Drops` list.
- **All 4 New Checklist Families & Reload Persistence:** Toggled `#mir-041` (Mirage Manual), `#board-001` (142-Board Mastery Planner, `1 / 100` goal counter, `Base (109)`), `#sw-01` (20 Puzzle Switches & 6 Seals), and `#col-001` (110 Coliseum Bouts); reloaded the page and confirmed all checked states persisted across Hub Completion Ledger and directory views.
- **Backup & Restore Round-Trip (`BackupModal`):** Verified malformed object schema was cleanly rejected with a friendly message, then copied exported array-format backup JSON, appended `mir-001` + `sw-15`, clicked `Restore Pasted Backup` (`"Restored 6 completed items and 0 saved notes."`), and confirmed Hub updated live to `2/247` Mirages and `2 / 20 (1/6 Seals)`.
- **Post-`inert` & `<Suspense>` Overlay Focus Restoration:** Verified live in Chromium that pressing `Escape` restores focus directly back to `#mir-041` (after first lazy `Ctrl+K` Command Palette open), `Save & Sync` button (after Auth modal), `Backup` button (after Backup modal), `Chapters` button (after mobile drawer `Escape`), and active desktop `.woff-ribbon-tab[aria-current="page"]` with body scroll unlocked (after `390px -> 1440px` drawer resize).
- **Custom Inline SVG Visual Inspection:** Visually inspected centered screenshots of all 3 schematic SVGs (`TrueEndingAndExFlowSvg` full-width on Hub, `PrismariumLineageSvg`, and `FieldActionsAndSwitchesSvg`) — verified generous box margins, zero clipping, zero text collisions, and crisp contrast.
