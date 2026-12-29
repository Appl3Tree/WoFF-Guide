import { audit, loadGuide } from './audit-support.mjs';

const { check, finish } = audit('audit-search');

const guide = await loadGuide([
  'lib/search',
  'data/storyWalkthrough',
  'data/mirageManual',
  'data/questsAndExploration',
  'data/arenaAndAchievements',
  'data/itemsAndShops',
]);

const safe = guide.buildSearchIndex(true);
const full = guide.buildSearchIndex(false);

const validViews = new Set([
  'walkthrough',
  'mirages',
  'quests',
  'chests',
  'arena',
  'items',
  'trophies',
]);

const validAnchorsByView = {
  walkthrough: new Set([
    ...guide.STORY_WALKTHROUGH.map((v) => `vol-${v.volume}`),
    ...guide.STORY_WALKTHROUGH.flatMap((v) => v.steps.map((s) => s.id)),
  ]),
  mirages: new Set([
    ...guide.MIRAGE_MANUAL.map((m) => m.id),
    ...guide.MIRAGE_BOARDS.map((b) => b.id),
    'caretaker-planner',
  ]),
  quests: new Set([
    ...guide.INTERVENTION_QUESTS.map((q) => q.id),
    ...guide.MINIVENTURES.map((m) => m.id),
    ...guide.MURKRIFTS.map((m) => m.id),
    ...guide.SECRET_AREAS.map((s) => s.id),
  ]),
  chests: new Set([
    ...guide.CHEST_AREAS.map((c) => c.id),
    ...guide.PUZZLE_SWITCHES.map((p) => p.id),
  ]),
  arena: new Set([
    ...guide.CHAMPIONS.map((c) => c.id),
    ...guide.DLC_MEDAL_NOTES.map((d) => d.id),
    ...guide.COLISEUM_BOUTS.map((b) => b.id),
    ...guide.MINIGAMES.map((m) => m.id),
  ]),
  items: new Set([
    ...guide.WOFF_ITEMS.map((i) => i.id),
    ...guide.MIRAJEWELS.map((j) => j.id),
    ...guide.ABILITY_SEEDS.map((s) => s.id),
    ...guide.WOFF_SHOPS.map((s) => s.id),
  ]),
  trophies: new Set(guide.WOFF_ACHIEVEMENTS.map((a) => a.id)),
};

// 1. Structure, Exact Catalog Coverage, Unique IDs & Valid Anchors Across All 7 Views
for (const [mode, index] of [
  ['safe', safe],
  ['full', full],
]) {
  check(index.length === 1095, `[${mode}] Expected exact 1095 search items, got ${index.length}`);
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('mir-')).length === 247,
    `[${mode}] Expected 247 Mirage search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('board-')).length === 142,
    `[${mode}] Expected 142 Mirage Board search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('int-')).length === 45,
    `[${mode}] Expected 45 Intervention search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('mini-')).length === 35,
    `[${mode}] Expected 35 Miniventure search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('chest-')).length === 38,
    `[${mode}] Expected 38 Chest Area search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('murk-')).length === 19,
    `[${mode}] Expected 19 Murkrift search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('sec-')).length === 17,
    `[${mode}] Expected 17 Secret Area search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('sw-')).length === 20,
    `[${mode}] Expected 20 Puzzle Switch search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('champ-')).length === 20,
    `[${mode}] Expected 20 Champion search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('col-')).length === 110,
    `[${mode}] Expected 110 Coliseum search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('mg-')).length === 5,
    `[${mode}] Expected 5 Minigame search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('item-')).length === 67,
    `[${mode}] Expected 67 Item search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('jewel-')).length === 125,
    `[${mode}] Expected 125 Mirajewel search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('seed-')).length === 94,
    `[${mode}] Expected 94 Ability Seed search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('shop-')).length === 8,
    `[${mode}] Expected 8 Shop search items`,
  );
  check(
    index.filter((i) => i.targetAnchorId?.startsWith('ach-')).length === 58,
    `[${mode}] Expected 58 Achievement search items`,
  );

  const seen = new Set();
  const coveredViews = new Set();
  for (const item of index) {
    check(
      Boolean(item.id && item.title && item.subtitle && item.searchText),
      `[${mode}] Incomplete search item ${item.id}`,
    );
    check(
      validViews.has(item.targetView),
      `[${mode}] Invalid targetView "${item.targetView}" on ${item.id}`,
    );
    check(!seen.has(item.id), `[${mode}] Duplicate search ID "${item.id}"`);
    seen.add(item.id);
    coveredViews.add(item.targetView);
    if (item.targetAnchorId) {
      check(
        validAnchorsByView[item.targetView]?.has(item.targetAnchorId),
        `[${mode}] Invalid anchor "${item.targetAnchorId}" for view "${item.targetView}" on ${item.id}`,
      );
    }
  }
  for (const v of validViews) {
    check(coveredViews.has(v), `[${mode}] Missing search coverage for view "${v}"`);
  }
}

// 2. ZERO Spoiler Leaks in buildSearchIndex(true)
const normalize = (value) =>
  String(value ?? '')
    .normalize('NFC')
    .replace(/[’‘]/g, "'")
    .replace(/[‐‑–—]/g, '-');

const spoilerLeakPatterns = [
  [/\bExnine\s+Bahamut\b/i, 'Exnine Bahamut'],
  [/\bEnhanced\s+Brandelis\b/i, 'Enhanced Brandelis'],
  [/\bBrandelis\b/i, 'Brandelis'],
  [/\bKnight\s+in\s+the\s+Golden\s+Mask\b/i, 'Knight in the Golden Mask'],
  [/\bSegwarides\b/i, 'Segwarides'],
  [/\bPellinore\b/i, 'Pellinore'],
  [/\bEnna\s+Kros\b/i, 'Enna Kros'],
  [/\bTamamohim[eé](?![A-Za-zÀ-ÿ])/i, 'Tamamohimé'],
  [/\bImmortal\s+Dark\s+Dragon\b/i, 'Immortal Dark Dragon'],
  [/\bDiva\s+Serafie\b/i, 'Diva Serafie'],
  [/\bHauyn\b/i, 'Hauyn'],
  [/\bCogna\s+Invasion\b/i, 'Cogna Invasion'],
  [/\bNine\s+Wood\s+Hills(?:'s?)?\s+true\s+nature\b/i, "Nine Wood Hills' true nature"],
  [/\btrue\s+nature\s+of\s+Nine\s+Wood\s+Hills\b/i, "true nature of Nine Wood Hills"],
];

for (const item of safe) {
  const combined = normalize(`${item.title} ${item.subtitle} ${item.badge} ${item.searchText}`);
  for (const [pat, label] of spoilerLeakPatterns) {
    check(
      !pat.test(combined),
      `Spoiler leak (${label}) in safe search item "${item.id}" (${item.title})`,
    );
  }
}

// 3. Guarded Non-Spoiler Terms MUST Be Preserved Intact in buildSearchIndex(true)
const safeAll = normalize(safe.map((i) => `${i.title} ${i.subtitle} ${i.searchText}`).join('\n'));
for (const preserved of [
  'Tama',
  'Serafie',
  'Bahamut★',
  'Bahamutian',
  'Syldra★',
  'Ultima Weapon',
  'Omega God',
  'Saronia Docks',
]) {
  check(safeAll.includes(preserved), `Safe search index MUST preserve "${preserved}"`);
}

// 4. Full Search Index MUST Retain Unredacted Story / Postgame Names
const fullAll = normalize(full.map((i) => `${i.title} ${i.subtitle} ${i.searchText}`).join('\n'));
const foldExpected = (s) =>
  s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
for (const expected of [
  'Exnine Bahamut',
  'Brandelis',
  'Enhanced Brandelis',
  'Enna Kros',
  'Tamamohimé',
  'Immortal Dark Dragon',
  'Diva Serafie',
  'Segwarides',
  'Pellinore',
  'Hauyn',
]) {
  check(
    fullAll.toLowerCase().includes(foldExpected(expected)),
    `Full search index missing unredacted term "${expected}"`,
  );
}

// 5. Practical runSearchWithTotal Relevance Checks
const emptyRes = guide.runSearchWithTotal(safe, '', 10);
check(
  emptyRes.total === 5 && emptyRes.items.length === 5,
  `Empty query should return all 5 Story Volumes, got ${emptyRes.total}`,
);

for (const [query, expectedView, expectedTitlePart] of [
  ['Saronia Docks', 'chests', 'Saronia Docks'],
  ['Ghost Ship', 'chests', 'Saronia Docks'],
  ['Quacheon 7', 'chests', 'Sunken Temple'],
  ['Occult Fan, Issue 1', 'chests', 'Cornelia'],
  ['Curaga Mirajewel', 'chests', 'Sunken Temple'],
  ['Arise Mirajewel', 'chests', 'EX Dungeon B'],
  ['Sphinx Memento', 'chests', 'Phantom Sands'],
  ['Maduin', 'mirages', 'Maduin'],
  ['Syldra', 'mirages', 'Syldra'],
  ['Behemonster', 'mirages', 'Behemonster'],
  ['Garland', 'mirages', 'Garland'],
  ['Sandstalker', 'arena', 'Sandstalker'],
  ['Noctis', 'arena', 'Noctis'],
  ['Firion', 'arena', 'Firion'],
  ["Y'shtola", 'arena', 'shtola'],
  ['Nebula Nitwits', 'arena', 'Nebula Nitwits'],
  ['EXP Boost', 'items', 'EXP Boost Mirajewel'],
  ['Stealth Mirajewel', 'items', 'Stealth Mirajewel'],
  ['Treasure Tracker', 'items', 'Treasure Tracker'],
  ['Ultima Seed', 'items', 'Ultima Seed'],
  ['Chocolatte', 'items', 'Chocolatte Mart'],
  ['Her Jiggly Highness', 'quests', 'Her Jiggly Highness'],
  ['The Sunken Temple', 'quests', 'Sunken Temple'],
  ['Pyrefly', 'chests', 'Pyreglow Forest'],
  ['Slip 3', 'chests', 'Icicle Ridge'],
  ['Dazzledisk', 'chests', 'Mako Reactor 0'],
  ['Clearcryst', 'chests', 'Crystal Tower'],
  ['Carbuncle', 'chests', 'Castle Exnine'],
  ['Pause-Buffer', 'arena', 'Nebula Storm'],
  ['Speedster', 'trophies', 'Speedster'],
  ['Legendary Caretaker', 'trophies', 'Legendary Caretaker'],
  ['True Grymoirian', 'trophies', 'True Grymoirian'],
]) {
  const { items, total } = guide.runSearchWithTotal(safe, query, 15);
  check(
    total > 0 &&
      items.some(
        (r) =>
          r.targetView === expectedView &&
          r.title.toLowerCase().includes(expectedTitlePart.toLowerCase()),
      ),
    `runSearchWithTotal(safe, "${query}") failed to match "${expectedTitlePart}" in view "${expectedView}"`,
  );
}

finish(
  `safe=${safe.length} items (0 spoiler leaks, guarded terms intact), full=${full.length} items, 7 views & 32 relevance queries verified`,
);
