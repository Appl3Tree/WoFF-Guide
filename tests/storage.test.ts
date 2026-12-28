import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  ALL_ACHIEVEMENT_IDS,
  ALL_CHAMPION_IDS,
  ALL_CHEST_AREA_IDS,
  ALL_COLISEUM_IDS,
  ALL_INTERVENTION_IDS,
  ALL_MINIVENTURE_IDS,
  ALL_MIRAGE_BOARD_IDS,
  ALL_MIRAGE_IDS,
  ALL_MURKRIFT_IDS,
  ALL_PUZZLE_SWITCH_IDS,
  ALL_SECRET_AREA_IDS,
  ALL_STORY_STEP_IDS,
  ALL_TRACKABLE_IDS,
  BASE_ACHIEVEMENT_IDS,
  BASE_CHAMPION_IDS,
  BASE_INTERVENTION_IDS,
  BASE_MIRAGE_IDS,
  BASE_PUZZLE_SWITCH_IDS,
  CHEST_AREA_COUNTS,
  CORE_BASE_ACHIEVEMENT_IDS,
  CORE_XBOX_ACHIEVEMENT_IDS,
  DLC_MIRAGE_IDS,
  getProgressSummary,
  MAXIMA_AIRSHIP_SEAL_IDS,
  MAXIMA_CHAMPION_IDS,
  MAXIMA_EXTRA_ACHIEVEMENT_IDS,
  MAXIMA_INTERVENTION_IDS,
  MAXIMA_MIRAGE_IDS,
  MIRAGE_BOARD_TARGET,
  PLATINUM_ACHIEVEMENT_ID,
  TOTAL_CHEST_COUNT,
} from '../src/data/progressIds';
import { resolveMiragesFromItemDrops } from '../src/components/views/mirageBoardLookup';
import { getFirebaseServices } from '../src/lib/firebase';
import { firebaseAuthOrigin } from '../src/lib/firebaseAuthDomain';
import {
  firebaseEnabled,
  GUIDE_SLUG as FIREBASE_GUIDE_SLUG,
} from '../src/lib/firebaseConfig';
import { cleanSpoilerText, redactSpoilers, safeTitle } from '../src/lib/spoiler';
import {
  AUTH_HINT_KEY,
  buildSyncConflict,
  createDefaultState,
  EXPORT_FORMAT_ID,
  getLocalStorageKey,
  GUIDE_SLUG,
  hashPersistedState,
  hasMeaningfulProgress,
  isSafeStorageKey,
  isSameProgress,
  isValidNoteKey,
  isValidTrackableId,
  LOCAL_STORAGE_KEY,
  MAX_CHECKED_KEYS,
  MAX_IMPORT_BYTES,
  MAX_KEY_LENGTH,
  MAX_NOTE_KEYS,
  MAX_NOTE_LENGTH,
  MAX_REVIEWED_WATCHPOINTS,
  mergeStates,
  parseAndValidateBackupJson,
  parsePersistedState,
  parseRouteBookmark,
  SAFE_STORAGE_KEY_PATTERN,
  sanitizeCheckedMap,
  sanitizePreferences,
  SCHEMA_VERSION,
  serializeBackupJson,
  THEME_MIRROR_KEY,
  toCloudPreferences,
  VALID_NOTE_KEYS,
  VALID_WATCHPOINT_IDS,
} from '../src/lib/storage';

const JARGON_PATTERN =
  /firebase|firestore|localstorage|\bjson\b|\buid\b|verified|vault|local mode/i;

describe('WoFF storage, progressIds, sync conflict merge, backup validation, and spoiler redaction', () => {
  it('uses woff storage keys and defaults to Sunlit Storybook light theme, Spoiler-Safe ON, PS4, and Volume 1', () => {
    expect(GUIDE_SLUG).toBe('woff');
    expect(SCHEMA_VERSION).toBe(2);
    expect(MAX_CHECKED_KEYS).toBe(1000);
    expect(VALID_NOTE_KEYS.length).toBe(12);
    expect(MAX_NOTE_KEYS).toBe(12);
    expect(LOCAL_STORAGE_KEY).toBe('woffGuide.state.v2');
    expect(THEME_MIRROR_KEY).toBe('woffGuide.theme');
    expect(AUTH_HINT_KEY).toBe('woffGuide.authHint');
    expect(EXPORT_FORMAT_ID).toBe('ff-perfect-guide-backup-v2');
    expect(getLocalStorageKey(null)).toBe('woffGuide.state.v2:guest');
    expect(getLocalStorageKey('abc')).toBe('woffGuide.state.v2:uid:abc');

    const s = createDefaultState();
    expect(s.schemaVersion).toBe(2);
    expect(s.guideSlug).toBe('woff');
    expect(s.preferences).toEqual({
      spoilerSafe: true,
      theme: 'light',
      platform: 'ps4',
      reviewedWatchpoints: [],
      activeVolume: 1,
      routeBookmark: '',
      hideCompleted: false,
      activeScopes: ['base', 'maxima', 'dlc', 'postgame', 'watchpoint', 'platform-specific'],
    });
  });

  it('maintains zero imports in progressIds.ts, exact 787 trackable IDs, exact 253 chests, and platform-aware denominators', () => {
    const progressSource = fs.readFileSync(
      new URL('../src/data/progressIds.ts', import.meta.url),
      'utf8',
    );
    expect(progressSource).not.toMatch(/^\s*import\s+/m);

    expect(ALL_STORY_STEP_IDS).toHaveLength(36);
    expect(ALL_INTERVENTION_IDS).toHaveLength(45);
    expect(BASE_INTERVENTION_IDS).toHaveLength(41);
    expect(MAXIMA_INTERVENTION_IDS).toHaveLength(3);
    expect(ALL_MINIVENTURE_IDS).toHaveLength(35);
    expect(ALL_CHEST_AREA_IDS).toHaveLength(38);
    expect(ALL_MURKRIFT_IDS).toHaveLength(19);
    expect(ALL_SECRET_AREA_IDS).toHaveLength(17);
    expect(ALL_PUZZLE_SWITCH_IDS).toHaveLength(20);
    expect(BASE_PUZZLE_SWITCH_IDS).toHaveLength(14);
    expect(MAXIMA_AIRSHIP_SEAL_IDS).toHaveLength(6);
    expect(ALL_CHAMPION_IDS).toHaveLength(20);
    expect(BASE_CHAMPION_IDS).toHaveLength(14);
    expect(MAXIMA_CHAMPION_IDS).toHaveLength(6);
    expect(ALL_COLISEUM_IDS).toHaveLength(110);
    expect(ALL_MIRAGE_IDS).toHaveLength(247);
    expect(BASE_MIRAGE_IDS).toHaveLength(210);
    expect(DLC_MIRAGE_IDS).toHaveLength(19);
    expect(MAXIMA_MIRAGE_IDS).toHaveLength(18);
    expect(ALL_MIRAGE_BOARD_IDS).toHaveLength(142);
    expect(MIRAGE_BOARD_TARGET).toBe(100);
    expect(ALL_ACHIEVEMENT_IDS).toHaveLength(58);
    expect(BASE_ACHIEVEMENT_IDS).toHaveLength(49);
    expect(MAXIMA_EXTRA_ACHIEVEMENT_IDS).toHaveLength(9);
    expect(CORE_BASE_ACHIEVEMENT_IDS).toHaveLength(48);
    expect(CORE_XBOX_ACHIEVEMENT_IDS).toHaveLength(57);
    expect(PLATINUM_ACHIEVEMENT_ID).toBe('ach-01');

    expect(ALL_TRACKABLE_IDS).toHaveLength(787);
    expect(ALL_TRACKABLE_IDS.length).toBeLessThanOrEqual(MAX_CHECKED_KEYS);
    expect(new Set(ALL_TRACKABLE_IDS).size).toBe(787);
    for (const id of ALL_TRACKABLE_IDS) {
      expect(isSafeStorageKey(id), `unsafe trackable id "${id}"`).toBe(true);
    }

    // Exact 253 chest sum across all 38 regions
    const chestSum = ALL_CHEST_AREA_IDS.reduce(
      (sum, id) => sum + (CHEST_AREA_COUNTS[id] ?? 0),
      0,
    );
    expect(chestSum).toBe(253);
    expect(TOTAL_CHEST_COUNT).toBe(253);
    expect(CHEST_AREA_COUNTS['chest-11']).toBe(20); // Saronia Docks exact = 20

    // Empty progress checks per platform (boards contribute 100-goal toward overallTotal)
    const ps4Empty = getProgressSummary({}, 'ps4');
    expect(ps4Empty.achievementsTotal).toBe(48);
    expect(ps4Empty.allAchievementsTotal).toBe(49);
    expect(ps4Empty.miragesTotal).toBe(247);
    expect(ps4Empty.baseMiragesTotal).toBe(210);
    expect(ps4Empty.boardsGoalTarget).toBe(100);
    expect(ps4Empty.boardsTotal).toBe(142);
    expect(ps4Empty.coliseumTotal).toBe(110);
    expect(ps4Empty.switchesTotal).toBe(20);
    expect(ps4Empty.sealsTotal).toBe(6);
    expect(ps4Empty.overallTotal).toBe(735);
    expect(ps4Empty.chestsTotal).toBe(253);

    const steamEmpty = getProgressSummary({}, 'steam');
    expect(steamEmpty.achievementsTotal).toBe(48);
    expect(steamEmpty.allAchievementsTotal).toBe(49);
    expect(steamEmpty.overallTotal).toBe(735);

    const xboxEmpty = getProgressSummary({}, 'xbox');
    expect(xboxEmpty.achievementsTotal).toBe(57);
    expect(xboxEmpty.allAchievementsTotal).toBe(58);
    expect(xboxEmpty.overallTotal).toBe(744);

    const switchEmpty = getProgressSummary({}, 'switch');
    expect(switchEmpty.achievementsTotal).toBe(58);
    expect(switchEmpty.allAchievementsTotal).toBe(58);
    expect(switchEmpty.overallTotal).toBe(745);

    // Mastering ANY 100 boards + all other non-Platinum items hits 100% on ps4/steam/xbox
    const hundredBoardsComplete: Record<string, true> = {};
    for (const id of ALL_TRACKABLE_IDS) {
      if (id === PLATINUM_ACHIEVEMENT_ID) continue;
      if (id.startsWith('board-') && Number(id.slice(6)) > MIRAGE_BOARD_TARGET) continue;
      hundredBoardsComplete[id] = true;
    }
    const ps4Goal = getProgressSummary(hundredBoardsComplete, 'ps4');
    expect(ps4Goal.boardsMasteredDone).toBe(100);
    expect(ps4Goal.boardsPercent).toBe(100);
    expect(ps4Goal.overallDone).toBe(735);
    expect(ps4Goal.overallPercent).toBe(100);

    // Completing all 787 items (except Platinum) caps board contribution at 100/100 cleanly
    const allExceptPlat: Record<string, true> = {};
    for (const id of ALL_TRACKABLE_IDS) {
      if (id !== PLATINUM_ACHIEVEMENT_ID) allExceptPlat[id] = true;
    }
    expect(getProgressSummary(allExceptPlat, 'ps4').overallPercent).toBe(100);
    expect(getProgressSummary(allExceptPlat, 'steam').overallPercent).toBe(100);
    expect(getProgressSummary(allExceptPlat, 'xbox').overallPercent).toBe(100);
    expect(getProgressSummary(allExceptPlat, 'xbox').chestsOpened).toBe(253);
    expect(getProgressSummary(allExceptPlat, 'xbox').boardsMasteredDone).toBe(142);
    expect(getProgressSummary(allExceptPlat, 'switch').overallDone).toBe(744);
    expect(getProgressSummary(allExceptPlat, 'switch').overallPercent).toBe(99);

    const allChecked: Record<string, true> = { ...allExceptPlat, [PLATINUM_ACHIEVEMENT_ID]: true };
    const switchFull = getProgressSummary(allChecked, 'switch');
    expect(switchFull.overallDone).toBe(745);
    expect(switchFull.overallPercent).toBe(100);
    expect(switchFull.platinumDone).toBe(true);
  });

  it('sanitizes activeVolume (1..5, default 1), routeBookmark regex, and cloud preferences round-trip', () => {
    expect(sanitizePreferences({ activeVolume: 1 }).activeVolume).toBe(1);
    expect(sanitizePreferences({ activeVolume: 3 }).activeVolume).toBe(3);
    expect(sanitizePreferences({ activeVolume: 5 }).activeVolume).toBe(5);
    for (const invalidVol of [0, -1, 6, 1.5, Number.NaN, '3', null]) {
      expect(sanitizePreferences({ activeVolume: invalidVol }).activeVolume).toBe(1);
    }

    for (const valid of [
      'vol-1:vol1-01',
      'vol-2:dragon-scars-start',
      'vol-4:operation-salvation-gate',
      'vol-5:maxima-hidden-dungeon',
      `vol-5:${'a'.repeat(80)}`,
    ]) {
      const parsed = parsePersistedState({ preferences: { routeBookmark: valid } });
      expect(parsed.preferences.routeBookmark).toBe(valid);
      expect(parseRouteBookmark(valid)).not.toBeNull();
    }

    expect(parseRouteBookmark('vol-1:vol1-01')).toEqual({
      volume: 1,
      stepId: 'vol1-01',
    });
    expect(parseRouteBookmark('vol-5:maxima-hidden-dungeon')).toEqual({
      volume: 5,
      stepId: 'maxima-hidden-dungeon',
    });

    for (const invalid of [
      '',
      'vol-0:prologue',
      'vol-6:invalid-vol',
      'vol--1:neg',
      'vol-01:leading-zero',
      'vol-1:../traversal',
      'vol-1:UPPERCASE',
      `vol-1:${'a'.repeat(81)}`,
      'act-1:wrong-prefix',
    ]) {
      expect(
        parsePersistedState({ preferences: { routeBookmark: invalid } }).preferences.routeBookmark,
      ).toBe('');
      expect(parseRouteBookmark(invalid)).toBeNull();
    }

    // Empty routeBookmark is omitted from Firestore payload so rules regex never rejects ''
    const defaultState = createDefaultState();
    const cloudEmpty = toCloudPreferences(defaultState.preferences);
    expect(cloudEmpty).not.toHaveProperty('routeBookmark');
    expect(hashPersistedState(parsePersistedState({ preferences: cloudEmpty }))).toBe(
      hashPersistedState(defaultState),
    );

    const bookmarkedState = parsePersistedState({
      preferences: { routeBookmark: 'vol-4:vol4-06' },
    });
    const cloudBookmarked = toCloudPreferences(bookmarkedState.preferences);
    expect(cloudBookmarked.routeBookmark).toBe('vol-4:vol4-06');
    expect(hashPersistedState(parsePersistedState({ preferences: cloudBookmarked }))).toBe(
      hashPersistedState(bookmarkedState),
    );
  });

  it('hashes deterministically and merges sync conflicts without dropping notes or watchpoints', () => {
    const local = parsePersistedState({
      checked: { 'chest-11': true, 'int-19': true },
      notes: { 'vol-4': 'Clear all 41 base interventions before telling Serafie Yes' },
      preferences: { reviewedWatchpoints: ['wp-41-interventions-before-true-boss'] },
    });
    const cloud = parsePersistedState({
      checked: { 'chest-11': true, 'int-27': true },
      notes: {
        'vol-4': 'Win Sandstalker in Figaro with 0 unit deaths for Maduin Memento',
        'chests-notes': 'Open all 3 chests in Secret Quacheon on first clear',
      },
      preferences: { reviewedWatchpoints: ['wp-sunken-temple-3-chests'] },
    });
    expect(isSameProgress(local, cloud)).toBe(false);
    expect(hashPersistedState(local)).not.toBe(hashPersistedState(cloud));

    const conflict = buildSyncConflict(local, cloud);
    expect(conflict.addedLocalIds).toEqual(['int-19']);
    expect(conflict.addedCloudIds).toEqual(['int-27']);
    expect(conflict.differingNoteKeys).toEqual(['chests-notes', 'vol-4']);
    expect(conflict.differingWatchpointIds).toEqual([
      'wp-41-interventions-before-true-boss',
      'wp-sunken-temple-3-chests',
    ]);

    const merged = mergeStates(local, cloud);
    expect(merged.schemaVersion).toBe(2);
    expect(merged.guideSlug).toBe('woff');
    expect(Object.keys(merged.checked).sort()).toEqual(['chest-11', 'int-19', 'int-27']);
    expect(merged.notes['vol-4']).toContain('41 base interventions');
    expect(merged.notes['vol-4']).toContain(
      '[Cloud]: Win Sandstalker in Figaro with 0 unit deaths for Maduin Memento',
    );
    expect(merged.notes['chests-notes']).toBe(
      'Open all 3 chests in Secret Quacheon on first clear',
    );
    expect(merged.preferences.reviewedWatchpoints).toEqual([
      'wp-41-interventions-before-true-boss',
      'wp-sunken-temple-3-chests',
    ]);
  });

  it('drops unknown note keys safely while keeping all 12 allowlisted scratchpad keys', () => {
    for (const validKey of [
      'hub-notes',
      'walkthrough-notes',
      'mirages-notes',
      'quests-notes',
      'chests-notes',
      'arena-notes',
      'items-notes',
      'vol-1',
      'vol-2',
      'vol-3',
      'vol-4',
      'postgame-notes',
    ]) {
      expect(isValidNoteKey(validKey)).toBe(true);
    }
    for (const invalidKey of ['global', 'vol-0', 'vol-5', 'act-1-notes', 'unknown-notes']) {
      expect(isValidNoteKey(invalidKey)).toBe(false);
    }

    const parsed = parsePersistedState({
      notes: {
        'vol-1': 'Keep Jiant form in Cornelia for elevated chest',
        'mirages-notes': 'Silver Stars count for 100 boards',
        'unknown-scratchpad': 'Should be dropped',
        'vol-5': 'Use postgame-notes instead',
        global: 'Legacy key dropped',
      },
    });
    expect(parsed.notes).toEqual({
      'vol-1': 'Keep Jiant form in Cornelia for elevated chest',
      'mirages-notes': 'Silver Stars count for 100 boards',
    });

    const imported = parseAndValidateBackupJson(
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['chest-11'],
        notes: {
          'mirages-notes': 'Valid note',
          'legacy-unknown-key': 'Dropped safely on import',
        },
      }),
      GUIDE_SLUG,
    );
    expect(imported.notes).toEqual({ 'mirages-notes': 'Valid note' });
  });

  it('preserves both long conflicting notes proportionally and avoids splitting surrogate pairs', () => {
    const merged = mergeStates(
      parsePersistedState({ notes: { 'vol-1': 'A'.repeat(MAX_NOTE_LENGTH) } }),
      parsePersistedState({ notes: { 'vol-1': 'B'.repeat(MAX_NOTE_LENGTH) } }),
    );
    expect(merged.notes['vol-1']!.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    expect(merged.notes['vol-1']).toContain('AAA');
    expect(merged.notes['vol-1']).toContain('[Cloud]: BBB');

    const emojiMerged = mergeStates(
      parsePersistedState({ notes: { 'postgame-notes': '✨'.repeat(1500) } }),
      parsePersistedState({ notes: { 'postgame-notes': '💎'.repeat(1500) } }),
    );
    const val = emojiMerged.notes['postgame-notes']!;
    expect(val.length).toBeLessThanOrEqual(MAX_NOTE_LENGTH);
    for (let i = 0; i < val.length; i += 1) {
      const code = val.charCodeAt(i);
      if (code >= 0xd800 && code <= 0xdbff) {
        const next = val.charCodeAt(i + 1);
        expect(next >= 0xdc00 && next <= 0xdfff).toBe(true);
      }
    }
  });

  it('round-trips valid backups and refuses oversize imports, wrong slug, bad counts, and never leaks untrusted keys or jargon', () => {
    const state = parsePersistedState({
      checked: { 'chest-11': true, 'champ-18': true },
      notes: { 'arena-notes': 'Noctis fishing: hit 10,000+ pts to hook Leviathan -> 20,000+ final' },
      preferences: {
        spoilerSafe: false,
        theme: 'dark',
        platform: 'xbox',
        reviewedWatchpoints: ['wp-sunken-temple-3-chests', 'wp-99-mirajewel-cap'],
        activeVolume: 5,
        routeBookmark: 'vol-5:vol5-04',
      },
    });
    const payload = serializeBackupJson(state, GUIDE_SLUG);
    expect(parseAndValidateBackupJson(payload, GUIDE_SLUG)).toEqual(state);

    const errorPayloads: readonly [string, string][] = [
      ['', 'empty'],
      ['x'.repeat(MAX_IMPORT_BYTES + 1), 'char fast-path oversize'],
      ['界'.repeat(400_000), 'utf-8 byte oversize'],
      ['{not-valid', 'malformed'],
      ['[]', 'non-object root'],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: 'secret-other-guide-999',
          schemaVersion: 2,
          checked: [],
        }),
        'wrong slug',
      ],
      [
        JSON.stringify({
          format: 'unknown-format-xyz',
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
        }),
        'wrong format',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 99,
          checked: [],
        }),
        'wrong schema version',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: Array.from({ length: MAX_CHECKED_KEYS + 1 }, (_, i) => `item-${i}`),
        }),
        'too many checked items',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
          notes: Object.fromEntries(
            Array.from({ length: MAX_NOTE_KEYS + 1 }, (_, i) => [`note-${i}`, 'hi']),
          ),
        }),
        'too many notes',
      ],
      [
        JSON.stringify({
          format: EXPORT_FORMAT_ID,
          guideSlug: GUIDE_SLUG,
          schemaVersion: 2,
          checked: [],
          notes: { 'secret-note-key-xyz': 'a'.repeat(MAX_NOTE_LENGTH + 1) },
        }),
        'oversize note',
      ],
    ];

    for (const [badInput, label] of errorPayloads) {
      let caught: Error | null = null;
      try {
        parseAndValidateBackupJson(badInput, GUIDE_SLUG);
      } catch (err) {
        caught = err as Error;
      }
      expect(caught, `expected error for ${label}`).toBeInstanceOf(Error);
      expect(caught!.message).not.toMatch(JARGON_PATTERN);
      expect(caught!.message).not.toContain('secret-note-key-xyz');
      expect(caught!.message).not.toContain('secret-other-guide-999');
      expect(caught!.message).not.toContain('unknown-format-xyz');
    }
  });

  it('rejects prototype keys, BiDi/control chars, polluted objects, and stays 1:1 in lockstep with firestore.rules', () => {
    expect(isSafeStorageKey('Constructor')).toBe(false);
    expect(isSafeStorageKey('PROTOTYPE')).toBe(false);
    expect(isSafeStorageKey('__PROTO__')).toBe(false);
    expect(isSafeStorageKey('__proto__')).toBe(false);
    expect(isSafeStorageKey('toString')).toBe(false);
    expect(isSafeStorageKey('TOSTRING')).toBe(false);
    expect(isSafeStorageKey('hasOwnProperty')).toBe(false);
    expect(isSafeStorageKey('__custom__')).toBe(false);
    expect(MAX_KEY_LENGTH).toBe(32);
    expect(isSafeStorageKey('chest-11')).toBe(true);
    expect(isSafeStorageKey('vol_4_step')).toBe(true);
    expect(isSafeStorageKey('a'.repeat(32))).toBe(true);

    for (const unsafeKey of [
      'A',
      'Chest-01',
      'INT-01',
      'a'.repeat(33),
      'chest-\u202E01',
      'note\u2066bad',
      'vol-1\u200E',
      'chest-01\x00',
      'chest-01\nline2',
      'chest-01\tbad',
      'chest 01',
      '../traversal',
      'chest.01',
      '-leading-dash',
      '_leading_underscore',
      'a'.repeat(161),
    ]) {
      expect(isSafeStorageKey(unsafeKey), `expected "${unsafeKey}" to be rejected`).toBe(false);
    }

    const key32 = 'k'.repeat(32);
    const key33 = 'k'.repeat(33);
    expect(isValidTrackableId('int-01')).toBe(true);
    expect(isValidTrackableId(key32)).toBe(false);
    expect(
      sanitizeCheckedMap({
        'int-01': true,
        [key32]: true,
        'Int-01': true,
        [key33]: true,
      }),
    ).toEqual({ 'int-01': true });

    // Crafted backup with 450 unknown syntax-valid IDs cannot poison or lock out the checklist
    const craftedUnknownBackup = parseAndValidateBackupJson(
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [
          'int-01',
          key32,
          ...Array.from({ length: MAX_CHECKED_KEYS - 2 }, (_, i) => `bogus-${i + 1}`),
        ],
      }),
      GUIDE_SLUG,
    );
    expect(craftedUnknownBackup.checked).toEqual({ 'int-01': true });

    for (const badChecked of [['Int-01'], { 'Int-01': true }, [key33], { [key33]: true }]) {
      expect(() =>
        parseAndValidateBackupJson(
          JSON.stringify({
            format: EXPORT_FORMAT_ID,
            guideSlug: GUIDE_SLUG,
            schemaVersion: 2,
            checked: badChecked,
          }),
          GUIDE_SLUG,
        ),
      ).toThrow(/invalid item entries/i);
    }

    // Lockstep parity check against firestore.rules
    const rulesText = fs.readFileSync(new URL('../firestore.rules', import.meta.url), 'utf8');
    const atom = SAFE_STORAGE_KEY_PATTERN.source.slice(1, -1);
    expect(rulesText).toContain('match /users/{userId}/guides/woff');
    expect(rulesText).toContain("data.guideSlug == 'woff'");
    expect(rulesText).toContain('data.schemaVersion == 2');
    expect(rulesText).toContain(`joined.matches('^${atom}(,${atom})*$')`);
    expect(rulesText).toContain(`c.size() <= ${MAX_CHECKED_KEYS}`);
    expect(rulesText).toContain(
      `joined.size() <= ${MAX_CHECKED_KEYS * (MAX_KEY_LENGTH + 1)}`,
    );
    expect(rulesText).toContain(`n.size() <= ${VALID_NOTE_KEYS.length}`);
    for (const noteKey of VALID_NOTE_KEYS) {
      expect(rulesText).toContain(`'${noteKey}'`);
      expect(rulesText).toContain(`validNote(n, '${noteKey}')`);
    }
    for (const wpId of VALID_WATCHPOINT_IDS) {
      expect(rulesText).toContain(`'${wpId}'`);
    }

    const pollutedPayloads = [
      `{"__proto__":{"polluted":1},"format":"${EXPORT_FORMAT_ID}","guideSlug":"woff","schemaVersion":2,"checked":[]}`,
      `{"Constructor":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"woff","schemaVersion":2,"checked":[]}`,
      `{"__PROTO__":{},"format":"${EXPORT_FORMAT_ID}","guideSlug":"woff","schemaVersion":2,"checked":[]}`,
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['chest-\u202E01'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['Constructor'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: ['toString'],
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        notes: { PROTOTYPE: 'bad' },
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        notes: { 'vol-1\x07': 'control-char key' },
      }),
      JSON.stringify({
        format: EXPORT_FORMAT_ID,
        guideSlug: GUIDE_SLUG,
        schemaVersion: 2,
        checked: [],
        preferences: ['not', 'a', 'record'],
      }),
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"woff","schemaVersion":2,"checked":[],"preferences":{"__proto__":{"polluted":true}}}`,
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"woff","schemaVersion":2,"checked":[],"preferences":{"Constructor":{}}}`,
      `{"format":"${EXPORT_FORMAT_ID}","guideSlug":"woff","schemaVersion":2,"checked":[],"preferences":{"__PROTO__":{}}}`,
    ];

    for (const raw of pollutedPayloads) {
      let caught: Error | null = null;
      try {
        parseAndValidateBackupJson(raw, GUIDE_SLUG);
      } catch (err) {
        caught = err as Error;
      }
      expect(caught).toBeInstanceOf(Error);
      expect(caught!.message).not.toMatch(/__proto__|constructor|prototype/i);
      expect(caught!.message).not.toMatch(JARGON_PATTERN);
    }
  });

  it('enforces the 8 allowed reviewedWatchpoints, platform allowlist, and 3-way merge of checked, notes, watchpoints, platform, and bookmark', () => {
    expect(VALID_WATCHPOINT_IDS.length).toBe(MAX_REVIEWED_WATCHPOINTS);
    const allWatchpoints = sanitizePreferences({
      reviewedWatchpoints: [
        ...VALID_WATCHPOINT_IDS,
        'wp-sunken-temple-3-chests',
        'unknown-watchpoint',
      ],
    });
    expect(allWatchpoints.reviewedWatchpoints).toEqual([...VALID_WATCHPOINT_IDS]);

    const reviewedOnly = parsePersistedState({
      preferences: {
        platform: 'switch',
        reviewedWatchpoints: [
          'wp-99-mirajewel-cap',
          'wp-sunken-temple-3-chests',
          'wp-sunken-temple-3-chests',
        ],
      },
    });
    expect(reviewedOnly.preferences.platform).toBe('switch');
    expect(reviewedOnly.preferences.reviewedWatchpoints).toEqual([
      'wp-99-mirajewel-cap',
      'wp-sunken-temple-3-chests',
    ]);
    expect(hasMeaningfulProgress(reviewedOnly)).toBe(true);
    expect(hasMeaningfulProgress(createDefaultState())).toBe(false);

    const sanitized = parsePersistedState({
      preferences: {
        platform: 'ps5',
        reviewedWatchpoints: ['__proto__', 'Constructor', 'toString', 'not-a-real-watchpoint'],
      },
    });
    expect(sanitized.preferences.platform).toBe('ps4');
    expect(sanitized.preferences.reviewedWatchpoints).toEqual([]);

    const base = parsePersistedState({
      checked: { 'chest-11': true, 'int-19': true },
      notes: { 'vol-1': 'Base note', 'vol-2': 'Keep or delete' },
      preferences: {
        platform: 'ps4',
        routeBookmark: 'vol-2:vol2-03',
        reviewedWatchpoints: [
          'wp-sunken-temple-3-chests',
          'wp-sandstalker-maduin',
          'wp-99-mirajewel-cap',
        ],
      },
    });
    const deviceA = parsePersistedState({
      checked: { 'chest-11': true, 'int-27': true },
      notes: { 'vol-1': 'Base note' },
      preferences: {
        platform: 'ps4',
        routeBookmark: 'vol-2:vol2-03',
        reviewedWatchpoints: [
          'wp-sunken-temple-3-chests',
          'wp-99-mirajewel-cap',
          'wp-silver-star-100-boards',
        ],
      },
    });
    const deviceB = parsePersistedState({
      checked: { 'chest-11': true, 'int-19': true, 'champ-18': true },
      notes: { 'vol-1': 'Updated on B', 'vol-2': 'Keep or delete' },
      preferences: {
        platform: 'xbox',
        routeBookmark: 'vol-5:vol5-02',
        reviewedWatchpoints: [
          'wp-sunken-temple-3-chests',
          'wp-sandstalker-maduin',
          'wp-unstacked-lann-quacho',
        ],
      },
    });

    const merged3Way = mergeStates(deviceA, deviceB, base);
    expect(Object.keys(merged3Way.checked).sort()).toEqual(['champ-18', 'chest-11', 'int-27']);
    expect(merged3Way.notes).toEqual({ 'vol-1': 'Updated on B' });
    expect(merged3Way.preferences.platform).toBe('xbox');
    expect(merged3Way.preferences.routeBookmark).toBe('vol-5:vol5-02');
    expect(merged3Way.preferences.reviewedWatchpoints).toEqual([
      'wp-silver-star-100-boards',
      'wp-sunken-temple-3-chests',
      'wp-unstacked-lann-quacho',
    ]);
  });

  it('validates Firebase auth hostnames in firebaseAuthOrigin', () => {
    expect(firebaseAuthOrigin('ff-guides.firebaseapp.com')).toBe(
      'https://ff-guides.firebaseapp.com',
    );
    expect(firebaseAuthOrigin('  Auth.Example.XN--P1AI  ')).toBe(
      'https://auth.example.xn--p1ai',
    );
    for (const bad of [
      '',
      'localhost',
      '127.0.0.1',
      'auth.example.123',
      'https://ff-guides.firebaseapp.com',
      'ff-guides.firebaseapp.com/path',
      'ff-guides.firebaseapp.com:443',
      '-bad.firebaseapp.com',
      `${'a'.repeat(250)}.com`,
    ]) {
      expect(firebaseAuthOrigin(bad)).toBeNull();
    }
  });

  it('redacts WoFF late-game spoilers cleanly while keeping Serafie, Tama, Nine Wood Hills, Castle Exnine, and mechanics intact', () => {
    const sample =
      "After the Cogna Invasion, Hauyn guides the twins past Segwarides (the Knight in the Golden Mask), Pellinore, and Exnine Bahamut (Brandelis). Postscript reveals Tamamohimé (Tamamohime's Memento) and Diva Serafie, while Maxima adds The Immortal Dark Dragon, Enna Kros (Enna Kros's Challenge from a God), Enhanced Brandelis, and Nine Wood Hills' true nature. Safe terms: Serafie in Nine Wood Hills, Tama, Castle Exnine, Bahamut★, Sunken Temple's 3 chests, Treasure Tracker, and Silver Star boards.";

    const redacted = redactSpoilers(sample, true);
    expect(cleanSpoilerText(sample, true)).toBe(redacted);

    // Requested redactions verified verbatim
    expect(redacted).toContain('The Exnine Final Boss');
    expect(redacted).toContain('The Bahamutian Sovereign');
    expect(redacted).toContain('The Enhanced Bahamutian Sovereign');
    expect(redacted).toContain('The Masked Commander');
    expect(redacted).toContain('The Plumed Knight');
    expect(redacted).toContain('The Creator of Grymoire');
    expect(redacted).toContain("The Creator of Grymoire's Challenge from a God");
    expect(redacted).toContain("Tama's True Form");
    expect(redacted).toContain("Tama's True Form's Memento");
    expect(redacted).toContain('The Sealed Secret Dragon');
    expect(redacted).toContain("Serafie's Postscript Form");
    expect(redacted).toContain('The Mysterious Guide');
    expect(redacted).toContain('Late-Game World Crisis');
    expect(redacted).toContain("Nine Wood Hills' secret");

    // No awkward double articles
    expect(redacted).not.toContain('The The ');

    // Prologue companions, dungeon names, and mechanics preserved intact
    expect(redacted).toContain('Serafie in Nine Wood Hills');
    expect(redacted).toContain('Tama, Castle Exnine');
    expect(redacted).toContain('Bahamut★');
    expect(redacted).toContain("Sunken Temple's 3 chests");
    expect(redacted).toContain('Treasure Tracker');
    expect(redacted).toContain('Silver Star boards');

    // No leaked spoiler identities remain
    expect(redacted).not.toMatch(
      /\b(?:Exnine\s+Bahamut|Brandelis|Segwarides|Knight\s+in\s+the\s+Golden\s+Mask|Pellinore|Enna\s+Kros|Tamamohim[eé]|Immortal\s+Dark\s+Dragon|Diva\s+Serafie|Hauyn|Cogna\s+Invasion)\b/i,
    );

    // safeTitle helper
    expect(safeTitle('Defeat Exnine Bahamut', undefined, true)).toBe(
      'Defeat The Exnine Final Boss',
    );
    expect(safeTitle('Defeat Brandelis', 'Final Citadel Showdown', true)).toBe(
      'Final Citadel Showdown',
    );
    expect(safeTitle('Defeat Brandelis', 'Final Citadel Showdown', false)).toBe(
      'Defeat Brandelis',
    );

    // Spoiler-safe OFF returns verbatim text
    expect(redactSpoilers(sample, false)).toBe(sample);
    expect(cleanSpoilerText(sample, false)).toBe(sample);
  });

  it('resolves Drop and Drop (Nightmare) item sources to Mirage Manual entries including Magna Roader (all)', () => {
    const haste = resolveMiragesFromItemDrops(
      'Drop: Magna Roader (all), Cactuar; Drop (Nightmare): Cactuar, Mecha Choco; Buy: Chocolatte Mart',
    );
    expect(haste.map((d) => [d.mirage.name, d.nightmareOnly])).toEqual([
      ['Magna Roader (Purple)', false],
      ['Magna Roader (Yellow)', false],
      ['Magna Roader (Red)', false],
      ['Cactuar', false],
      ['Mecha Choco', true],
    ]);
  });

  it('defaults Firebase cloud sync to disabled without env config and locks slug to woff', async () => {
    expect(FIREBASE_GUIDE_SLUG).toBe('woff');
    expect(firebaseEnabled).toBe(false);
    await expect(getFirebaseServices()).resolves.toBeNull();
  });
});
