// Strictly ZERO runtime catalog imports — reusable memoized dossier bodies shared by Walkthrough & Directory views.
import { memo } from 'react';
import {
  AlertTriangle,
  Award,
  ChevronDown,
  Compass,
  Gift,
  ShieldAlert,
  Sparkles,
  Swords,
} from 'lucide-react';
import type {
  AchievementEntry,
  ChampionEntry,
  ChestAreaEntry,
  ColiseumBoutEntry,
  InterventionQuest,
  MiniventureEntry,
  MirageEntry,
  MurkriftEntry,
  PuzzleSwitchEntry,
  SecretAreaEntry,
} from '../../types/guide';
import { MirageSizePin } from '../ui/MirageSizePin';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';

export const MirageDossierBody = memo(function MirageDossierBody({
  mirage,
}: {
  mirage: MirageEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-muted rounded-full px-2 py-0.5 font-mono text-[11px] font-medium">
          #{String(mirage.manualNumber).padStart(3, '0')}
        </span>
        <MirageSizePin size={mirage.size} showWord />
        <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-bold">
          {mirage.release}
        </span>
        <span className="woff-badge-muted rounded-full px-2 py-0.5 font-semibold">
          {mirage.family}
        </span>
        {mirage.isSuiGeneris && (
          <span className="woff-badge-rose rounded-full px-2.5 py-0.5 font-bold">
            ★ Sui Generis
          </span>
        )}
        {mirage.masteryLevel !== undefined && (
          <span className="woff-badge-emerald rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
            Mastery ~Lv.{mirage.masteryLevel}
          </span>
        )}
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Board Line</dt>
          <dd>
            <SpoilerText text={mirage.boardLine} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Location</dt>
          <dd>
            <SpoilerText text={mirage.location} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Prismtunity</dt>
          <dd className="font-medium text-[var(--accent-royal-strong)]">
            <SpoilerText text={mirage.prismtunity} />
          </dd>
        </div>
        {mirage.weaknesses && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Weaknesses</dt>
            <dd>{mirage.weaknesses}</dd>
          </div>
        )}
        {mirage.mementoRequired && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Memento Required</dt>
            <dd className="text-[var(--accent-prism-strong)]">
              <SpoilerText text={mirage.mementoRequired} />
            </dd>
          </div>
        )}
        {mirage.transfigInto && mirage.transfigInto.length > 0 && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Transfigures Into</dt>
            <dd>
              <SpoilerText text={mirage.transfigInto.join(', ')} />
            </dd>
          </div>
        )}
      </dl>

      {mirage.supportAbilities && mirage.supportAbilities.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="font-semibold text-[var(--text-primary)]">Field Support:</span>
          {mirage.supportAbilities.map((ab) => (
            <span
              key={ab}
              className="woff-badge-emerald rounded-md px-2 py-0.5 text-[11px] font-semibold"
            >
              {ab}
            </span>
          ))}
        </div>
      )}

      {mirage.drops && mirage.drops.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            <Gift className="h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]" aria-hidden="true" />
            <span>Item Drops:</span>
          </span>
          {mirage.drops.map((drop) => (
            <span
              key={drop}
              className="woff-badge-prism rounded-md px-2 py-0.5 text-[11px] font-semibold"
            >
              {drop}
            </span>
          ))}
        </div>
      )}

      {mirage.notes && (
        <p className="woff-stitch-t pt-2 leading-relaxed">
          <SpoilerText text={mirage.notes} />
        </p>
      )}
    </div>
  );
});

export const InterventionDossierBody = memo(function InterventionDossierBody({
  quest,
}: {
  quest: InterventionQuest;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-royal rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          #{quest.number} · {quest.release}
        </span>
        <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          {quest.costArmaGems} Arma {quest.costArmaGems === 1 ? 'Gem' : 'Gems'}
        </span>
        {quest.trueEndingRequired && (
          <span className="woff-badge-emerald rounded-full px-2.5 py-0.5 font-bold">
            41-Quest EX Gate
          </span>
        )}
        {!quest.repeatable && (
          <span className="woff-badge-rose rounded-full px-2.5 py-0.5 font-bold">
            Non-Repeatable
          </span>
        )}
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Unlock Condition</dt>
          <dd>
            <SpoilerText text={quest.unlockCondition} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Opponents</dt>
          <dd>
            <SpoilerText text={quest.bossOrEnemies} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-[var(--text-primary)]">Rewards</dt>
          <dd>
            <SpoilerText text={quest.rewards} />
          </dd>
        </div>
      </dl>

      {quest.trophyNote && (
        <div className="woff-callout-royal flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <Award className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-royal-strong)]" aria-hidden="true" />
          <p>
            <SpoilerText text={quest.trophyNote} />
          </p>
        </div>
      )}

      {quest.warningNote && (
        <div className="woff-callout-rose flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-rose-strong)]" aria-hidden="true" />
          <p className="font-medium">
            <SpoilerText text={quest.warningNote} />
          </p>
        </div>
      )}
    </div>
  );
});

export const MiniventureDossierBody = memo(function MiniventureDossierBody({
  mini,
}: {
  mini: MiniventureEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-prism rounded-md px-2 py-0.5 font-bold">
          Miniventure #{mini.number}
        </span>
        <span className="woff-badge-royal rounded-md px-2 py-0.5 font-semibold">
          {mini.town}
        </span>
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Quest Giver</dt>
          <dd>
            <SpoilerText text={mini.giver} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Unlock</dt>
          <dd>
            <SpoilerText text={mini.unlockCondition} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Objective</dt>
          <dd className="font-medium text-[var(--text-primary)]">
            <SpoilerText text={mini.objective} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Rewards</dt>
          <dd>
            <SpoilerText text={mini.rewards} />
          </dd>
        </div>
      </dl>

      {mini.notes && mini.notes.trim() !== '-' && (
        <div className="woff-callout-prism flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]" aria-hidden="true" />
          <p>
            <SpoilerText text={mini.notes} />
          </p>
        </div>
      )}
    </div>
  );
});

export const ChestAreaDossierBody = memo(function ChestAreaDossierBody({
  area,
}: {
  area: ChestAreaEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          {area.chestCount} {area.chestCount === 1 ? 'Chest' : 'Chests'}
        </span>
        <span className="woff-badge-muted rounded-full px-2.5 py-0.5 font-semibold">
          Vol. {area.volume} · {area.chapterRange}
        </span>
        {area.mimicCount > 0 && (
          <span className="woff-badge-rose rounded-full px-2.5 py-0.5 font-bold">
            {area.mimicCount} {area.mimicCount === 1 ? 'Mimic' : 'Mimics'} (Counts!)
          </span>
        )}
        {area.jiantRequired && (
          <span className="woff-badge-royal rounded-full px-2.5 py-0.5 font-bold">
            Jiant Form Required
          </span>
        )}
        {area.supportRequired?.map((ab) => (
          <span key={ab} className="woff-badge-emerald rounded-full px-2.5 py-0.5 font-bold">
            {ab}
          </span>
        ))}
      </div>

      <div>
        <p className="font-semibold text-[var(--text-primary)]">Sub-Area Breakdown</p>
        <p className="mt-0.5 leading-relaxed">
          <SpoilerText text={area.subAreaBreakdown} />
        </p>
      </div>

      {area.chestItems.length > 0 &&
        (area.chestItems.length <= 4 ? (
          <div className="woff-inset space-y-1 p-2.5">
            <p className="font-semibold text-[var(--text-primary)]">
              Chest Contents ({area.chestItems.length})
            </p>
            <ol className="list-decimal space-y-0.5 pl-4 leading-relaxed">
              {area.chestItems.map((entry, idx) => (
                <li key={idx}>
                  <SpoilerText text={entry} />
                </li>
              ))}
            </ol>
          </div>
        ) : (
          <details className="woff-details woff-inset group p-2.5">
            <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 font-semibold text-[var(--text-primary)]">
              <span className="inline-flex items-center gap-1.5">
                <Gift
                  className="h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]"
                  aria-hidden="true"
                />
                <span>Exact Chest Contents ({area.chestItems.length} Chests)</span>
              </span>
              <ChevronDown
                className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>
            <ol className="woff-stitch-t mt-2 list-decimal space-y-1 pl-5 pt-2 leading-relaxed">
              {area.chestItems.map((entry, idx) => (
                <li key={idx}>
                  <SpoilerText text={entry} />
                </li>
              ))}
            </ol>
          </details>
        ))}

      {area.notoriousChests && (
        <div className="woff-callout-rose flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-rose-strong)]" aria-hidden="true" />
          <p>
            <span className="font-bold">Watchpoint Chests: </span>
            <SpoilerText text={area.notoriousChests} />
          </p>
        </div>
      )}

      <p className="text-[var(--text-muted)]">
        <span className="font-semibold text-[var(--text-secondary)]">Revisit / Radar: </span>
        <SpoilerText text={area.revisitNote} />
      </p>
    </div>
  );
});

export const MurkriftDossierBody = memo(function MurkriftDossierBody({
  murk,
}: {
  murk: MurkriftEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-rose rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          Lv. {murk.recommendedLevel}
        </span>
        <span className="woff-badge-royal rounded-full px-2.5 py-0.5 font-bold">
          {murk.scope}
        </span>
        <span className="woff-badge-muted rounded-full px-2 py-0.5 font-mono text-[11px]">
          #{murk.number}
        </span>
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Location</dt>
          <dd>
            <SpoilerText text={murk.location} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Mirages</dt>
          <dd className="font-medium text-[var(--text-primary)]">
            <SpoilerText text={murk.mirages} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-[var(--text-primary)]">Prismtunity</dt>
          <dd className="font-medium text-[var(--accent-royal-strong)]">
            <SpoilerText text={murk.prismtunity} />
          </dd>
        </div>
      </dl>

      {murk.unlockNote && (
        <p className="woff-stitch-t pt-2">
          <SpoilerText text={murk.unlockNote} />
        </p>
      )}
    </div>
  );
});

export const SecretAreaDossierBody = memo(function SecretAreaDossierBody({
  secret,
}: {
  secret: SecretAreaEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-emerald rounded-md px-2 py-0.5 font-bold">
          Secret Area #{secret.number}
        </span>
        <span className="woff-badge-royal rounded-md px-2 py-0.5 font-semibold">
          {secret.dungeon}
        </span>
        {secret.chestCount !== undefined && secret.chestCount > 0 && (
          <span className="woff-badge-prism rounded-md px-2 py-0.5 font-semibold">
            {secret.chestCount} {secret.chestCount === 1 ? 'Chest' : 'Chests'}
          </span>
        )}
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">How to Reach</dt>
          <dd>
            <SpoilerText text={secret.unlockMethod} />
          </dd>
        </div>
        <div>
          <dt className="font-semibold text-[var(--text-primary)]">Required Ability / Switch</dt>
          <dd className="font-medium text-[var(--accent-emerald-strong)]">
            <SpoilerText text={secret.requiredSupportOrSwitch} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-semibold text-[var(--text-primary)]">Notable Encounters &amp; Loot</dt>
          <dd className="inline-flex items-start gap-1.5">
            <Gift className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]" aria-hidden="true" />
            <SpoilerText text={secret.notableRewards} />
          </dd>
        </div>
      </dl>
    </div>
  );
});

export const ChampionDossierBody = memo(function ChampionDossierBody({
  champion,
}: {
  champion: ChampionEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-prism rounded-md px-2 py-0.5 font-bold">
          {champion.gameOrigin}
        </span>
        <span className="woff-badge-royal rounded-md px-2 py-0.5 font-semibold">
          {champion.hasBaseMedal ? 'Base Medal + Maxima Jewel' : 'Maxima Champion Jewel'}
        </span>
        {champion.jewelTwin !== 'None' && (
          <span className="woff-badge-emerald rounded-md px-2 py-0.5 font-semibold">
            {champion.jewelTwin} Avatar Change
          </span>
        )}
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        {champion.medalAbility && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">
              Champion Medal ({champion.medalGaugeCost ?? 1}★ Gauge)
            </dt>
            <dd>
              <SpoilerText text={champion.medalAbility} />
            </dd>
          </div>
        )}
        {champion.medalUnlock && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Medal Unlock</dt>
            <dd>
              <SpoilerText text={champion.medalUnlock} />
            </dd>
          </div>
        )}
        {(champion.jewelActiveAbility || champion.jewelPassiveAbility) && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Maxima Jewel Abilities</dt>
            <dd className="font-medium text-[var(--text-primary)]">
              {champion.jewelActiveAbility && champion.jewelActiveAbility !== '—'
                ? `Active: ${champion.jewelActiveAbility}`
                : 'Passive-focused'}
              {champion.jewelPassiveAbility ? ` · Passive: ${champion.jewelPassiveAbility}` : ''}
            </dd>
          </div>
        )}
        {champion.jewelUnlock && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Jewel Unlock</dt>
            <dd>
              <SpoilerText text={champion.jewelUnlock} />
            </dd>
          </div>
        )}
      </dl>

      {champion.notes && (
        <div className="woff-callout-royal flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <Swords className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-royal-strong)]" aria-hidden="true" />
          <p>
            <SpoilerText text={champion.notes} />
          </p>
        </div>
      )}
    </div>
  );
});

export const AchievementDossierBody = memo(function AchievementDossierBody({
  achievement,
}: {
  achievement: AchievementEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-bold">
          {achievement.psGrade ?? 'Maxima Exclusive'}
        </span>
        <span className="woff-badge-royal rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          {achievement.xboxGamerscore}G Xbox
        </span>
        <span className="woff-badge-muted rounded-full px-2 py-0.5 font-semibold">
          {achievement.release}
        </span>
        {achievement.watchpoint && (
          <span className="woff-badge-rose rounded-full px-2.5 py-0.5 font-bold">
            Watchpoint
          </span>
        )}
      </div>

      <div>
        <p className="font-semibold text-[var(--text-primary)]">Requirement</p>
        <div className="mt-0.5 text-[var(--text-primary)]">
          <SpoilerRevealTitle
            safeText={achievement.conditionSafe}
            realText={achievement.conditionReal ?? achievement.conditionSafe}
            itemLabel={achievement.name}
          />
        </div>
      </div>

      <div className="woff-callout-emerald flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-emerald-strong)]" aria-hidden="true" />
        <p>
          <SpoilerText text={achievement.guideTip} />
        </p>
      </div>

      {achievement.watchpoint && (
        <div className="woff-callout-rose flex items-start gap-2 p-2 text-[var(--text-primary)]">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-rose-strong)]" aria-hidden="true" />
          <p className="font-medium">
            Review the tip carefully before advancing past this milestone.
          </p>
        </div>
      )}
    </div>
  );
});

export const PuzzleSwitchDossierBody = memo(function PuzzleSwitchDossierBody({
  sw,
}: {
  sw: PuzzleSwitchEntry;
}) {
  return (
    <div className="space-y-1.5 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
            sw.scope === 'Maxima Airship Seal' ? 'woff-badge-royal' : 'woff-badge-prism'
          }`}
        >
          {sw.scope}
        </span>
        <span className="woff-badge-rose rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          Wt {sw.minWeight}+
        </span>
        <span className="woff-badge-emerald rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          {sw.element} {sw.minResistance}+
        </span>
      </div>
      <p>
        <strong className="text-[var(--text-primary)]">Unlocks: </strong>
        <SpoilerText text={sw.unlocks} />
      </p>
      {sw.recommendedMirages && (
        <p className="text-[var(--accent-royal-strong)]">
          <strong className="text-[var(--text-primary)]">Suggested Stack: </strong>
          <SpoilerText text={sw.recommendedMirages} />
        </p>
      )}
    </div>
  );
});

export const ColiseumBoutDossierBody = memo(function ColiseumBoutDossierBody({
  bout,
}: {
  bout: ColiseumBoutEntry;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-prism rounded-md px-2 py-0.5 text-[11px] font-bold">
          {bout.release}
        </span>
        <span className="woff-badge-muted rounded-md px-2 py-0.5 text-[11px] font-semibold">
          Bout #{bout.number}
        </span>
      </div>
      <dl className="space-y-1">
        <div>
          <dt className="inline font-semibold text-[var(--text-primary)]">Opponents: </dt>
          <dd className="inline">
            <SpoilerText text={bout.opponents} />
          </dd>
        </div>
        <div>
          <dt className="inline font-semibold text-[var(--text-primary)]">Unlock: </dt>
          <dd className="inline">
            <SpoilerText text={bout.unlockCondition} />
          </dd>
        </div>
        {bout.prismtunity && (
          <div>
            <dt className="inline font-semibold text-[var(--text-primary)]">Prismtunity: </dt>
            <dd className="inline font-medium text-[var(--accent-royal-strong)]">
              <SpoilerText text={bout.prismtunity} />
            </dd>
          </div>
        )}
        <div>
          <dt className="inline font-semibold text-[var(--text-primary)]">Rewards: </dt>
          <dd className="inline">
            <SpoilerText text={bout.rewards} />
          </dd>
        </div>
      </dl>
      {bout.tactics && (
        <div className="woff-inset flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <Swords
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-royal-strong)]"
            aria-hidden="true"
          />
          <p>
            <SpoilerText text={bout.tactics} />
          </p>
        </div>
      )}
    </div>
  );
});
