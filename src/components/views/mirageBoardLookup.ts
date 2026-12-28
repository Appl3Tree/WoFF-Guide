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

function ensureMirageMaps(): {
  exactMap: Map<string, MirageEntry>;
  plainMap: Map<string, MirageEntry>;
} {
  if (!mirageByExactName || !mirageByPlainName) {
    mirageByExactName = new Map<string, MirageEntry>();
    mirageByPlainName = new Map<string, MirageEntry>();
    for (const mirage of MIRAGE_MANUAL) {
      const exact = foldMirageName(mirage.name);
      if (!mirageByExactName.has(exact)) {
        mirageByExactName.set(exact, mirage);
      }
      const plain = exact.replace(/★/g, '').trim();
      if (!mirageByPlainName.has(plain)) {
        mirageByPlainName.set(plain, mirage);
      }
    }
  }
  return { exactMap: mirageByExactName, plainMap: mirageByPlainName };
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
