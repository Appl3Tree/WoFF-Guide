# World of Final Fantasy: Maxima — Multi-Pass Independent Review & Remediation Log

**Repository:** `WoFF-Guide` (`VITE_GUIDE_SLUG=woff`, base `/WoFF-Guide/`)  
**Review Methodology:** Six independent specialist review passes (`WoFFReviewCore` Passes 1, 2, 3, 5, 6 + `WoFFSecurityReview` Pass 4) plus live visual QA across desktop (`1024px–1440px`) and mobile (`390px`) viewports.  
**Final Sign-Off Status:** **PASS** — 100% of High, Medium code/data/UI/a11y/perf/security, and clean Low findings remediated and verified (`typecheck`, `lint`, `test`, `audit:data`, `audit:missables`, `audit:search`, `npm audit`, and `build` all exit `0` with zero warnings).

---

## Executive Summary

| Pass | Reviewer Persona | Findings Raised | Code/Data Fixes Applied | Deployment / Infra Guidance |
|---|---|---|---|---|
| **Pass 1** | Senior Full-Stack Developer | 1 High, 4 Medium, 1 Low | All 6 resolved | — |
| **Pass 2** | Principal UI/UX Designer | 1 High, 1 Medium, 2 Low | All 4 resolved | — |
| **Pass 3** | Veteran WoFF: Maxima 100% Completionist & Fact-Checker | 1 High, 3 Medium | All 4 resolved | — |
| **Pass 4** | Application Security Engineer | 0 Critical, 0 High, 5 Medium, 3 Low | 5 resolved in code/CI (`MED-1`, `MED-5`, `LOW-1`, `LOW-2`, `LOW-3`) | 3 deployment-tier advisories documented (`MED-2`, `MED-3`, `MED-4`) |
| **Pass 5** | Performance Engineer | 1 High, 1 Medium | All 2 resolved (`148.72 kB` cut from `ItemsAndShopsView` dependency graph) | — |
| **Pass 6** | QA & Accessibility Engineer | 2 High, 1 Medium | All 3 resolved | — |
| **Visual QA** | Multi-Viewport Visual Check (`1024px–1440px` & `390px`) | 2 Visual Catches | Both resolved (crisp 8-tab ribbon labels & full-width Hub flowchart) | — |

---

## Pass 1 — Senior Full-Stack Developer

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P1-1** | **High** | `src/components/views/TrophiesView.tsx` | Jumping via `Ctrl+K` to a Maxima-exclusive achievement (`ach-50..58`) while on `ps4`/`steam` called `setPlatform('xbox')`, permanently mutating global `state.preferences.platform` and ledger denominators. | Replaced `setPlatform('xbox')` with view-local `showAllEditions` state (`useState(false)`), activated only on Maxima search jumps and reset to `false` when the user clicks any platform selector button. |
| **P1-2** | **Medium** | `src/components/views/StoryWalkthroughView.tsx` | `getLinkedTrackableIds(step)` and `renderStepCard` included off-platform Maxima-only `linkedAchievementIds`, preventing **"Hide Fully Cleared Steps"** (`hideCompleted`) from hiding 7 completed steps on 100% PS4/Steam saves. | Passed `platform` into `getLinkedTrackableIds(step, platform)` and filtered both completion checks and inline `linkedAchievements` via `x.platforms.includes(platform)`. |
| **P1-3** | **Medium** | `src/components/views/StorybookHubView.tsx`, `src/components/views/QuestsAndExplorationView.tsx` | Hub Completion Ledger rows for **Miniventures**, **Murkrifts**, and **Secret Areas** navigated to `'quests'` without a tab anchor, always landing on the Interventions tab. | Added `anchorId` (`quests-tab-interventions`, `quests-tab-miniventures`, `quests-tab-murkrifts`, `quests-tab-secrets`) to Hub ledger rows and handled `quests-tab-*` in `QuestsAndExplorationView` (switching `activeTab` cleanly without resetting `hideCompleted`). |
| **P1-4** | **Medium** | `src/components/views/StoryWalkthroughView.tsx` | Desktop sidebar step `<a href="#step.id">` links failed silently when target steps were hidden by `hideCompleted` or folded by scope filters. | Converted sidebar step anchors to `<button type="button">` (`woff-touch`) backed by `handleJumpToStep`, revealing hidden/scope-folded steps before calling `scheduleAnchorFocus`. |
| **P1-5** | **Medium** | `src/components/views/TrophiesView.tsx`, `src/App.tsx` | `TrophiesView` lacked one-click links from achievement cards to related walkthrough steps, trackers, and minigame guides specified in `docs/SPEC.md`. | Passed `onNavigateView` into `TrophiesView` and added a zero-extra-catalog-import `ACHIEVEMENT_GUIDE_TARGET` lookup rendering a `woff-touch` jump button on all 58 achievement cards. |
| **P1-6** | **Low** | `catalogMaps.ts`, `search.ts`, `progressIds.ts`, `volumeMeta.ts`, `audit-data.mjs`, `audit-search.mjs`, `ArenaAndMinigamesView.tsx`, `ItemsAndShopsView.tsx` | Unused exports (`PUZZLE_SWITCH_BY_ID`, `runSearch`, `DLC_INTERVENTION_IDS`, 18 `*_COUNT` constants); `murk-*`/`sec-*` tagged with `targetView: 'chests'` requiring a workaround in `App.tsx`; `audit-data.mjs` checked nonexistent `CodexHubView.tsx` inside a silent `try/catch`; 6 directory tabs lacked empty-filter states. | Pruned dead exports; fixed `murk-*`/`sec-*` `targetView` to `'quests'` in `search.ts` & `audit-search.mjs` and removed the `App.tsx` workaround; updated `audit-data.mjs` to check `App.tsx`, `StorybookHubView.tsx`, and `entryBodies.tsx` strictly without swallowing `ENOENT`; added `.woff-folio` empty-state panels to all 6 unguarded tab lists. |

---

## Pass 2 — Principal UI/UX Designer

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P2-1** | **High** | `src/index.css` | `--border-control` (`#c5b696` Light = `1.62:1–1.97:1`; `#3b4870` Dark = `1.65:1–1.84:1`) failed WCAG 2.1 AA `3.0:1` non-text contrast on folio, elevated, and inset surfaces. | Upgraded `--border-control` to `#86775a` in `:root` (`3.55:1` on `--bg-inset`, `4.10:1` on `--bg-elevated`, `4.31:1` on `--bg-folio`) and `#6d7ba3` in `.dark` (`3.51:1` on `--bg-elevated`, `3.94:1` on `--bg-folio`, `4.32:1` on `--bg-inset`). |
| **P2-2** | **Medium** | `src/data/questsAndExploration.ts`, `src/components/views/entryBodies.tsx` | Literal `"notes": "-"` on `mini-05` and `mini-16` rendered empty gilded callout boxes containing `-`. | Removed `"notes": "-"` from `mini-05` and `mini-16` and guarded `mini.notes && mini.notes.trim() !== '-'` in `MiniventureDossierBody`. |
| **P2-3** | **Low** | `itemsAndShops.ts`, `questsAndExploration.ts`, `arenaAndAchievements.ts`, `mirageManual.ts` | Scraped wiki/menu artifacts (`SINGLE:`/`ALL:` prefixes, `"notes": "No."` placeholders on 6 Mirajewels, missing commas/periods, unformatted Gil values in shop tables, `"in the The Phantom Sands"`, `"Third Floor ."`, `"Secret Ophion Prison"`, `"Light Dark, Death"`, `"Note. "`, `"Beserk"`, truncated `XG` note). | Cleaned all 4 catalog files: removed `"notes": "No."`, stripped ALL-CAPS `SINGLE: `/`ALL: ` prefixes, formatted all 4+ digit Gil shop prices with commas (`1,000 Gil`–`50,000 Gil` across all shops including `shop-07`/`shop-08`), and corrected every punctuation/spelling defect. |
| **P2-4** | **Low** | `docs/SPEC.md` | Specification drifted from shipped component filenames, palette hex values, and view ownership (Murkrifts & Secret Areas live in `QuestsAndExplorationView`). | Updated `docs/SPEC.md` Sections 1–3 to match shipped filenames (`PrismStackCrest`, `FieldActionsAndSwitchesSvg`, `TrueEndingAndExFlowSvg`, `StorybookHubView`, `StoryWalkthroughView`, `MirageManualView`, `QuestsAndExplorationView`, `ChestsAndPuzzlesView`), exact CSS tokens, and tab ownership. |

---

## Pass 3 — Veteran WoFF: Maxima 100% Completionist & Fact-Checker

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P3-1** | **High** | `src/data/mirageManual.ts` (`mir-081`, `Undead Princess`) | `mir-081.notes` wrongly directed players to *Where Art Thou, Smoochy Poo?* (`int-02`, Princess Goblin Memento) instead of *Never Cross the Boss* (`int-04`). | Replaced `mir-081.notes` with `"Earn the Undead Princess Memento by completing Intervention Quest #4 “Never Cross the Boss,” then transfigure Deathskull."`. |
| **P3-2** | **Medium** | `src/data/mirageManual.ts` (`mir-217`, `mir-219`, `mir-230`) | `mir-230` (`Mecha Choco`) claimed Coliseum-only capture despite requiring her Chapter 21 Airship Murkrift encounter first (where Fire imprisms her); `mir-217` (`Princess Goblin★`) implied capture inside the Intervention battle rather than her subsequent Cornelia Region overworld spawn; `mir-219` (`Undead Princess★`) omitted her Ice Region overworld spawn after `int-04`. | Clarified capture notes for `mir-217`, `mir-219`, and `mir-230` with exact overworld/Airship Murkrift spawn prerequisites and Coliseum rematch behavior. |
| **P3-3** | **Medium** | `src/data/arenaAndAchievements.ts` (`ach-28`, `col-095`, `col-097`, `col-099`) | `ach-28.guideTip` (*Transcender of Time*) contradicted `vol4-07` and `TrophiesView` by implying the 3 Maxima postgame quests were required for `ach-28`; `col-095`/`097`/`099` `opponents` omitted `Dramut`, `Devil Wolf`, and `Mecha Choco`. | Clarified `ach-28.guideTip` (41 Base Interventions; 3 Maxima postgame quests unlock Cecil, Zack, and Serah's Jewels for *Save the World*) and explicitly named `Dramut`, `Devil Wolf`, and `Mecha Choco` in `col-095`, `col-097`, and `col-099` `opponents`. |
| **P3-4** | **Medium** | `StoryWalkthroughView.tsx`, `QuestsAndExplorationView.tsx`, `ArenaAndMinigamesView.tsx`, `ChestsAndPuzzlesView.tsx`, `TrophiesView.tsx`, `SpoilerText.tsx` | Sidebar stuck on `safeTitle` when `Spoiler-Safe OFF`; raw unredacted titles in checkbox `ariaLabel` props; `SpoilerRevealTitle` local `revealed` state stayed exposed after toggling `Spoiler-Safe` back ON. | Passed `safeText` + `realText` in sidebar; sanitized all dynamic checkbox `ariaLabel` strings via `safeTitle`/`cleanSpoilerText(..., spoilerSafe)`; added `useEffect` in `SpoilerRevealTitle` resetting `revealed` to `false` whenever `state.preferences.spoilerSafe` becomes `true`. |

---

## Pass 4 — Application Security Engineer (`WoFFSecurityReview`)

| ID | Severity | Location | Finding | Resolution / Status |
|---|---|---|---|---|
| **MED-1** | **Medium** | `src/lib/syncEngine.ts`, `src/hooks/useGuideProgress.tsx`, `tests/syncEngine.test.ts` | `persistSyncMeta(uid)` wrote full cloud state (`lastSyncedBase`, including private notes) to `localStorage` before conflict consent (`persistUid === null`), and `signOut()` did not remove `SyncMeta` for `activeUid` when signing out from a conflict or dirty state. | Guarded `persistSyncMeta(uid)` with `if (this.persistUid !== uid) return;`; updated `signOut()` to capture `activeUid` and unconditionally delete `getSyncMetaStorageKey(activeUid)` (and `persistUid` if distinct); added regression assertion in `tests/syncEngine.test.ts`. |
| **MED-2** | **Medium** | Deployment Architecture (`vite.config.ts`, `.github/workflows/deploy.yml`) | Shared `https://<owner>.github.io` origin shares `IndexedDB` tokens and `localStorage` with sibling GitHub Pages repos. | **Documented deployment advisory** in `.env.example` & `MULTI_PASS_REVIEW.md`: for multi-repo accounts using live Firebase Auth, host on a dedicated custom domain / subdomain origin and restrict Firebase Auth Authorized Domains strictly to that origin. |
| **MED-3** | **Medium** | Deployment Architecture (`index.html`, GitHub Pages) | `<meta>` CSP cannot enforce `frame-ancestors`; GitHub Pages does not emit custom HTTP security headers (`X-Frame-Options`, `COOP`, `Permissions-Policy`). | **Documented deployment advisory**: when fronting with Cloudflare Pages/Proxy, Netlify, or Firebase Hosting, emit `frame-ancestors 'none'`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Cross-Origin-Opener-Policy: same-origin-allow-popups`, and `Permissions-Policy`. |
| **MED-4** | **Medium** | Firebase Console / Shared Project (`ff-guides`) | No Firebase App Check or email-verification gate on shared `ff-guides` project. | **Documented Firebase Console advisory** in `.env.example`: configure GCP API key HTTP-referrer and API allowlists, billing alerts, and optional Firebase App Check / email verification policy when enabling live cloud sync. |
| **MED-5** | **Medium** | `src/lib/storage.ts`, `src/hooks/useGuideProgress.tsx`, `tests/storage.test.ts` | `sanitizeCheckedMap` validated only key syntax + count (`<= 450`), allowing crafted backup files with 450 unknown IDs to poison `state.checked` and silently lock out `toggleChecked`. | Imported zero-import `ALL_TRACKABLE_IDS` (`268` valid IDs) into `src/lib/storage.ts`, built an `Object.create(null)` `VALID_TRACKABLE_ID_SET` allowlist (`isValidTrackableId`), enforced it in both `sanitizeCheckedMap` and `toggleChecked`, and added 450-unknown-ID regression coverage in `tests/storage.test.ts`. |
| **LOW-1** | **Low** | `.github/workflows/deploy.yml`, `package.json` | CI only ran `npm audit --omit=dev --audit-level=high`, missing moderate production advisories and `devDependencies` vulnerabilities. | Updated CI to run both `npm audit --omit=dev --audit-level=moderate` and `npm audit --audit-level=high`, and upgraded `vitest` to `^5.1.2` (eliminating `tinypool`/`@vitest/mocker` advisories so both audits exit `0` with `0 vulnerabilities`). |
| **LOW-2** | **Low** | `src/hooks/useGuideProgress.tsx`, `src/components/ui/AuthSyncModal.tsx` | 10-char password check was enforced only in `AuthSyncModal` and allowed whitespace-only passwords (`"          "`). | Enforced `password.length >= 10 && password.trim().length > 0` for signup (and non-whitespace `>= 6` for sign-in) in both `AuthSyncModal.tsx` and `useGuideProgress.tsx`. |
| **LOW-3** | **Low** | `vite.config.ts`, `src/lib/firebaseConfig.ts`, `src/vite-env.d.ts`, `.env.example`, `.github/workflows/deploy.yml` | `html.replace(/__CSP__/g, csp)` lacked function replacer safety; unused `storageBucket`/`messagingSenderId`/`measurementId` fields were bundled into client assets. | Switched `vite.config.ts` to `html.replace(/__CSP__/g, () => csp)`; removed unused Firebase config fields across `firebaseConfig.ts`, `vite-env.d.ts`, `.env.example`, and `deploy.yml`; added GCP API key hardening guidance in `.env.example`. |

---

## Pass 5 — Performance Engineer

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P5-1** | **High** | `src/components/views/ItemsAndShopsView.tsx`, `src/components/views/catalogMaps.ts`, `src/components/views/mirageBoardLookup.ts` | Importing `resolveMiragesFromBoardSource` from `catalogMaps.ts` pulled `arenaAndAchievements.ts` (`82.98 kB`) and `questsAndExploration.ts` (`65.74 kB`) into `ItemsAndShopsView` (`148.72 kB` unused JS + 9 eager `Map` builds). | Created dedicated `src/components/views/mirageBoardLookup.ts` importing ONLY `MIRAGE_MANUAL` with lazy on-first-call map initialization; updated `ItemsAndShopsView.tsx` to import from `./mirageBoardLookup`; removed `resolveMiragesFromBoardSource` and unused `PUZZLE_SWITCH_BY_ID` from `catalogMaps.ts`. Verified built `ItemsAndShopsView-Dd1VFzHv.js` (`17.91 kB`) imports ONLY `vendor`, `index`, `itemsAndShops`, and `mirageManual`. |
| **P5-2** | **Medium** | All 6 Directory Views (`ItemsAndShopsView`, `MirageManualView`, `QuestsAndExplorationView`, `ArenaAndMinigamesView`, `ChestsAndPuzzlesView`, `TrophiesView`) | Re-ran 22-regex `cleanSpoilerText` + `NFKD` normalization on every keystroke and checkbox click, filtered unmounted tabs eagerly, and re-resolved `resolveMiragesFromBoardSource` during every render. | Precomputed `foldedHaystack` per item inside `useMemo(..., [spoilerSafe])`, gated inactive tab filter memos with `if (activeTab !== ...) return []`, precomputed `jewelBoardLinks` once via `useMemo(..., [])`, and eliminated per-render regex/folding in `ItemsAndShopsView` shop row tables. |

---

## Pass 6 — QA & Accessibility Engineer + Visual QA Catches

| ID | Severity | Location | Finding | Resolution |
|---|---|---|---|---|
| **P6-1** | **High** | `src/App.tsx` | Cloud Sync header button had an empty accessible name (`""`) below `md` (`< 768px`, including `390px` mobile) because its label `<span>` used `hidden md:inline`. | Added `aria-label={getSyncPillLabel(syncStatus, Boolean(user))}` directly on the Cloud Sync `<button>`. |
| **P6-2** | **High** | `src/index.css`, `src/components/views/MirageManualView.tsx`, `src/components/views/StoryWalkthroughView.tsx` | `input.woff-control` (`38px–42px`), `MirageManualView` `"Clear search"` (`~16px`), and `StoryWalkthroughView` sidebar step links (`~28px`) fell below the `44×44px` minimum touch target. | Added `input.woff-control, select.woff-control { min-height: 44px; }` in `src/index.css`; added `woff-btn-ghost woff-touch px-2.5 py-1.5` to `"Clear search"`; converted sidebar steps to `woff-touch` `<button type="button">` elements. |
| **P6-3** | **Medium** | `src/App.tsx`, `src/components/views/StoryWalkthroughView.tsx`, `src/components/ui/SpoilerText.tsx` | Closing the mobile drawer via `390px -> 1440px` resize or nav selection dropped focus to `document.body`; `<header>`, `<main>`, and `<footer>` were not `inert` behind open dialogs; toggle buttons combined `aria-pressed` with conflicting action-verb/duplicated labels. | Restored focus to active visible `.woff-ribbon-tab` or `#woff-main-content` (`tabIndex={-1}`) whenever `prevFocused` is hidden or drawer navigation occurs; added `inert={effectiveOverlay !== 'none'}` to `<header>`, `<main>`, and `<footer>`; gave `aria-pressed` Bookmark and `SpoilerRevealTitle` buttons stable accessible names with `aria-hidden="true"` on visual state labels. |
| **Visual #1** | **Visual QA** | `src/App.tsx` | Desktop bookmark-ribbon tabs truncated awkwardly across `1024px–1440px`. | Standardized crisp 8-tab ribbon labels (`Hub`, `Walkthrough`, `Mirages`, `Quests & Rifts`, `Chests & Seals`, `Arena`, `Items & Shops`, `Trophies`) with balanced `lg`/`xl` padding so all 8 labels stay readable at `1024px–1440px` without icon-only truncation. |
| **Visual #2** | **Visual QA** | `src/components/views/StorybookHubView.tsx` | `TrueEndingAndExFlowSvg` (`min-w-[760px]`) inside `lg:col-span-7` clipped Box 4 horizontally at `1440px`. | Moved the collapsible `TrueEndingAndExFlowSvg` section to a full-width band below the 12-column spread so all 4 stages render completely unclipped at `1024px–1440px`. |

---

## Release-Gate Hardening & Post-Review Upgrades

| ID | Area | Finding / Requirement | Resolution & Verification |
|---|---|---|---|
| **RG-1** | **Offline Sign-Out 3-Way Merge** (`syncEngine.ts`, `useGuideProgress.tsx`, `syncEngine.test.ts`) | Signing out while offline with unsynced unchecks cleared `SyncMeta`, losing `lastSyncedBase` and allowing remote cloud merges to resurrect unchecked items (including full-clear resets). | Retained `getSyncMetaStorageKey(persistUid)` in lockstep with unsynced local cache (purged cleanly on synced sign-out and un-adopted conflict sign-out); updated `loadCloud()` to preserve `lastSyncedBase` into `raiseConflict(..., preservedBase, 'initial-load')`; added end-to-end regression test covering offline uncheck + sign-out + remote edit + re-sign-in and full-clear reset. |
| **RG-2** | **Bidirectional Item ↔ Mirage Drops** (`mirageBoardLookup.ts`, `ItemsAndShopsView.tsx`, `mirageManual.ts`, `entryBodies.tsx`) | Items lacked clickable Mirage drop cross-links, and Mirage dossiers lacked reverse `Item Drops`. | Added uncapped clickable `"Dropped By"` Mirage jump chips (`+N more` / `Show fewer`) with `Magna Roader (all)` expansion while preserving `ItemsAndShopsView` chunk isolation, and populated verified reverse `drops` on **142** Mirages rendered inline in both `MirageManualView` and `StoryWalkthroughView`. |
| **RG-3** | **Full Checklists, Curated 142 Disjoint Boards & Exact 253 Chest Contents** (`progressIds.ts`, `mirageManual.ts`, `questsAndExploration.ts`, `storyWalkthrough.ts`, `storage.ts`, `firestore.rules`, `audit-data.mjs`) | Added individual progress tracking for all `247` Mirages, `142` disjoint Silver Star Mirage Boards (`109` Base / `19` Pre-Maxima DLC / `14` Maxima; `236/236` playable Mirages strictly 1:1 disjoint, cross-verified against GameFAQs #75694 & FF Wiki), `110` Coliseum bouts, and `20` Puzzle Switches / `6` Seals, plus exact `chestItems` for all `253` chests across `38` areas. | Expanded zero-import `progressIds.ts` to **787** trackable IDs (`MAX_CHECKED_KEYS = 1000`, `firestore.rules` `c.size() <= 1000` & `joined.size() <= 33000` in 1:1 lockstep), linked all `20/20` switches and `11` key Coliseum checkpoints inline in `STORY_WALKTHROUGH`, and enforced strict partition & lockstep assertions in `audit-data.mjs` and `tests/storage.test.ts`. |
| **RG-4** | **Overlay Focus Restoration Across `inert` & Lazy `<Suspense>`** (`App.tsx`, `ModalShell.tsx`) | Live Chromium QA caught `Ctrl+K` / modal first-open `Escape` dropping focus to `document.body` because `<header>`/`<main>` became `inert` before `ModalShell`'s `useEffect` read `document.activeElement` and `<ModalLoadingFallback>` unmounted mid-load. | Centralized pre-`inert` focus capture (`openOverlay`) and post-`inert` restoration (`effectiveOverlay` effect) in `App.tsx`, set `shouldRestoreFocus={() => false}` on `ModalLoadingFallback`, and honored `CommandPalette`'s `{ skipFocusRestore: true }` on search selection; verified in live Chromium across Search (`#mir-041`), Auth (`Save & Sync`), Backup (`Backup`), and Mobile Drawer (`Escape` + `390 -> 1440` resize). |

---

## Final Automated Verification Telemetry

All commands executed against `C:/Users/forrest/Repos/WoFF-Guide` after final edits (exit code `0` across every gate):

- **`npm run typecheck`** (`tsc -b`): **0 errors**
- **`npm run lint`** (`eslint .`): **0 errors, 0 warnings**
- **`npm test`** (`vitest run` v5.1.2): **2 test files passed, 25 / 25 tests passed**
- **`npm run audit:data`**: Passed — `5 volumes, 36 steps, 247 mirages (210/19/18; 142 with drops), 142 boards (109/19/14; 236/236 disjoint), 45 interventions (41/1/3), 35 miniventures, 38 chest areas (253 exact chest items; Saronia=20), 19 murkrifts, 17 secret areas, 20 switches (14/6), 20 champions (14/6), 110 coliseum bouts, 5 minigames, 67 items, 125 mirajewels (105+20), 94 seeds, 8 shops (300 rows), 58 achievements (1000G), 787/1000 trackables (100% linked)`
- **`npm run audit:missables`**: Passed — all 8 critical watchpoints, Sunken Temple 3 chests, 41-Intervention gate, 99-Mirajewel cap, Sandstalker patch, unstacked Lann, Saronia 20 chests, Silver Star 100-board rules, Noctis 10k/20k fishing, Firion/Y'shtola collectibles & farmable Spellstones verified
- **`npm run audit:search`**: Passed — `safe=1095 items (0 spoiler leaks, guarded terms intact), full=1095 items, 7 views & 26 relevance queries verified`
- **`npm audit --omit=dev --audit-level=moderate` & `npm audit --audit-level=high`**: **0 vulnerabilities**
- **Production Bundle (`npm run build`, Vite 6.4.6):**
  - Core entry `dist/assets/index-Dq9o0k5x.js`: **`127.68 kB`** (`35.64 kB` gzip) — strictly within `<= 150 kB` budget
  - `dist/assets/ItemsAndShopsView-*.js`: isolated via `mirageBoardLookup.ts` (imports only `vendor`, `index`, `itemsAndShops` `130.30 kB`, and `mirageManual` `179.05 kB`)
  - `dist/assets/StoryWalkthroughView-BnxLZiLB.js`: **`29.35 kB`** (`6.51 kB` gzip)
  - `dist/assets/firebase-Bu0EVV8I.js`: **`328.49 kB`** (`72.62 kB` gzip) — strictly lazy-loaded
