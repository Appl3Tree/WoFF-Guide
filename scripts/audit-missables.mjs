import { audit, loadGuide } from './audit-support.mjs';

const { check, finish } = audit('audit-missables');

const guide = await loadGuide([
  'data/volumeMeta',
  'data/storyWalkthrough',
  'data/mirageManual',
  'data/questsAndExploration',
  'data/arenaAndAchievements',
  'data/itemsAndShops',
]);

const normalize = (value) =>
  String(value ?? '')
    .replace(/[’‘]/g, "'")
    .replace(/[–—]/g, '-');

function requireCues(label, text, ...patterns) {
  const norm = normalize(text);
  for (const pat of patterns) {
    check(pat.test(norm), `${label}: missing expected cue ${pat}`);
  }
}

const volByNum = new Map(guide.STORY_WALKTHROUGH.map((v) => [v.volume, v]));
const volText = (num) => {
  const vol = volByNum.get(num);
  if (!vol) return '';
  return [
    vol.summary,
    vol.watchpointBanner ?? '',
    ...vol.steps.flatMap((s) => [
      s.title,
      s.details,
      s.watchpointNote ?? '',
      ...(s.tactics ?? []),
    ]),
  ].join(' ');
};
const stepIdx = (num, id) => volByNum.get(num)?.steps.findIndex((s) => s.id === id) ?? -1;

// 1. Zero Permanent Missables Guarantee & Temporary Ch. 20 Lockout Reassurance
requireCues(
  'Zero Permanent Missables & Temporary Lockout',
  `${guide.GRYMOIRE_PRIMER_GUIDE.maximaPostgame.summary} ${volText(3)} ${guide.CRITICAL_WATCHPOINTS.map((w) => w.summary).join(' ')}`,
  /ZERO\s+permanently\s+missable/i,
  /reopens?\s+(?:permanently\s+)?after\s+the\s+True\s+Ending/i,
);

// 2. Non-Repeatable Intervention #27 (The Sunken Temple's Secret — 3 Chests in Quacheon 7)
const sunkenInt = guide.INTERVENTION_QUESTS.find((q) => q.id === 'int-27');
check(sunkenInt?.repeatable === false, 'int-27 must be marked repeatable: false');
requireCues(
  'Sunken Temple 3-Chest Watchpoint',
  `${sunkenInt?.warningNote ?? ''} ${guide.CHEST_AREAS.find((c) => c.id === 'chest-28')?.notoriousChests ?? ''} ${volText(3)}`,
  /NON-REPEATABLE|cannot\s+be\s+replayed/i,
  /Quacheon\s+7/i,
  /3\s+(?:treasure\s+)?chests/i,
);

// 3. 41-Intervention Pre-True-Boss EX Dungeon Gate & Xbox Transcender of Time Workaround
check(
  stepIdx(4, 'vol4-07') >= 0 && stepIdx(4, 'vol4-07') < stepIdx(4, 'vol4-08'),
  'Volume 4 41-Intervention Gate (vol4-07) MUST strictly precede Operation Salvation (vol4-08)',
);
const transcender = guide.WOFF_ACHIEVEMENTS.find((a) => a.name === 'Transcender of Time');
requireCues(
  '41-Intervention EX Gate & Xbox Replay Workaround',
  `${volText(4)} ${transcender?.guideTip ?? ''}`,
  /41\s+Base\s+Intervention/i,
  /Operation\s+Salvation/i,
  /EX\s+Dungeons\s+A,\s*B,\s*and\s+C/i,
  /\btry\s+(?:replaying|to\s+replay)\s+the\s+first\s+Tearoom\s+quest\b[^.!?]*\bnot\s+confirmed\b/i,
);

// 4. Hard 99-Mirajewel Inventory Cap
requireCues(
  '99-Mirajewel Inventory Cap',
  `${guide.GRYMOIRE_PRIMER_GUIDE.mastery.summary} ${guide.GRYMOIRE_PRIMER_GUIDE.mastery.bullets.join(' ')} ${guide.LEGENDARY_CARETAKER_TIPS.inventoryWarning} ${volText(5)}`,
  /99\s+Mirajewels|99-Mirajewel/i,
  /Noctis/i,
);

// 5. Sandstalker Maduin Memento — Base vs. Maxima Patch Rule
const sandstalker = guide.MINIGAMES.find((m) => m.id === 'mg-01');
const figaroInt = guide.INTERVENTION_QUESTS.find((q) => q.id === 'int-19');
requireCues(
  'Sandstalker Base vs. Maxima Patch',
  `${sandstalker?.baseVsMaximaNote ?? ''} ${sandstalker?.mementoOrJewelRequirement ?? ''} ${figaroInt?.warningNote ?? ''} ${volText(4)}`,
  /<20\s+total\s+turns/i,
  /<20\s+player\s+turns/i,
  /0\s+(?:player\s+)?unit\s+(?:deaths|casualties)|0\s+deaths/i,
  /Maduin\s+Memento/i,
);

// 6. Unstacked Lann Finishing Blow on Quacho Queen (Accursed Man-thing!)
const quachoAch = guide.WOFF_ACHIEVEMENTS.find((a) => a.name === 'Accursed Man-thing!');
requireCues(
  'Unstacked Lann Quacho Queen Watchpoint',
  `${quachoAch?.guideTip ?? ''} ${volText(3)}`,
  /unstacked/i,
  /Quacho\s+Queen/i,
  /Reynn/i,
);

// 7. Jiant Town Chests (9 Elevated Chests) & Saronia Docks = 20 Exact (Ghost Ship 11, Bell Order 2-1-3)
const jiantChests = guide.CHEST_AREAS.filter((c) => c.jiantRequired);
check(
  jiantChests.reduce((sum, c) => sum + c.chestCount, 0) === 9,
  `Expected 9 Jiant-required town chests across 8 towns, got ${jiantChests.reduce((s, c) => s + c.chestCount, 0)}`,
);
const saronia = guide.CHEST_AREAS.find((c) => c.id === 'chest-11');
requireCues(
  'Saronia Docks 20 Chests & Ghost Ship Bell Order',
  `${saronia?.subAreaBreakdown ?? ''} ${saronia?.notoriousChests ?? ''} ${volText(1)}`,
  /20\s+(?:exact|CHESTS)/i,
  /Ghost\s+Ship.*11|11.*Ghost\s+Ship/i,
  /2nd,\s*1st,\s*(?:then\s+)?3rd/i,
  /3\s+Mimics/i,
);

// 8. Silver Star 100-Board Mastery Rule & EX Dungeon Z XP Farm
const caretakerAch = guide.WOFF_ACHIEVEMENTS.find((a) => a.name === 'Legendary Caretaker');
requireCues(
  'Legendary Caretaker Silver Star & EX Z Farm',
  `${guide.LEGENDARY_CARETAKER_TIPS.silverStarRule} ${guide.LEGENDARY_CARETAKER_TIPS.goldStarRule} ${guide.LEGENDARY_CARETAKER_TIPS.bestGrindSpot} ${caretakerAch?.guideTip ?? ''}`,
  /Silver\s+Stars?\s+COUNT/i,
  /Gold\s+Stars?.*(?:optional|NOT\s+required)/i,
  /EX\s+Dungeon\s+Z\s+Area\s+6/i,
  /EXP\s+Boost/i,
);

// 9. Noctis Fishing 10,000 -> Leviathan -> 20,000 Reconciliation & Firion/Y'shtola Collectibles
const fishing = guide.MINIGAMES.find((m) => m.id === 'mg-05');
const firion = guide.CHAMPIONS.find((c) => c.name === 'Firion');
const yshtola = guide.CHAMPIONS.find((c) => c.name.includes('shtola'));
requireCues(
  'Noctis Fishing & Firion/Y’shtola Collectibles',
  `${fishing?.baseVsMaximaNote ?? ''} ${fishing?.strategyTips.join(' ') ?? ''} ${firion?.notes ?? ''} ${yshtola?.notes ?? ''}`,
  /10,000\+?\s*points/i,
  /20,000\+?\s*(?:final\s+)?points/i,
  /ZERO\s+wrong-button\s+penalty/i,
  /Old\s+Journalist\s+Notes/i,
  /Cornelia.*Saronia\s+Harbor.*Agarthir.*Nibelheim.*Coliseum/i,
  /Old\s+Personal\s+Postings/i,
  /Sherlotta's\s+Solace.*Figaro\s+Castle.*Tometown.*Port\s+Besaid.*Balamb\s+Garden/i,
);

// 10. Spellstones Farmable & Caravan Flan-in-Party Cue
const mini06 = guide.MINIVENTURES.find((m) => m.id === 'mini-06');
const mini11 = guide.MINIVENTURES.find((m) => m.id === 'mini-11');
const mini17 = guide.MINIVENTURES.find((m) => m.id === 'mini-17');
requireCues(
  'Miniventure Flan & Farmable Spellstone Safeguards',
  `${mini06?.notes ?? ''} ${mini11?.notes ?? ''} ${mini17?.notes ?? ''}`,
  /Flan.*active\s+party/i,
  /Fire\s+Spellstones?\s+(?:are\s+)?farmable/i,
  /Wind\s+Spellstones?\s+(?:are\s+)?farmable/i,
);

finish(
  'all 8 critical watchpoints, Sunken Temple 3 chests, 41-Intervention gate, 99-Mirajewel cap, Sandstalker patch, unstacked Lann, Saronia 20 chests, Silver Star 100-board rules, Noctis 10k/20k fishing, Firion/Y’shtola collectibles & farmable Spellstones verified',
);
