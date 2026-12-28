# World of Final Fantasy: Maxima — Automated & Browser QA Report

## 1. Automated Verification Results (Post-Final-Edit, Exit Code 0)
- **`npm run typecheck` (`tsc -b`):** Passed — 0 errors.
- **`npm run lint` (`eslint .`):** Passed — 0 errors, 0 warnings.
- **`npm test` (`vitest run` v5.1.2):** Passed — **2 test files, 23/23 tests passed**:
  - `tests/syncEngine.test.ts` (`11/11`) — optimistic concurrency sync, 3-way merge, conflict triggers, clean sign-out `SyncMeta` purge.
  - `tests/storage.test.ts` (`12/12`) — backup import/export validation, `ALL_TRACKABLE_IDS` allowlist guard against unknown-key checklist lockout, prototype-pollution guards, byte/size caps, schema v2, platform achievement denominators, and spoiler redaction.
- **`npm run audit:data`:** Passed — `5 volumes, 36 steps, 247 mirages (210 Base / 19 Pre-Maxima DLC / 18 Maxima), 45 interventions (41 Base / 1 Free DLC / 3 Maxima), 35 miniventures, 38 chest areas (253 exact chests; Saronia Docks = 20 incl. 11 Ghost Ship & 3 Mimics), 19 murkrifts, 17 secret areas, 20 puzzle switches (14 Base / 6 Maxima Airship Seals), 20 champions (14 Base Medals & Jewels / 6 Maxima Jewels), 110 coliseum & Time Attack bouts, 5 minigames, 67 items, 125 mirajewels (105 standard + 20 Champion Jewels), 94 ability seeds, 8 shop sections (300 rows), 58 achievements (49 Base + 9 Xbox Maxima = 1,000G with Speedster = 30G), 268/450 trackable IDs (100% linked across STORY_WALKTHROUGH)`, zero forbidden jargon across `src/data/` and `src/components/`, and AST lazy-import isolation verified.
- **`npm run audit:missables`:** Passed — all 8 critical watchpoints, Sunken Temple 3 non-repeatable chests, 41-Intervention pre-boss gate, 99-Mirajewel cap, Sandstalker Base vs. Maxima patch, unstacked Lann Quacho Queen rule, Silver Star 100-board mastery rules, Noctis 10k/20k fishing reconciliation, Firion 5 Notes / Y'shtola 5 Cats, and farmable Spellstones verified.
- **`npm run audit:search`:** Passed — `953` indexed records (`safe=953`, 0 spoiler leaks, guarded terms intact; `full=953`, all 7 content views & 22 relevance queries verified).
- **`npm audit --omit=dev --audit-level=moderate` & `npm audit --audit-level=high`:** Passed — **0 vulnerabilities** across both production and build dependencies.
- **`npm run build`:** Passed — `dist/404.html` SPA fallback copied, `assetsInlineLimit: 0` keeping every font subset under strict `font-src 'self'`, strict production CSP (`style-src 'self'`, zero `'unsafe-inline'`).

## 2. Production Bundle & Lazy Chunk Isolation
- **`dist/assets/index-*.js`:** **125.10 kB** (`34.80 kB` gzip) — zero catalog leakage (well under 150 kB budget).
- **`dist/assets/entryBodies-*.js`:** **14.65 kB** (`2.59 kB` gzip) — zero runtime catalog imports.
- **`dist/assets/ItemsAndShopsView-*.js`:** **17.91 kB** (`4.65 kB` gzip) — isolated via `mirageBoardLookup.ts` (`148.72 kB` unrelated catalogs pruned).
- **`dist/assets/firebase-*.js`:** **328.49 kB** (`72.61 kB` gzip) — strictly dynamic-imported only when Firebase Auth/Sync is invoked.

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
- **Cross-Encyclopedia Mirajewel → Mirage Manual Jump:** Clicked `View Red Captain Board → Mirage Manual` on `Items & Shops` and verified clean cross-view jump directly to the highlighted `mir-*` card in `Mirage Manual`.
- **Non-Mutating `Ctrl+K` Maxima Achievement Search (`P1-1`):** Searched `"Speedster"` (`ach-58`, Xbox Maxima 30G) from default PS4 edition — verified `TrophiesView` displayed `ach-58` via view-local `showAllEditions` without mutating global `platform` preference.
- **Open-State Modals & Mobile Drawer (`Light + Dark`):** Visually inspected open screenshots of Command Palette (Light), Save & Cloud Sync Modal (Dark), Backup & Restore Modal (Dark), and Mobile `Chapters` Drawer (`390px` Light & Dark); verified mobile Cloud Sync `aria-label="Save & Sync"` and `390px -> 1440px` drawer auto-close + body scroll unlock.
- **Custom Inline SVG Visual Inspection:** Visually inspected screenshots of all 3 schematic SVGs (`TrueEndingAndExFlowSvg` full-width on Hub, `PrismariumLineageSvg`, and `FieldActionsAndSwitchesSvg`) — verified generous box margins, zero clipping, zero text collisions, and crisp contrast.
