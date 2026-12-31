import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';
import { audit, loadGuide, sourceRoot } from './audit-support.mjs';

const { check, equal, finish } = audit('audit-data');

const guide = await loadGuide([
  'data/volumeMeta',
  'data/storyWalkthrough',
  'data/mirageManual',
  'data/questsAndExploration',
  'data/arenaAndAchievements',
  'data/itemsAndShops',
  'data/progressIds',
  'data/progressLabels',
  'lib/storage',
]);

function uniqueIds(label, list) {
  const set = new Set();
  for (const item of list) {
    check(Boolean(item?.id), `${label}: missing id`);
    check(!set.has(item.id), `${label}: duplicate id "${item.id}"`);
    set.add(item.id);
  }
  return set;
}

// 1. AST Bundle-Splitting & Lazy-Import Guards
const dataDir = fileURLToPath(new URL('./data/', sourceRoot));
function collectImports(fileName, sourceText) {
  const sf = ts.createSourceFile(fileName, sourceText, ts.ScriptTarget.ES2022, true);
  const refs = [];
  function visit(node) {
    if (ts.isImportDeclaration(node) && ts.isStringLiteral(node.moduleSpecifier)) {
      refs.push({
        spec: node.moduleSpecifier.text,
        typeOnly: Boolean(node.importClause?.isTypeOnly),
      });
    } else if (
      ts.isExportDeclaration(node) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      refs.push({
        spec: node.moduleSpecifier.text,
        typeOnly: Boolean(node.isTypeOnly),
      });
    } else if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword
    ) {
      const arg = node.arguments[0];
      refs.push({
        spec: arg && ts.isStringLiteral(arg) ? arg.text : '<dynamic>',
        typeOnly: false,
      });
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return refs;
}

const progressIdsSource = await fs.readFile(path.join(dataDir, 'progressIds.ts'), 'utf8');
const progressImports = collectImports('progressIds.ts', progressIdsSource);
check(
  progressImports.length === 0,
  `src/data/progressIds.ts MUST have ZERO imports, found: ${JSON.stringify(progressImports)}`,
);

const volumeMetaSource = await fs.readFile(path.join(dataDir, 'volumeMeta.ts'), 'utf8');
const volumeMetaImports = collectImports('volumeMeta.ts', volumeMetaSource);
check(
  volumeMetaImports.every((ref) => ref.typeOnly),
  `src/data/volumeMeta.ts MUST only use type-only imports, found: ${JSON.stringify(volumeMetaImports)}`,
);

for (const relPath of [
  'App.tsx',
  'components/views/StorybookHubView.tsx',
  'components/views/entryBodies.tsx',
]) {
  const fullPath = fileURLToPath(new URL(`./${relPath}`, sourceRoot));
  const src = await fs.readFile(fullPath, 'utf8');
  const refs = collectImports(relPath, src).filter((r) => !r.typeOnly);
  check(
    !refs.some((r) =>
      /itemsAndShops|mirageManual|arenaAndAchievements|questsAndExploration|storyWalkthrough|catalogMaps/.test(
        r.spec,
      ),
    ),
    `${relPath} MUST NEVER eagerly import heavy catalogs: ${JSON.stringify(refs)}`,
  );
}

for (const relPath of [
  'components/views/ItemsAndShopsView.tsx',
  'components/views/mirageBoardLookup.ts',
]) {
  const fullPath = fileURLToPath(new URL(`./${relPath}`, sourceRoot));
  const src = await fs.readFile(fullPath, 'utf8');
  const refs = collectImports(relPath, src).filter((r) => !r.typeOnly);
  check(
    !refs.some((r) =>
      /arenaAndAchievements|questsAndExploration|storyWalkthrough|catalogMaps/.test(r.spec),
    ),
    `${relPath} MUST stay isolated from arena/quests/walkthrough catalogs: ${JSON.stringify(refs)}`,
  );
}

// 2. 5 Volumes, 36 Steps & WALKTHROUGH_VOLUME_META 1:1 Parity
const volumes = guide.STORY_WALKTHROUGH;
check(volumes.length === 5, `Expected 5 story volumes, got ${volumes.length}`);
const allSteps = volumes.flatMap((v) => v.steps);
check(allSteps.length === 36, `Expected 36 story steps, got ${allSteps.length}`);
const stepIds = uniqueIds('Story Steps', allSteps);
equal(
  allSteps.map((s) => s.id),
  guide.ALL_STORY_STEP_IDS,
  'ALL_STORY_STEP_IDS parity',
);

const volMeta = guide.WALKTHROUGH_VOLUME_META;
check(
  volMeta.length === volumes.length,
  `WALKTHROUGH_VOLUME_META length mismatch (${volMeta.length} vs ${volumes.length})`,
);
for (let i = 0; i < volumes.length; i += 1) {
  const vol = volumes[i];
  const meta = volMeta[i];
  check(vol.volume === i + 1, `Volume index ${i}: expected volume=${i + 1}, got ${vol.volume}`);
  equal(
    {
      volume: meta.volume,
      volumeCode: meta.volumeCode,
      shortLabel: meta.shortLabel,
      safeTitle: meta.safeTitle,
      realTitle: meta.realTitle,
      chapterSpan: meta.chapterSpan,
      regions: meta.regions,
      summary: meta.summary,
      watchpointBanner: meta.watchpointBanner,
      noteKey: meta.noteKey,
      stepCount: meta.stepCount,
      stepIds: meta.stepIds,
      hasWatchpoint: meta.hasWatchpoint,
    },
    {
      volume: vol.volume,
      volumeCode: vol.volumeCode,
      shortLabel: vol.shortLabel,
      safeTitle: vol.safeTitle,
      realTitle: vol.realTitle,
      chapterSpan: vol.chapterSpan,
      regions: vol.regions,
      summary: vol.summary,
      watchpointBanner: vol.watchpointBanner,
      noteKey: vol.noteKey,
      stepCount: vol.steps.length,
      stepIds: vol.steps.map((s) => s.id),
      hasWatchpoint: Boolean(vol.watchpointBanner),
    },
    `WALKTHROUGH_VOLUME_META[${i}] parity`,
  );
  check(guide.isValidNoteKey(vol.noteKey), `Volume ${vol.volume}: invalid noteKey "${vol.noteKey}"`);
  for (const step of vol.steps) {
    const bookmark = `vol-${vol.volume}:${step.id}`;
    check(
      guide.ROUTE_BOOKMARK_PATTERN.test(bookmark),
      `Bookmark "${bookmark}" fails ROUTE_BOOKMARK_PATTERN`,
    );
  }
}

equal(
  guide.CRITICAL_WATCHPOINTS.map((w) => w.id),
  [...guide.VALID_WATCHPOINT_IDS],
  'CRITICAL_WATCHPOINTS vs storage.VALID_WATCHPOINT_IDS',
);
for (const wp of guide.CRITICAL_WATCHPOINTS) {
  const targetMeta = volMeta.find((m) => m.volume === wp.volume);
  check(
    Boolean(targetMeta && targetMeta.stepIds.includes(wp.stepId)),
    `Watchpoint "${wp.id}" stepId "${wp.stepId}" must exist in Volume ${wp.volume}`,
  );
}
equal(
  Object.keys(guide.GRYMOIRE_PRIMER_GUIDE),
  ['stacking', 'prismtunities', 'mastery', 'maximaPostgame'],
  'GRYMOIRE_PRIMER_GUIDE 4 tabs',
);

// 3. Mirage Manual (247 = 210 Base + 19 Pre-Maxima DLC + 18 Maxima) & Mirage Boards (142)
const mirages = guide.MIRAGE_MANUAL;
check(
  mirages.length === 247 && guide.MIRAGE_TOTAL_COUNT === 247,
  `Expected 247 Mirages, got ${mirages.length}`,
);
const mirageIds = uniqueIds('Mirage Manual', mirages);
equal(
  mirages.map((m) => m.id),
  guide.ALL_MIRAGE_IDS,
  'ALL_MIRAGE_IDS parity',
);
equal(
  mirages.filter((m) => m.release === 'Base').map((m) => m.id),
  guide.BASE_MIRAGE_IDS,
  'BASE_MIRAGE_IDS exact 210 parity',
);
equal(
  mirages.filter((m) => m.release === 'Pre-Maxima DLC').map((m) => m.id),
  guide.DLC_MIRAGE_IDS,
  'DLC_MIRAGE_IDS exact 19 parity',
);
equal(
  mirages.filter((m) => m.release === 'Maxima').map((m) => m.id),
  guide.MAXIMA_MIRAGE_IDS,
  'MAXIMA_MIRAGE_IDS exact 18 parity',
);
equal(
  {
    Base: mirages.filter((m) => m.release === 'Base').length,
    'Pre-Maxima DLC': mirages.filter((m) => m.release === 'Pre-Maxima DLC').length,
    Maxima: mirages.filter((m) => m.release === 'Maxima').length,
  },
  { Base: 210, 'Pre-Maxima DLC': 19, Maxima: 18 },
  'MIRAGE_MANUAL release split (210+19+18=247)',
);

const mirageBoards = guide.MIRAGE_BOARDS;
check(
  mirageBoards.length === 142 && mirageBoards.length === guide.ALL_MIRAGE_BOARD_IDS.length,
  `Expected 142 MIRAGE_BOARDS matching ALL_MIRAGE_BOARD_IDS, got ${mirageBoards.length}/${guide.ALL_MIRAGE_BOARD_IDS.length}`,
);
const boardIds = uniqueIds('Mirage Boards', mirageBoards);
const boardById = new Map(mirageBoards.map((b) => [b.id, b]));
equal(
  mirageBoards.map((b) => b.id),
  guide.ALL_MIRAGE_BOARD_IDS,
  'ALL_MIRAGE_BOARD_IDS parity',
);
equal(
  {
    Base: mirageBoards.filter((b) => b.release === 'Base').length,
    'Pre-Maxima DLC': mirageBoards.filter((b) => b.release === 'Pre-Maxima DLC').length,
    Maxima: mirageBoards.filter((b) => b.release === 'Maxima').length,
  },
  { Base: 109, 'Pre-Maxima DLC': 19, Maxima: 14 },
  'MIRAGE_BOARDS release split (109+19+14=142)',
);
const mirageById = new Map(mirages.map((m) => [m.id, m]));
const boardMembershipByMirageId = new Map();
for (const board of mirageBoards) {
  check(
    board.memberIds.length > 0 && board.memberIds.length === board.memberNames.length,
    `Mirage Board ${board.id}: memberIds/memberNames mismatch`,
  );
  for (let mIdx = 0; mIdx < board.memberIds.length; mIdx += 1) {
    const mid = board.memberIds[mIdx];
    const mir = mirageById.get(mid);
    check(Boolean(mir), `Mirage Board ${board.id}: invalid memberId "${mid}"`);
    check(
      mir?.name === board.memberNames[mIdx],
      `Mirage Board ${board.id}: memberNames[${mIdx}] "${board.memberNames[mIdx]}" differs from Mirage "${mir?.name}"`,
    );
    check(
      !boardMembershipByMirageId.has(mid),
      `Mirage ${mid} (${mir?.name}) assigned to multiple boards: ${boardMembershipByMirageId.get(mid)} and ${board.id}`,
    );
    boardMembershipByMirageId.set(mid, board.id);
  }
}
const playableMirages = mirages.filter((m) => !/No Mirage Board/i.test(m.boardLine));
const unplayableMirages = mirages.filter((m) => /No Mirage Board/i.test(m.boardLine));
check(playableMirages.length === 236, `Expected 236 playable Mirages, got ${playableMirages.length}`);
check(
  boardMembershipByMirageId.size === playableMirages.length,
  `Expected exact 1-to-1 disjoint partition of 236 playable Mirages across MIRAGE_BOARDS, got ${boardMembershipByMirageId.size}`,
);
for (const mir of playableMirages) {
  const assignedBoardId = boardMembershipByMirageId.get(mir.id);
  const board = assignedBoardId ? boardById.get(assignedBoardId) : undefined;
  check(
    Boolean(mir.boardId && assignedBoardId && mir.boardId === assignedBoardId && board),
    `Playable Mirage ${mir.id} (${mir.name}): boardId="${mir.boardId}" mismatches board membership="${assignedBoardId}"`,
  );
  check(
    board && mir.boardLine === board.title && mir.masteryLevel === board.masteryLevel,
    `Playable Mirage ${mir.id} (${mir.name}): boardLine/masteryLevel out of sync with ${assignedBoardId}`,
  );
}
for (const boss of unplayableMirages) {
  check(
    !boss.boardId && !boardMembershipByMirageId.has(boss.id),
    `Unplayable Mirage ${boss.id} (${boss.name}) must not belong to any Mirage Board`,
  );
}
// Spot-check canonical in-game Mirage Board groupings (GameFAQs 75694 + FF Wiki)
for (const [label, expectedMemberIds] of [
  ['Fritt 4-form family', ['mir-044', 'mir-045', 'mir-046', 'mir-047']],
  ['Bablizz 4-form family', ['mir-051', 'mir-052', 'mir-053', 'mir-054']],
  ['Zapt 4-form family', ['mir-058', 'mir-059', 'mir-060', 'mir-061']],
  ['Mindflayer/Kraken/Ultros 3-form family', ['mir-177', 'mir-178', 'mir-179']],
  ['Mini Golem standalone', ['mir-037']],
  ['Water Golem standalone', ['mir-038']],
  ['Golem Head standalone', ['mir-039']],
  ['Mordskull standalone', ['mir-082']],
  ['Metalliskull standalone', ['mir-083']],
  ['Right Claw standalone', ['mir-084']],
  ['Left Claw standalone', ['mir-085']],
  ['Sand Worm standalone', ['mir-155']],
  ['Sea Worm standalone', ['mir-156']],
  ['Magna Roader (Purple) standalone', ['mir-185']],
  ['Magna Roader (Yellow) standalone', ['mir-186']],
  ['Magna Roader (Red) standalone', ['mir-187']],
]) {
  const bId = boardMembershipByMirageId.get(expectedMemberIds[0]);
  equal(
    boardById.get(bId)?.memberIds,
    expectedMemberIds,
    `Canonical Mirage Board family: ${label}`,
  );
}
const miragesWithDrops = mirages.filter((m) => Array.isArray(m.drops) && m.drops.length > 0);
check(
  miragesWithDrops.length >= 140,
  `Expected >=140 Mirages with reverse item drops, got ${miragesWithDrops.length}`,
);
for (const roaderId of ['mir-185', 'mir-186', 'mir-187']) {
  const roader = mirages.find((m) => m.id === roaderId);
  check(
    Boolean(roader?.drops?.includes('Haste Stone')),
    `${roaderId} (${roader?.name}) must include Haste Stone from Magna Roader (all)`,
  );
}
check(
  mirages[243]?.name === 'Syldra★' && mirages[243]?.release === 'Maxima',
  'Mirage #244 must be Maxima Syldra★',
);
const VALID_WEAKNESS_TOKEN =
  /^(Fire|Ice|Thunder|Water|Wind|Earth|Light|Dark|Poison|Blind|Blindness|Sleep|Confuse|Confusion|Oblivion|Berserk|Slow|Death|Stun|Doom|None|All Elements)$/i;

for (let i = 0; i < mirages.length; i += 1) {
  const mirage = mirages[i];
  check(
    mirage.manualNumber === i + 1,
    `Mirage ${mirage.id}: expected manualNumber=${i + 1}, got ${mirage.manualNumber}`,
  );
  if (mirage.weaknesses) {
    const tokens = mirage.weaknesses
      .split(/,\s*/)
      .map((t) => t.trim())
      .filter(Boolean);
    check(
      tokens.length > 0 && tokens.every((t) => VALID_WEAKNESS_TOKEN.test(t)),
      `Mirage ${mirage.id} (${mirage.name}): non-weakness text in weaknesses: "${mirage.weaknesses}"`,
    );
  }
  const note = mirage.notes ?? '';
  const openParens = (note.match(/\(/g) ?? []).length;
  const closeParens = (note.match(/\)/g) ?? []).length;
  check(
    !/Nightmare\s+difficulty/i.test(note),
    `Mirage ${mirage.id} (${mirage.name}): leaked "(Nightmare difficulty)" drop fragment in notes`,
  );
  check(
    !/\\\*|\*\*|\*/.test(note),
    `Mirage ${mirage.id} (${mirage.name}): raw markdown asterisk in notes: "${note}"`,
  );
  check(
    openParens === closeParens,
    `Mirage ${mirage.id} (${mirage.name}): unmatched parentheses in notes: "${note}"`,
  );
  check(
    !/\b(CYou|Affritte|transfiged)\b/i.test(note),
    `Mirage ${mirage.id} (${mirage.name}): scraped typo in notes: "${note}"`,
  );
  check(
    /[.!?"”)]$/.test(note.trim()),
    `Mirage ${mirage.id} (${mirage.name}): truncated sentence in notes: "${note}"`,
  );
}

for (const prismBossId of ['mir-241', 'mir-242', 'mir-246']) {
  const boss = mirages.find((m) => m.id === prismBossId);
  check(
    Boolean(boss && !/No Mirage Board/i.test(boss.boardLine) && typeof boss.masteryLevel === 'number'),
    `Hidden Dungeon Prismarium boss ${prismBossId} (${boss?.name}) must have a playable standalone Mirage Board`,
  );
}

// 4. Interventions (45), Miniventures (35), Chest Areas (38 = 253), Murkrifts (19), Secret Areas (17), Switches (20)
const interventions = guide.INTERVENTION_QUESTS;
check(interventions.length === 45, `Expected 45 Interventions, got ${interventions.length}`);
const interventionIds = uniqueIds('Intervention Quests', interventions);
equal(
  interventions.map((q) => q.id),
  guide.ALL_INTERVENTION_IDS,
  'ALL_INTERVENTION_IDS parity',
);
equal(
  {
    Base: interventions.filter((q) => q.release === 'Base').length,
    'Free DLC': interventions.filter((q) => q.release === 'Free DLC').length,
    Maxima: interventions.filter((q) => q.release === 'Maxima').length,
  },
  { Base: 41, 'Free DLC': 1, Maxima: 3 },
  'INTERVENTION_QUESTS release split (41+1+3=45)',
);
check(
  interventions.find((q) => q.id === 'int-27')?.repeatable === false,
  'int-27 (The Sunken Temple’s Secret) must set repeatable: false',
);

const miniventures = guide.MINIVENTURES;
check(miniventures.length === 35, `Expected 35 Miniventures, got ${miniventures.length}`);
const miniventureIds = uniqueIds('Miniventures', miniventures);
equal(
  miniventures.map((m) => m.id),
  guide.ALL_MINIVENTURE_IDS,
  'ALL_MINIVENTURE_IDS parity',
);

const chestAreas = guide.CHEST_AREAS;
check(chestAreas.length === 38, `Expected 38 Chest Areas, got ${chestAreas.length}`);
const chestAreaIds = uniqueIds('Chest Areas', chestAreas);
equal(
  chestAreas.map((c) => c.id),
  guide.ALL_CHEST_AREA_IDS,
  'ALL_CHEST_AREA_IDS parity',
);
let chestSum = 0;
let chestItemsSum = 0;
for (const area of chestAreas) {
  check(
    area.chestCount === guide.CHEST_AREA_COUNTS[area.id],
    `Chest area ${area.id} (${area.area}): chestCount=${area.chestCount} differs from CHEST_AREA_COUNTS=${guide.CHEST_AREA_COUNTS[area.id]}`,
  );
  check(
    Array.isArray(area.chestItems) && area.chestItems.length === area.chestCount,
    `Chest area ${area.id} (${area.area}): expected ${area.chestCount} chestItems entries, got ${area.chestItems?.length}`,
  );
  for (const itemLine of area.chestItems) {
    check(
      typeof itemLine === 'string' && itemLine.includes(':') && itemLine.trim().length >= 8,
      `Chest area ${area.id} (${area.area}): invalid chestItems line "${itemLine}"`,
    );
  }
  chestSum += area.chestCount;
  chestItemsSum += area.chestItems.length;
}
check(
  chestSum === 253 && chestItemsSum === 253 && guide.TOTAL_CHEST_COUNT === 253,
  `Expected exact 253 total chests & chestItems, got ${chestSum}/${chestItemsSum}`,
);
const saronia = chestAreas.find((c) => c.id === 'chest-11');
check(
  saronia?.chestCount === 20 && saronia?.mimicCount === 3,
  `Saronia Docks (chest-11) must have 20 chests and 3 Mimics, got ${saronia?.chestCount}/${saronia?.mimicCount}`,
);
const EXPECTED_PUZZLE_DUNGEON_IDS = [
  'chest-04',
  'chest-06',
  'chest-09',
  'chest-13',
  'chest-16',
  'chest-17',
  'chest-20',
  'chest-21',
  'chest-22',
  'chest-24',
  'chest-28',
  'chest-30',
  'chest-31',
  'chest-32',
];
const actualPuzzleIds = chestAreas
  .filter((c) => Array.isArray(c.puzzleSolution) && c.puzzleSolution.length > 0)
  .map((c) => c.id);
equal(
  actualPuzzleIds,
  EXPECTED_PUZZLE_DUNGEON_IDS,
  '14 route & puzzle dungeons must carry non-empty step-by-step puzzleSolution routes',
);
for (const area of chestAreas) {
  for (const sec of area.puzzleSolution ?? []) {
    check(
      Boolean(sec.heading) && Array.isArray(sec.steps) && sec.steps.length > 0,
      `Chest area ${area.id} (${area.area}): invalid puzzleSolution section "${sec.heading}"`,
    );
  }
}
check(
  !chestAreas.find((c) => c.id === 'chest-28')?.supportRequired?.includes('Zap'),
  'Sunken Temple (chest-28) must not list erroneous Zap supportRequired',
);
check(
  !allSteps.find((s) => s.id === 'vol3-04')?.supportAbilities?.includes('Zap'),
  'Sunken Temple (vol3-04) must not list erroneous Zap supportAbilities',
);

const murkrifts = guide.MURKRIFTS;
check(murkrifts.length === 19, `Expected 19 Murkrifts, got ${murkrifts.length}`);
const murkriftIds = uniqueIds('Murkrifts', murkrifts);
equal(
  murkrifts.map((m) => m.id),
  guide.ALL_MURKRIFT_IDS,
  'ALL_MURKRIFT_IDS parity',
);
equal(
  {
    Dungeon: murkrifts.filter((m) => m.scope === 'Dungeon').length,
    'Airship World Map': murkrifts.filter((m) => m.scope === 'Airship World Map').length,
  },
  { Dungeon: 13, 'Airship World Map': 6 },
  'MURKRIFTS scope split (13 Dungeon + 6 Airship = 19)',
);

const secretAreas = guide.SECRET_AREAS;
check(secretAreas.length === 17, `Expected 17 Secret Areas, got ${secretAreas.length}`);
const secretAreaIds = uniqueIds('Secret Areas', secretAreas);
equal(
  secretAreas.map((s) => s.id),
  guide.ALL_SECRET_AREA_IDS,
  'ALL_SECRET_AREA_IDS parity',
);
const puzzleDungeonIdSet = new Set(EXPECTED_PUZZLE_DUNGEON_IDS);
const chestAreaByName = new Map(chestAreas.map((c) => [c.area, c]));
for (const sec of secretAreas) {
  const parentArea = chestAreaByName.get(sec.dungeon);
  if (!parentArea || !puzzleDungeonIdSet.has(parentArea.id) || typeof sec.chestCount !== 'number') {
    continue;
  }
  const secretChestLines = parentArea.chestItems.filter((line) =>
    /^Secret\b/i.test(line.trim()),
  );
  check(
    secretChestLines.length === sec.chestCount,
    `Secret Area ${sec.id} (${sec.dungeon} — ${sec.secretAreaName}): chestCount=${sec.chestCount} differs from ${secretChestLines.length} Secret-prefixed chestItems in ${parentArea.id}`,
  );
}

const switches = guide.PUZZLE_SWITCHES;
check(switches.length === 20, `Expected 20 Puzzle Switches, got ${switches.length}`);
const switchIds = uniqueIds('Puzzle Switches', switches);
equal(
  switches.map((s) => s.id),
  guide.ALL_PUZZLE_SWITCH_IDS,
  'ALL_PUZZLE_SWITCH_IDS parity',
);
equal(
  {
    Base: switches.filter((s) => s.scope === 'Base').length,
    'Maxima Airship Seal': switches.filter((s) => s.scope === 'Maxima Airship Seal').length,
  },
  { Base: 14, 'Maxima Airship Seal': 6 },
  'PUZZLE_SWITCHES scope split (14 Base + 6 Maxima Seals = 20)',
);

// 5. Champions (20), DLC Medals (3), Coliseum (110), Minigames (5), Achievements (58 = 1,000G)
const champions = guide.CHAMPIONS;
check(champions.length === 20, `Expected 20 Champions, got ${champions.length}`);
const championIds = uniqueIds('Champions', champions);
equal(
  champions.map((c) => c.id),
  guide.ALL_CHAMPION_IDS,
  'ALL_CHAMPION_IDS parity',
);
equal(
  {
    Base: champions.filter((c) => c.hasBaseMedal).length,
    MaximaOnly: champions.filter((c) => !c.hasBaseMedal).length,
  },
  { Base: 14, MaximaOnly: 6 },
  'CHAMPIONS split (14 Base Medals + 6 Maxima-Only Jewels = 20)',
);
const dlcMedalIds = uniqueIds('DLC Medal Notes', guide.DLC_MEDAL_NOTES);
check(guide.DLC_MEDAL_NOTES.length === 3, `Expected 3 DLC_MEDAL_NOTES, got ${guide.DLC_MEDAL_NOTES.length}`);

const coliseum = guide.COLISEUM_BOUTS;
check(coliseum.length === 110, `Expected 110 Coliseum bouts, got ${coliseum.length}`);
const coliseumIds = uniqueIds('Coliseum Bouts', coliseum);
equal(
  coliseum.map((b) => b.id),
  guide.ALL_COLISEUM_IDS,
  'ALL_COLISEUM_IDS parity',
);

const minigames = guide.MINIGAMES;
check(minigames.length === 5, `Expected 5 Minigames, got ${minigames.length}`);
const minigameIds = uniqueIds('Minigames', minigames);

const achievements = guide.WOFF_ACHIEVEMENTS;
check(achievements.length === 58, `Expected 58 Achievements, got ${achievements.length}`);
const achievementIds = uniqueIds('Achievements', achievements);
equal(
  achievements.map((a) => a.id),
  guide.ALL_ACHIEVEMENT_IDS,
  'ALL_ACHIEVEMENT_IDS parity',
);
equal(
  {
    Base: achievements.filter((a) => a.release === 'Base').length,
    Maxima: achievements.filter((a) => a.release === 'Maxima').length,
  },
  { Base: 49, Maxima: 9 },
  'WOFF_ACHIEVEMENTS release split (49 Base + 9 Maxima = 58)',
);
equal(
  {
    Platinum: achievements.filter((a) => a.psGrade === 'Platinum').length,
    Gold: achievements.filter((a) => a.psGrade === 'Gold').length,
    Silver: achievements.filter((a) => a.psGrade === 'Silver').length,
    Bronze: achievements.filter((a) => a.psGrade === 'Bronze').length,
  },
  { Platinum: 1, Gold: 2, Silver: 12, Bronze: 34 },
  'PS4/Vita trophy grade distribution (1/2/12/34 = 49)',
);
const xboxGamerscoreSum = achievements.reduce((sum, a) => sum + a.xboxGamerscore, 0);
check(
  xboxGamerscoreSum === 1000,
  `Expected exact 1,000G Xbox Gamerscore sum, got ${xboxGamerscoreSum}G`,
);
check(
  achievements.find((a) => a.name === 'Speedster')?.xboxGamerscore === 30,
  'Speedster must be 30G on Xbox One',
);

// 6. Lazy Encyclopedia Catalogs (67 Items, 125 Mirajewels [105+20], 94 Ability Seeds, 8 Shops / 300 rows)
const items = guide.WOFF_ITEMS;
check(items.length === 67, `Expected 67 WOFF_ITEMS, got ${items.length}`);
const itemIds = uniqueIds('Items', items);

const mirajewels = guide.MIRAJEWELS;
check(mirajewels.length === 125, `Expected 125 MIRAJEWELS (105 standard + 20 Champion Jewels), got ${mirajewels.length}`);
const jewelIds = uniqueIds('Mirajewels', mirajewels);
check(
  mirajewels.filter((j) => j.category === 'Champion Jewel').length === 20,
  'Expected 20 Champion Jewel entries inside MIRAJEWELS',
);
const mirageByName = new Map(mirages.map((m) => [m.name, m]));
for (const jewel of mirajewels) {
  const boardMatch = jewel.source.match(/Mirage Board:\s*(.+)$/);
  if (!boardMatch) continue;
  for (const boardOwner of boardMatch[1].split(',').map((s) => s.trim())) {
    const owner = mirageByName.get(boardOwner);
    check(
      Boolean(owner && !/No Mirage Board/i.test(owner.boardLine)),
      `Mirajewel ${jewel.id} (${jewel.name}): referenced Mirage Board "${boardOwner}" must exist with a playable Mirage Board in MIRAGE_MANUAL`,
    );
  }
}

const seeds = guide.ABILITY_SEEDS;
check(seeds.length === 94, `Expected 94 ABILITY_SEEDS, got ${seeds.length}`);
const seedIds = uniqueIds('Ability Seeds', seeds);

const shops = guide.WOFF_SHOPS;
check(shops.length === 8, `Expected 8 WOFF_SHOPS, got ${shops.length}`);
const shopIds = uniqueIds('Shops', shops);
const totalShopRows = shops.reduce((sum, s) => sum + s.items.length, 0);
check(totalShopRows === 300, `Expected 300 exact shop stock rows across 8 shops, got ${totalShopRows}`);

// 7. 100% Walkthrough Trackable Cross-Link Coverage Invariant (0 missing, 0 invalid, 0 duplicate terminal links)
const seenInts = new Set();
const seenMinis = new Set();
const seenChests = new Set();
const seenMurks = new Set();
const seenSecs = new Set();
const seenSwitches = new Set();
const seenChamps = new Set();
const seenAchs = new Set();

function trackLinks(stepId, label, ids, validSet, seenSet) {
  for (const id of ids ?? []) {
    check(validSet.has(id), `Step ${stepId}: invalid ${label} "${id}"`);
    check(!seenSet.has(id), `Step ${stepId}: duplicate ${label} "${id}" across walkthrough`);
    seenSet.add(id);
  }
}

for (const step of allSteps) {
  for (const id of step.linkedMirageIds ?? []) {
    check(mirageIds.has(id), `Step ${step.id}: invalid linkedMirageId "${id}"`);
  }
  for (const id of step.linkedColiseumIds ?? []) {
    check(coliseumIds.has(id), `Step ${step.id}: invalid linkedColiseumId "${id}"`);
  }
  for (const id of step.linkedMinigameIds ?? []) {
    check(minigameIds.has(id), `Step ${step.id}: invalid linkedMinigameId "${id}"`);
  }
  trackLinks(step.id, 'linkedInterventionId', step.linkedInterventionIds, interventionIds, seenInts);
  trackLinks(step.id, 'linkedMiniventureId', step.linkedMiniventureIds, miniventureIds, seenMinis);
  trackLinks(step.id, 'linkedChestAreaId', step.linkedChestAreaIds, chestAreaIds, seenChests);
  trackLinks(step.id, 'linkedMurkriftId', step.linkedMurkriftIds, murkriftIds, seenMurks);
  trackLinks(step.id, 'linkedSecretAreaId', step.linkedSecretAreaIds, secretAreaIds, seenSecs);
  trackLinks(step.id, 'linkedSwitchId', step.linkedSwitchIds, switchIds, seenSwitches);
  trackLinks(step.id, 'linkedChampionId', step.linkedChampionIds, championIds, seenChamps);
  trackLinks(step.id, 'linkedAchievementId', step.linkedAchievementIds, achievementIds, seenAchs);
}

for (const [label, validSet, seenSet] of [
  ['Intervention Quests', interventionIds, seenInts],
  ['Miniventures', miniventureIds, seenMinis],
  ['Chest Areas', chestAreaIds, seenChests],
  ['Murkrifts', murkriftIds, seenMurks],
  ['Secret Areas', secretAreaIds, seenSecs],
  ['Puzzle Switches', switchIds, seenSwitches],
  ['Champions', championIds, seenChamps],
  ['Achievements', achievementIds, seenAchs],
]) {
  for (const id of validSet) {
    check(seenSet.has(id), `${label}: "${id}" is missing from STORY_WALKTHROUGH inline links`);
  }
}

// 8. Global ID Uniqueness, Trackable Ceiling (787 <= 1000), Labels, Progress Summary & Firestore Rules Lockstep
const globalIds = new Set();
for (const [label, set] of [
  ['Story Steps', stepIds],
  ['Mirages', mirageIds],
  ['Mirage Boards', boardIds],
  ['Interventions', interventionIds],
  ['Miniventures', miniventureIds],
  ['Chest Areas', chestAreaIds],
  ['Murkrifts', murkriftIds],
  ['Secret Areas', secretAreaIds],
  ['Puzzle Switches', switchIds],
  ['Champions', championIds],
  ['DLC Medals', dlcMedalIds],
  ['Coliseum', coliseumIds],
  ['Minigames', minigameIds],
  ['Items', itemIds],
  ['Mirajewels', jewelIds],
  ['Ability Seeds', seedIds],
  ['Shops', shopIds],
  ['Achievements', achievementIds],
]) {
  for (const id of set) {
    check(!globalIds.has(id), `Global ID collision across catalogs: "${id}" (${label})`);
    globalIds.add(id);
  }
}

check(
  guide.MAX_CHECKED_KEYS === 1000 &&
    guide.ALL_TRACKABLE_IDS.length === 787 &&
    guide.ALL_TRACKABLE_IDS.length <= guide.MAX_CHECKED_KEYS,
  `Expected 787 <= ${guide.MAX_CHECKED_KEYS} (1000) ALL_TRACKABLE_IDS, got ${guide.ALL_TRACKABLE_IDS.length}`,
);

for (const id of guide.ALL_TRACKABLE_IDS) {
  check(guide.isSafeStorageKey(id), `Trackable ID "${id}" fails storage/Firestore key contract`);
  const safeLabel = guide.getProgressLabel(id, true);
  const fullLabel = guide.getProgressLabel(id, false);
  check(safeLabel !== id && fullLabel !== id, `Missing progress label for "${id}"`);
}

const allExceptPlat = Object.fromEntries(
  guide.ALL_TRACKABLE_IDS.filter((id) => id !== guide.PLATINUM_ACHIEVEMENT_ID).map((id) => [id, true]),
);
const allChecked = { ...allExceptPlat, [guide.PLATINUM_ACHIEVEMENT_ID]: true };
for (const plat of ['ps4', 'steam', 'xbox']) {
  const sum = guide.getProgressSummary(allExceptPlat, plat);
  check(
    sum.overallPercent === 100 &&
      sum.chestsOpened === 253 &&
      sum.miragesDone === 247 &&
      sum.baseMiragesDone === 210 &&
      sum.boardsMasteredDone === 142 &&
      sum.coliseumDone === 110 &&
      sum.switchesDone === 20,
    `100% progress summary mismatch on ${plat}: ${JSON.stringify(sum)}`,
  );
}
const swSum = guide.getProgressSummary(allChecked, 'switch');
check(
  swSum.overallDone === 745 &&
    swSum.overallTotal === 745 &&
    swSum.overallPercent === 100 &&
    swSum.chestsOpened === 253,
  `100% progress summary mismatch on switch: ${JSON.stringify(swSum)}`,
);

const firestoreRulesRaw = await fs.readFile(
  fileURLToPath(new URL('../firestore.rules', sourceRoot)),
  'utf8',
);
const keyAtom = guide.SAFE_STORAGE_KEY_PATTERN.source.slice(1, -1);
const expectedJoinedMax = guide.MAX_CHECKED_KEYS * (guide.MAX_KEY_LENGTH + 1);
check(
  firestoreRulesRaw.includes(`joined.matches('^${keyAtom}(,${keyAtom})*$')`) &&
    firestoreRulesRaw.includes(`c.size() <= ${guide.MAX_CHECKED_KEYS}`) &&
    firestoreRulesRaw.includes(`joined.size() <= ${expectedJoinedMax}`),
  'firestore.rules validChecked contract drifted from src/lib/storage.ts',
);

// 9. Zero Forbidden Developer / Audit Jargon Across Data & UI Files
const forbiddenJargon = [
  [/\bVerified\b/i, 'Verified'],
  [/\bTODO\b/, 'TODO'],
  [/\bTBD\b/, 'TBD'],
  [/\bFIXME\b/, 'FIXME'],
  [/\bFirebase\b/i, 'Firebase'],
  [/\bFirestore\b/i, 'Firestore'],
  [/(?<!\.)\bJSON\b/i, 'JSON'],
  [/\bUID\b/, 'UID'],
  [/\bVault\b/i, 'Vault'],
  [/\bLocal\s+Mode\b/i, 'Local Mode'],
];

const dataFiles = (await fs.readdir(dataDir)).filter((f) => f.endsWith('.ts'));
for (const file of dataFiles) {
  if (file === 'progressIds.ts') continue; // pure IDs / comments only
  const raw = await fs.readFile(path.join(dataDir, file), 'utf8');
  for (const [pat, label] of forbiddenJargon) {
    check(!pat.test(raw), `src/data/${file}: contains forbidden jargon "${label}"`);
  }
}

async function collectTsxFiles(dir) {
  const out = [];
  try {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...(await collectTsxFiles(fullPath)));
      } else if (entry.name.endsWith('.tsx')) {
        out.push(fullPath);
      }
    }
  } catch {
    // components dir not created yet
  }
  return out;
}

const componentFiles = await collectTsxFiles(fileURLToPath(new URL('./components/', sourceRoot)));
for (const fullPath of componentFiles) {
  const rel = path.relative(fileURLToPath(sourceRoot), fullPath).replace(/\\/g, '/');
  const raw = await fs.readFile(fullPath, 'utf8');
  for (const [pat, label] of forbiddenJargon) {
    check(!pat.test(raw), `src/${rel}: contains forbidden jargon "${label}"`);
  }
}

finish(
  `${volumes.length} volumes, ${allSteps.length} steps, ${mirages.length} mirages (210/19/18; ${miragesWithDrops.length} with drops), ${mirageBoards.length} boards (109/19/14; 236/236 disjoint), ${interventions.length} interventions (41/1/3), ${miniventures.length} miniventures, ${chestAreas.length} chest areas (${chestSum} exact chest items; Saronia=20), ${murkrifts.length} murkrifts, ${secretAreas.length} secret areas, ${switches.length} switches (14/6), ${champions.length} champions (14/6), ${coliseum.length} coliseum bouts, ${minigames.length} minigames, ${items.length} items, ${mirajewels.length} mirajewels (105+20), ${seeds.length} seeds, ${shops.length} shops (${totalShopRows} rows), ${achievements.length} achievements (${xboxGamerscoreSum}G), ${guide.ALL_TRACKABLE_IDS.length}/${guide.MAX_CHECKED_KEYS} trackables (100% linked)`,
);
