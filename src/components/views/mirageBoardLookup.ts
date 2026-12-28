// Dedicated lazy lookup for Mirajewel -> Mirage Board links.
// Imports ONLY MIRAGE_MANUAL so ItemsAndShopsView never pulls in arenaAndAchievements or questsAndExploration.
import { MIRAGE_MANUAL } from '../../data/mirageManual';
import type { MirageEntry } from '../../types/guide';

function foldMirageName(raw: string): string {
  return raw
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

let mirageByExactName: Map<string, MirageEntry> | null = null;
let mirageByPlainName: Map<string, MirageEntry> | null = null;
let magnaRoaderVariants: MirageEntry[] | null = null;

function ensureMirageMaps(): {
  exactMap: Map<string, MirageEntry>;
  plainMap: Map<string, MirageEntry>;
  magnaRoaders: MirageEntry[];
} {
  if (!mirageByExactName || !mirageByPlainName || !magnaRoaderVariants) {
    mirageByExactName = new Map<string, MirageEntry>();
    mirageByPlainName = new Map<string, MirageEntry>();
    magnaRoaderVariants = [];
    for (const mirage of MIRAGE_MANUAL) {
      const exact = foldMirageName(mirage.name);
      if (!mirageByExactName.has(exact)) {
        mirageByExactName.set(exact, mirage);
      }
      const plain = exact.replace(/★/g, '').trim();
      if (!mirageByPlainName.has(plain)) {
        mirageByPlainName.set(plain, mirage);
      }
      if (mirage.name.startsWith('Magna Roader (')) {
        magnaRoaderVariants.push(mirage);
      }
    }
  }
  return {
    exactMap: mirageByExactName,
    plainMap: mirageByPlainName,
    magnaRoaders: magnaRoaderVariants,
  };
}

export interface ItemDropMirageLink {
  mirage: MirageEntry;
  nightmareOnly: boolean;
}

/**
 * Extracts clickable Mirage Manual entries referenced in Mirajewel "Mirage Board: ..." sources.
 * Matches exact folded names (preserving parenthetical color variants like Magna Roader (Purple)
 * and distinct Maxima Mirages like Mecha Choco) before falling back to stripped variants.
 */
export function resolveMiragesFromBoardSource(source: string): MirageEntry[] {
  const match = /Mirage\s+Board:\s*([^;.]+)/i.exec(source);
  if (!match || !match[1]) return [];

  const { exactMap, plainMap } = ensureMirageMaps();
  const tokens = match[1]
    .split(',')
    .map((part) => part.trim())
    .filter(Boolean);

  const found: MirageEntry[] = [];
  const seen = new Set<string>();

  for (const token of tokens) {
    const exactFolded = foldMirageName(token);
    const strippedFolded = foldMirageName(token.replace(/\([^)]*\)/g, ''));
    const mirage =
      exactMap.get(exactFolded) ??
      plainMap.get(exactFolded.replace(/★/g, '').trim()) ??
      exactMap.get(strippedFolded) ??
      plainMap.get(strippedFolded.replace(/★/g, '').trim());

    if (mirage && !seen.has(mirage.id)) {
      seen.add(mirage.id);
      found.push(mirage);
    }
  }

  return found;
}

/**
 * Extracts clickable Mirage Manual entries referenced in Item "Drop: ..." and
 * "Drop (Nightmare): ..." source clauses. Expands "Magna Roader (all)" into all three
 * color variants and marks Nightmare-exclusive droppers cleanly.
 */
export function resolveMiragesFromItemDrops(sources: string): ItemDropMirageLink[] {
  const { exactMap, plainMap, magnaRoaders } = ensureMirageMaps();
  const clauses = sources.split(';').map((part) => part.trim());

  const byId = new Map<string, ItemDropMirageLink>();
  const orderedIds: string[] = [];

  for (const clause of clauses) {
    const match = /^Drop(?:\s*\((Nightmare)\))?:\s*(.+)$/i.exec(clause);
    if (!match || !match[2]) continue;
    const isNightmare = Boolean(match[1]);
    const tokens = match[2]
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean);

    for (const token of tokens) {
      let resolved: MirageEntry[] = [];
      if (/^magna\s+roader\s*\(all\)$/i.test(token)) {
        resolved = magnaRoaders;
      } else {
        const exactFolded = foldMirageName(token);
        const strippedFolded = foldMirageName(token.replace(/\([^)]*\)/g, ''));
        const mirage =
          exactMap.get(exactFolded) ??
          plainMap.get(exactFolded.replace(/★/g, '').trim()) ??
          exactMap.get(strippedFolded) ??
          plainMap.get(strippedFolded.replace(/★/g, '').trim());
        if (mirage) resolved = [mirage];
      }

      for (const mirage of resolved) {
        const existing = byId.get(mirage.id);
        if (!existing) {
          byId.set(mirage.id, { mirage, nightmareOnly: isNightmare });
          orderedIds.push(mirage.id);
        } else if (!isNightmare && existing.nightmareOnly) {
          existing.nightmareOnly = false;
        }
      }
    }
  }

  return orderedIds.map((id) => byId.get(id)!);
}
