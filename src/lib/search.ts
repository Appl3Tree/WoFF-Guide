import {
  CHAMPIONS,
  COLISEUM_BOUTS,
  DLC_MEDAL_NOTES,
  MINIGAMES,
  WOFF_ACHIEVEMENTS,
} from '../data/arenaAndAchievements';
import {
  ABILITY_SEEDS,
  MIRAJEWELS,
  WOFF_ITEMS,
  WOFF_SHOPS,
} from '../data/itemsAndShops';
import {
  LEGENDARY_CARETAKER_TIPS,
  MIRAGE_BOARDS,
  MIRAGE_MANUAL,
} from '../data/mirageManual';
import {
  CHEST_AREAS,
  INTERVENTION_QUESTS,
  MINIVENTURES,
  MURKRIFTS,
  PUZZLE_SWITCHES,
  SECRET_AREAS,
} from '../data/questsAndExploration';
import { STORY_WALKTHROUGH } from '../data/storyWalkthrough';
import { cleanSpoilerText } from './spoiler';
import type { ScopeTag, SearchResultItem } from '../types/guide';

function foldSearch(text: string): string {
  return text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/[‘’]/g, "'")
    .replace(/[‐‑–—]/g, '-')
    .toLowerCase();
}

export function buildSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  function add(
    targetView: SearchResultItem['targetView'],
    anchor: string,
    rawTitle: string,
    rawSubtitle: string,
    badge: string,
    tags: ScopeTag[],
    keywords = '',
    targetVolume?: number,
  ): void {
    const title = cleanSpoilerText(rawTitle, spoilerSafe);
    const subtitle = cleanSpoilerText(rawSubtitle, spoilerSafe);
    const cleanedBadge = cleanSpoilerText(badge, spoilerSafe);
    const terms = cleanSpoilerText(keywords, spoilerSafe);
    const foldedTitle = foldSearch(title);
    items.push({
      id: `search-${anchor}`,
      title,
      foldedTitle,
      subtitle,
      badge: cleanedBadge,
      targetView,
      ...(targetVolume !== undefined ? { targetVolume } : {}),
      targetAnchorId: anchor,
      searchText: foldSearch(`${title} ${subtitle} ${cleanedBadge} ${terms}`),
      tags,
    });
  }

  // 1. Story Walkthrough Volumes (5) & Steps (36)
  for (const vol of STORY_WALKTHROUGH) {
    const volTags: ScopeTag[] =
      vol.volume === 5 ? ['base', 'maxima', 'postgame'] : ['base'];
    add(
      'walkthrough',
      `vol-${vol.volume}`,
      spoilerSafe ? vol.safeTitle : vol.realTitle,
      `${vol.chapterSpan} · ${vol.regions}`,
      'Story Volume',
      volTags,
      `${vol.shortLabel} ${vol.volumeCode} ${spoilerSafe ? '' : vol.summary}`,
      vol.volume,
    );
    for (const step of vol.steps) {
      const bossKeywords =
        step.bossQuickCards
          ?.map((card) => {
            const label = spoilerSafe ? (card.safeBoss ?? card.boss) : card.boss;
            return `${label} ${card.weakness} ${card.immuneOrResist} ${card.keyDropOrImprism} ${card.staggerOrBreak} ${card.killMoveWarning}`;
          })
          .join(' ') ?? '';
      const shopKeywords =
        step.shopUnlocks
          ?.map(
            (unlock) =>
              `${unlock.shopName} ${unlock.trigger} ${unlock.recommendedBuySummary} ${unlock.temporaryNote ?? ''} ${unlock.items.map((row) => `${row.item} ${row.cost} ${row.note ?? ''}`).join(' ')}`,
          )
          .join(' ') ?? '';
      const fieldKeywords =
        step.fieldNotes
          ?.map((note) => `${note.title} ${note.badge ?? ''} ${note.details}`)
          .join(' ') ?? '';
      const recoveryKeyword = step.recoveryLabel ?? '';

      add(
        'walkthrough',
        step.id,
        spoilerSafe ? (step.safeTitle ?? step.title) : step.title,
        `${step.chapterLabel} · ${step.region}`,
        step.kind === 'watchpoint' ? 'Route Watchpoint' : 'Walkthrough Step',
        step.tags,
        `${step.supportAbilities?.join(' ') ?? ''} ${recoveryKeyword} ${bossKeywords} ${shopKeywords} ${fieldKeywords} ${spoilerSafe ? (step.watchpointNote ?? '') : `${step.details} ${step.tactics?.join(' ') ?? ''} ${step.watchpointNote ?? ''}`}`,
        vol.volume,
      );
    }
  }

  // 2. Mirage Manual (247), Mirage Boards (142) + 100-Board Caretaker Planner
  for (const mirage of MIRAGE_MANUAL) {
    const displayName =
      spoilerSafe && mirage.spoilerSafeName ? mirage.spoilerSafeName : mirage.name;
    add(
      'mirages',
      mirage.id,
      displayName,
      `#${String(mirage.manualNumber).padStart(3, '0')} · Size ${mirage.size} · ${mirage.family} · ${mirage.location}`,
      `Mirage · ${mirage.release}`,
      mirage.tags,
      `#${mirage.manualNumber} ${mirage.boardLine} ${mirage.prismtunity} ${mirage.mementoRequired ?? ''} ${mirage.supportAbilities?.join(' ') ?? ''} ${mirage.weaknesses ?? ''} ${mirage.drops?.join(' ') ?? ''} ${mirage.isSuiGeneris ? 'sui generis star' : ''} ${spoilerSafe ? '' : mirage.notes}`,
    );
  }
  for (const board of MIRAGE_BOARDS) {
    const displayTitle =
      spoilerSafe && board.spoilerSafeTitle ? board.spoilerSafeTitle : board.title;
    add(
      'mirages',
      board.id,
      displayTitle,
      `Board #${String(board.number).padStart(3, '0')} · ${board.release} · Mastery ~Lv. ${board.masteryLevel}${board.isSuiGeneris ? ' · ★ Sui Generis' : ''}`,
      `Mirage Board · ${board.release}`,
      board.tags,
      `${board.memberNames.join(' ')} ${board.isSuiGeneris ? 'sui generis fast board silver star' : 'silver star board'} ${spoilerSafe ? '' : board.notes}`,
    );
  }
  add(
    'mirages',
    'caretaker-planner',
    'Legendary Caretaker — 100-Board Mastery Planner',
    'Silver Star vs. Gold Star rules & EX Dungeon Z XP farm',
    'Mastery Guide',
    ['base', 'postgame', 'watchpoint'],
    `${LEGENDARY_CARETAKER_TIPS.silverStarRule} ${LEGENDARY_CARETAKER_TIPS.goldStarRule} ${LEGENDARY_CARETAKER_TIPS.bestGrindSpot} 100 Mirage Boards 99 Mirajewel cap`,
  );

  // 3. Intervention Quests (45) & Miniventures (35)
  for (const quest of INTERVENTION_QUESTS) {
    add(
      'quests',
      quest.id,
      quest.title,
      `#${quest.number} · ${quest.release} · ${quest.costArmaGems} Arma Gems · ${quest.unlockCondition}`,
      quest.warningNote ? 'Intervention · Watchpoint' : 'Intervention Quest',
      quest.tags,
      `${quest.bossOrEnemies} ${quest.rewards} ${quest.trophyNote ?? ''} ${quest.warningNote ?? ''}`,
    );
  }
  for (const mini of MINIVENTURES) {
    add(
      'quests',
      mini.id,
      mini.title,
      `${mini.town} · ${mini.unlockCondition} · ${mini.objective}`,
      'Miniventure',
      mini.tags,
      `#${mini.number} ${mini.giver} ${mini.rewards} ${mini.notes ?? ''}`,
    );
  }

  // 4. Chest Areas (38 = 253 Chests), Murkrifts (19), Secret Areas (17) & Puzzle Switches (20)
  for (const area of CHEST_AREAS) {
    const puzzleKeywords =
      area.puzzleSolution
        ?.map((sec) => `${sec.heading} ${sec.warning ?? ''} ${sec.steps.join(' ')}`)
        .join(' ') ?? '';
    add(
      'chests',
      area.id,
      `${area.area} (${area.chestCount} ${area.chestCount === 1 ? 'Chest' : 'Chests'})`,
      `Vol. ${area.volume} · ${area.chapterRange}${area.jiantRequired ? ' · Jiant Form' : ''}${area.mimicCount > 0 ? ` · ${area.mimicCount} Mimic${area.mimicCount > 1 ? 's' : ''}` : ''}`,
      'Treasure Chests',
      area.tags,
      `${area.subAreaBreakdown} ${area.chestItems.join(' ')} ${puzzleKeywords} ${area.notoriousChests ?? ''} ${area.revisitNote} ${area.supportRequired?.join(' ') ?? ''} Treasure Liberator 253`,
    );
  }
  for (const murk of MURKRIFTS) {
    const displayName =
      spoilerSafe && murk.spoilerSafeName ? murk.spoilerSafeName : murk.name;
    add(
      'quests',
      murk.id,
      displayName,
      `Lv. ${murk.recommendedLevel} · ${murk.scope} · ${murk.location}`,
      'Murkrift',
      murk.tags,
      `${murk.mirages} ${murk.prismtunity} ${murk.unlockNote ?? ''} All in a Day's Murk`,
    );
  }
  for (const sec of SECRET_AREAS) {
    add(
      'quests',
      sec.id,
      `${sec.dungeon} — ${sec.secretAreaName}`,
      `${sec.requiredSupportOrSwitch} · ${sec.notableRewards}`,
      'Secret Area',
      sec.tags,
      `${sec.unlockMethod} Thirst for the Undiscovered`,
    );
  }
  for (const sw of PUZZLE_SWITCHES) {
    add(
      'chests',
      sw.id,
      `${sw.location} (${sw.minWeight}+ Wt · ${sw.minResistance}+ ${sw.element})`,
      `${sw.scope} · ${sw.unlocks}`,
      sw.scope === 'Maxima Airship Seal' ? 'Maxima Seal' : 'Puzzle Switch',
      sw.tags,
      `${sw.element} weight ${sw.minWeight} resistance ${sw.minResistance} ${sw.recommendedMirages ?? ''} ${sw.routeNote ?? ''}`,
    );
  }

  // 5. Champions (20), DLC Medal Notes (3), Coliseum Bouts (110) & Minigames (5)
  for (const champ of CHAMPIONS) {
    add(
      'arena',
      champ.id,
      `${champ.name} (${champ.gameOrigin})`,
      `${champ.release} · ${champ.jewelTwin} Champion Jewel${champ.hasBaseMedal ? ` · Medal: ${(champ.medalAbility?.split('—')[0] ?? '').trim()}` : ''}`,
      champ.hasBaseMedal ? 'Champion Medal & Jewel' : 'Maxima Champion Jewel',
      champ.tags,
      `${champ.medalAbility ?? ''} ${champ.medalUnlock ?? ''} ${champ.jewelActiveAbility ?? ''} ${champ.jewelPassiveAbility ?? ''} ${champ.jewelUnlock ?? ''} ${champ.notes ?? ''}`,
    );
  }
  for (const dlc of DLC_MEDAL_NOTES) {
    add(
      'arena',
      dlc.id,
      `${dlc.name} (DLC Champion Medal)`,
      `${dlc.gameOrigin} · ${dlc.ability}`,
      'DLC Medal',
      ['dlc', 'platform-specific'],
      dlc.availability,
    );
  }
  for (const bout of COLISEUM_BOUTS) {
    add(
      'arena',
      bout.id,
      bout.boutName,
      `#${bout.number} · ${bout.release} · ${bout.opponents}`,
      `Coliseum · ${bout.release}`,
      bout.tags,
      `${bout.unlockCondition} ${bout.rewards} ${spoilerSafe ? '' : (bout.tactics ?? '')} Time Attack Speedster`,
    );
  }
  for (const mg of MINIGAMES) {
    const cueKeywords =
      mg.quickCues?.map((cue) => `${cue.label} ${cue.value}`).join(' ') ?? '';
    add(
      'arena',
      mg.id,
      mg.name,
      `${mg.championTheme} · ${mg.trophyRequirement}`,
      'Minigame',
      mg.tags,
      `${mg.unlockQuest} ${mg.replayLocation} ${mg.rules} ${mg.mementoOrJewelRequirement ?? ''} ${mg.baseVsMaximaNote ?? ''} ${cueKeywords} ${mg.strategyTips.join(' ')}`,
    );
  }

  // 6. Items (67), Mirajewels (125), Ability Seeds (94) & Shops (8)
  for (const item of WOFF_ITEMS) {
    add(
      'items',
      item.id,
      item.name,
      `${item.category} · ${item.effect}`,
      `Item · ${item.category}`,
      item.tags,
      `${item.buyPrice ?? ''} ${item.sellPrice ?? ''} ${item.sources} ${item.notes ?? ''}`,
    );
  }
  for (const jewel of MIRAJEWELS) {
    add(
      'items',
      jewel.id,
      jewel.name,
      `${jewel.category} · ${jewel.effect}`,
      `Mirajewel · ${jewel.category}`,
      jewel.tags,
      `${jewel.source} ${jewel.twinRestriction ?? ''} ${jewel.notes ?? ''}`,
    );
  }
  for (const seed of ABILITY_SEEDS) {
    add(
      'items',
      seed.id,
      seed.name,
      `${seed.category} Seed · ${seed.effect}`,
      `Ability Seed · ${seed.category}`,
      seed.tags,
      `${seed.source} ${seed.cost ?? ''}`,
    );
  }
  for (const shop of WOFF_SHOPS) {
    const stockNames = shop.items.map((row) => row.item).join(' ');
    add(
      'items',
      shop.id,
      shop.shopName,
      `${shop.location} · ${shop.items.length} items (${shop.currency})`,
      'Shop Catalog',
      shop.currency === 'Arma Gems' ? ['base', 'maxima'] : ['base'],
      `${shop.unlockPhase} ${shop.notes} ${stockNames}`,
    );
  }

  // 7. Achievements & Trophies (58 = 49 Base + 9 Maxima = 1,000G Xbox)
  for (const ach of WOFF_ACHIEVEMENTS) {
    const condition = spoilerSafe
      ? ach.conditionSafe
      : (ach.conditionReal ?? ach.conditionSafe);
    const gradeLabel = ach.psGrade
      ? `${ach.psGrade} · ${ach.xboxGamerscore}G`
      : `Maxima · ${ach.xboxGamerscore}G`;
    add(
      'trophies',
      ach.id,
      ach.name,
      `${gradeLabel} · ${condition}`,
      ach.release === 'Maxima' ? 'Maxima Achievement' : (ach.psGrade ?? 'Trophy'),
      ach.tags,
      `trophy achievement ${ach.platforms.join(' ')} ${spoilerSafe ? '' : ach.guideTip}`,
    );
  }

  return items;
}

const cachedIndexes: [SearchResultItem[]?, SearchResultItem[]?] = [];

export function getSearchIndex(spoilerSafe: boolean): SearchResultItem[] {
  const slot = spoilerSafe ? 0 : 1;
  return (cachedIndexes[slot] ??= buildSearchIndex(spoilerSafe));
}

export interface SearchRunResult {
  items: SearchResultItem[];
  total: number;
}

export function runSearchWithTotal(
  index: readonly SearchResultItem[],
  query: string,
  limit = 30,
): SearchRunResult {
  const folded = foldSearch(query.trim().slice(0, 120));
  if (!folded) {
    const volumes = index.filter((item) => item.badge === 'Story Volume');
    return { items: volumes.slice(0, limit), total: volumes.length };
  }

  const tokens = folded.split(/\s+/);
  const ranked: { item: SearchResultItem; score: number }[] = [];
  for (const item of index) {
    if (!tokens.every((token) => item.searchText.includes(token))) continue;
    const title = item.foldedTitle;
    const score =
      title === folded
        ? 4
        : title.startsWith(folded)
          ? 3
          : title.includes(folded)
            ? 2
            : item.searchText.includes(folded)
              ? 1
              : 0;
    ranked.push({ item, score });
  }
  ranked.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return {
    items: ranked.slice(0, limit).map(({ item }) => item),
    total: ranked.length,
  };
}
