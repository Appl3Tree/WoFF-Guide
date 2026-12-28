import { cleanSpoilerText } from '../lib/spoiler';
import { CHAMPIONS, COLISEUM_BOUTS, WOFF_ACHIEVEMENTS } from './arenaAndAchievements';
import { MIRAGE_BOARDS, MIRAGE_MANUAL } from './mirageManual';
import {
  CHEST_AREAS,
  INTERVENTION_QUESTS,
  MINIVENTURES,
  MURKRIFTS,
  PUZZLE_SWITCHES,
  SECRET_AREAS,
} from './questsAndExploration';
import { STORY_WALKTHROUGH } from './storyWalkthrough';

interface ProgressLabelEntry {
  title: string;
  safeTitle?: string;
}

function buildLabels(): Map<string, ProgressLabelEntry> {
  const labels = new Map<string, ProgressLabelEntry>();

  for (const vol of STORY_WALKTHROUGH) {
    for (const step of vol.steps) {
      labels.set(step.id, {
        title: `${vol.shortLabel} · ${step.title}`,
        safeTitle: step.safeTitle ? `${vol.shortLabel} · ${step.safeTitle}` : undefined,
      });
    }
  }

  for (const quest of INTERVENTION_QUESTS) {
    labels.set(quest.id, { title: `Intervention #${quest.number}: ${quest.title}` });
  }

  for (const mini of MINIVENTURES) {
    labels.set(mini.id, { title: `Miniventure #${mini.number}: ${mini.title}` });
  }

  for (const area of CHEST_AREAS) {
    labels.set(area.id, {
      title: `Chests · ${area.area} (${area.chestCount})`,
    });
  }

  for (const murk of MURKRIFTS) {
    labels.set(murk.id, {
      title: `Murkrift #${murk.number}: ${murk.name}`,
      safeTitle: murk.spoilerSafeName
        ? `Murkrift #${murk.number}: ${murk.spoilerSafeName}`
        : undefined,
    });
  }

  for (const sec of SECRET_AREAS) {
    labels.set(sec.id, {
      title: `Secret Area · ${sec.dungeon}: ${sec.secretAreaName}`,
    });
  }

  for (const sw of PUZZLE_SWITCHES) {
    labels.set(sw.id, {
      title:
        sw.scope === 'Maxima Airship Seal'
          ? `Airship Seal #${sw.number}: ${sw.location}`
          : `Puzzle Switch #${sw.number}: ${sw.location}`,
    });
  }

  for (const champ of CHAMPIONS) {
    labels.set(champ.id, {
      title: `Champion · ${champ.name} (${champ.gameOrigin})`,
    });
  }

  for (const bout of COLISEUM_BOUTS) {
    labels.set(bout.id, {
      title: `Coliseum #${bout.number}: ${bout.boutName}`,
    });
  }

  for (const mir of MIRAGE_MANUAL) {
    const num = String(mir.manualNumber).padStart(3, '0');
    labels.set(mir.id, {
      title: `Mirage #${num}: ${mir.name}`,
      safeTitle: mir.spoilerSafeName ? `Mirage #${num}: ${mir.spoilerSafeName}` : undefined,
    });
  }

  for (const board of MIRAGE_BOARDS) {
    const num = String(board.number).padStart(3, '0');
    labels.set(board.id, {
      title: `Mirage Board #${num}: ${board.title}`,
      safeTitle: board.spoilerSafeTitle
        ? `Mirage Board #${num}: ${board.spoilerSafeTitle}`
        : undefined,
    });
  }

  for (const ach of WOFF_ACHIEVEMENTS) {
    labels.set(ach.id, {
      title: `${ach.release} Trophy: ${ach.name}`,
    });
  }

  return labels;
}

let cachedLabels: Map<string, ProgressLabelEntry> | undefined;

export function getProgressLabel(id: string, spoilerSafe = true): string {
  const entry = (cachedLabels ??= buildLabels()).get(id);
  const raw = (spoilerSafe ? entry?.safeTitle : undefined) ?? entry?.title ?? id;
  return cleanSpoilerText(raw, spoilerSafe);
}
