// Shared checklist and reference details; keep runtime catalog imports out of this file.
import { memo } from 'react';
import {
  AlertTriangle,
  Award,
  ChevronDown,
  Compass,
  Gift,
  Info,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Star,
  Swords,
} from 'lucide-react';
import { RECOVERY_BADGE_META } from '../../lib/companion';
import type {
  AchievementEntry,
  ChampionEntry,
  ChestAreaEntry,
  ColiseumBoutEntry,
  DungeonPuzzleSection,
  InterventionQuest,
  MinigameEntry,
  MiniventureEntry,
  MirageEntry,
  MurkriftEntry,
  PuzzleSwitchEntry,
  SecretAreaEntry,
  WalkthroughFieldNote,
  WalkthroughShopUnlock,
} from '../../types/guide';
import { MirageSizePin } from '../ui/MirageSizePin';
import { SpoilerRevealTitle, SpoilerText } from '../ui/SpoilerText';

export const MirageDossierBody = memo(function MirageDossierBody({
  mirage,
  encounterOnly = false,
}: {
  mirage: MirageEntry;
  encounterOnly?: boolean;
}) {
  const drops = encounterOnly
    ? mirage.drops?.filter((drop) => !drop.endsWith(' (Nightmare)'))
    : mirage.drops;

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
        {!encounterOnly && (
          <span className="woff-badge-muted rounded-full px-2 py-0.5 font-semibold">
            {mirage.family}
          </span>
        )}
        {!encounterOnly && mirage.isSuiGeneris && (
          <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-semibold">
            ★ Sui Generis
          </span>
        )}
        {!encounterOnly && mirage.masteryLevel !== undefined && (
          <span className="woff-badge-muted rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
            Mastery ~Lv.{mirage.masteryLevel}
          </span>
        )}
      </div>

      <dl className="grid gap-1.5 sm:grid-cols-2">
        {!encounterOnly && (
          <>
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
          </>
        )}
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
        {!encounterOnly && mirage.mementoRequired && (
          <div>
            <dt className="font-semibold text-[var(--text-primary)]">Memento Required</dt>
            <dd className="text-[var(--accent-prism-strong)]">
              <SpoilerText text={mirage.mementoRequired} />
            </dd>
          </div>
        )}
        {!encounterOnly && mirage.transfigInto && mirage.transfigInto.length > 0 && (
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
              className="woff-badge-muted rounded-md px-2 py-0.5 text-[11px] font-medium"
            >
              {ab}
            </span>
          ))}
        </div>
      )}

      {drops && drops.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
            <Gift className="h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]" aria-hidden="true" />
            <span>Item Drops:</span>
          </span>
          {drops.map((drop) => (
            <span
              key={drop}
              className="woff-badge-prism rounded-md px-2 py-0.5 text-[11px] font-semibold"
            >
              {drop}
            </span>
          ))}
        </div>
      )}

      {!encounterOnly && mirage.notes && (
        <p className="woff-rule-t pt-2 leading-relaxed">
          <SpoilerText text={mirage.notes} />
        </p>
      )}
    </div>
  );
});

export const InterventionDossierBody = memo(function InterventionDossierBody({
  quest,
  showEndgameBadge = true,
}: {
  quest: InterventionQuest;
  showEndgameBadge?: boolean;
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
        {showEndgameBadge && quest.trueEndingRequired && (
          <span className="woff-badge-royal rounded-full px-2.5 py-0.5 font-semibold">
            41-Quest EX Gate
          </span>
        )}
        {!quest.repeatable && (
          <span className="woff-badge-rose rounded-full px-2.5 py-0.5 font-bold">
            Non-Repeatable
          </span>
        )}
        {quest.recoveryStatus && (
          <span
            className={`${RECOVERY_BADGE_META[quest.recoveryStatus].badgeClass} rounded-full px-2.5 py-0.5 font-bold`}
          >
            {quest.recoveryLabel ?? RECOVERY_BADGE_META[quest.recoveryStatus].shortLabel}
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
        <div
          className={`flex items-start gap-2 p-2.5 text-[var(--text-primary)] ${
            !quest.repeatable ? 'woff-callout-rose' : 'woff-callout-prism'
          }`}
        >
          <AlertTriangle
            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
              !quest.repeatable
                ? 'text-[var(--accent-rose-strong)]'
                : 'text-[var(--accent-prism-strong)]'
            }`}
            aria-hidden="true"
          />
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

export const WalkthroughFieldNotesBody = memo(function WalkthroughFieldNotesBody({
  notes,
}: {
  notes: WalkthroughFieldNote[];
}) {
  return (
    <div className="space-y-2">
      {notes.map((note) => {
        const calloutClass =
          note.kind === 'encounter'
            ? 'woff-callout-emerald'
            : note.kind === 'rule'
              ? 'woff-callout-prism'
              : 'woff-callout-royal';
        return (
          <div key={note.title} className={`${calloutClass} flex items-start gap-2.5 p-3 text-xs`}>
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <p className="font-storybook text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                  <SpoilerText text={note.title} />
                </p>
                {note.badge && (
                  <span className="woff-badge-prism rounded-full px-2 py-0.5 text-[11px] font-semibold">
                    {note.badge}
                  </span>
                )}
              </div>
              <p className="leading-relaxed text-[var(--text-secondary)]">
                <SpoilerText text={note.details} />
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
});

export const WalkthroughShopUnlockDossier = memo(function WalkthroughShopUnlockDossier({
  unlock,
}: {
  unlock: WalkthroughShopUnlock;
}) {
  return (
    <details className="woff-details group rounded-xl border border-[var(--border-gilt-soft)] bg-[var(--bg-elevated)] p-2.5">
      <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 px-1 py-1 text-xs font-bold text-[var(--text-primary)] sm:text-sm">
        <span className="inline-flex flex-wrap items-center gap-1.5">
          <ShoppingBag
            className="h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
            aria-hidden="true"
          />
          <span>
            New Shop Stock &amp; Recommended Buys: <SpoilerText text={unlock.shopName} />
          </span>
          <span className="woff-badge-prism rounded-full px-2 py-0.5 font-mono text-[11px] font-medium">
            {unlock.currency}
          </span>
          {unlock.temporaryNote && (
            <span className="woff-badge-prism rounded-full px-2 py-0.5 text-[11px] font-semibold">
              Temporary Vendor
            </span>
          )}
        </span>
        <ChevronDown
          className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>

      <div className="woff-rule-t mt-2 space-y-2.5 px-1 pt-2.5 text-xs text-[var(--text-secondary)]">
        <p>
          <span className="font-bold text-[var(--text-primary)]">Unlock Trigger: </span>
          <SpoilerText text={unlock.trigger} />
        </p>

        <div className="woff-callout-royal flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
          <Star
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-royal-strong)]"
            aria-hidden="true"
          />
          <p className="font-medium">
            <span className="font-bold">Recommended Buys: </span>
            <SpoilerText text={unlock.recommendedBuySummary} />
          </p>
        </div>

        {unlock.temporaryNote && (
          <div className="woff-callout-prism flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
            <AlertTriangle
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]"
              aria-hidden="true"
            />
            <p className="font-medium">
              <SpoilerText text={unlock.temporaryNote} />
            </p>
          </div>
        )}

        <div className="overflow-x-auto rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-folio)]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-inset)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                <th className="px-2.5 py-1.5">Item</th>
                <th className="px-2.5 py-1.5">Cost</th>
                <th className="px-2.5 py-1.5">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-subtle)]">
              {unlock.items.map((row) => (
                <tr key={row.item}>
                  <td className="px-2.5 py-1.5 font-semibold text-[var(--text-primary)]">
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span>
                        <SpoilerText text={row.item} />
                      </span>
                      {row.recommended && (
                        <span className="woff-badge-prism rounded-full px-1.5 py-0.5 text-[11px] font-semibold">
                          ★ Recommended
                        </span>
                      )}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-2.5 py-1.5 font-mono text-[11px] font-medium tabular-nums text-[var(--accent-prism-strong)]">
                    {row.cost}
                  </td>
                  <td className="px-2.5 py-1.5 text-[var(--text-secondary)]">
                    {row.note ? <SpoilerText text={row.note} /> : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </details>
  );
});

export const DungeonPuzzleGuideBody = memo(function DungeonPuzzleGuideBody({
  sections,
}: {
  sections: DungeonPuzzleSection[];
}) {
  return (
    <div className="space-y-3 text-xs text-[var(--text-secondary)]">
      {sections.map((section, secIdx) => (
        <div
          key={section.heading}
          className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-3"
        >
          <div className="flex items-center gap-2">
            <span className="woff-badge-royal rounded-md px-2 py-0.5 font-mono text-[11px] font-bold">
              Phase {secIdx + 1}
            </span>
            <h4 className="font-storybook text-xs font-bold text-[var(--text-primary)] sm:text-sm">
              <SpoilerText text={section.heading} />
            </h4>
          </div>

          {section.warning && (
            <div className="woff-callout-prism mt-2 flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
              <AlertTriangle
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]"
                aria-hidden="true"
              />
              <p className="font-semibold">
                <SpoilerText text={section.warning} />
              </p>
            </div>
          )}

          <ol className="mt-2 list-decimal space-y-1.5 pl-5 leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            {section.steps.map((stepText, stepIdx) => (
              <li key={stepIdx}>
                <SpoilerText text={stepText} />
              </li>
            ))}
          </ol>
        </div>
      ))}
    </div>
  );
});

export const ChestAreaDossierBody = memo(function ChestAreaDossierBody({
  area,
  includePuzzleGuide = true,
}: {
  area: ChestAreaEntry;
  includePuzzleGuide?: boolean;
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
          <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-semibold">
            {area.mimicCount} {area.mimicCount === 1 ? 'Mimic' : 'Mimics'} (Counts!)
          </span>
        )}
        {area.jiantRequired && (
          <span className="woff-badge-royal rounded-full px-2.5 py-0.5 font-semibold">
            Jiant Form Required
          </span>
        )}
        {area.supportRequired?.map((ab) => (
          <span key={ab} className="woff-badge-muted rounded-full px-2.5 py-0.5 font-medium">
            {ab}
          </span>
        ))}
        {area.recoveryStatus && (
          <span
            className={`${RECOVERY_BADGE_META[area.recoveryStatus].badgeClass} rounded-full px-2.5 py-0.5 font-bold`}
          >
            {area.recoveryLabel ?? RECOVERY_BADGE_META[area.recoveryStatus].shortLabel}
          </span>
        )}
      </div>

      <div>
        <p className="font-semibold text-[var(--text-primary)]">Chests by Room</p>
        <p className="mt-0.5 leading-relaxed">
          <SpoilerText text={area.subAreaBreakdown} />
        </p>
      </div>

      {includePuzzleGuide && area.puzzleSolution && area.puzzleSolution.length > 0 && (
        <details className="woff-details woff-callout-royal group p-2.5">
          <summary className="woff-touch flex cursor-pointer items-center justify-between gap-2 font-storybook text-xs font-bold text-[var(--text-primary)] sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Compass
                className="h-4 w-4 shrink-0 text-[var(--accent-royal-strong)]"
                aria-hidden="true"
              />
              <span>
                Step-by-Step Dungeon &amp; Puzzle Route ({area.puzzleSolution.length}{' '}
                {area.puzzleSolution.length === 1 ? 'Phase' : 'Phases'})
              </span>
            </span>
            <ChevronDown
              className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="woff-rule-t mt-2.5 pt-2.5">
            <DungeonPuzzleGuideBody sections={area.puzzleSolution} />
          </div>
        </details>
      )}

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
            <ol className="woff-rule-t mt-2 list-decimal space-y-1 pl-5 pt-2 leading-relaxed">
              {area.chestItems.map((entry, idx) => (
                <li key={idx}>
                  <SpoilerText text={entry} />
                </li>
              ))}
            </ol>
          </details>
        ))}

      {area.notoriousChests && (
        <div
          className={`flex items-start gap-2 p-2.5 text-[var(--text-primary)] ${
            area.recoveryStatus === 'permanent' ? 'woff-callout-rose' : 'woff-callout-prism'
          }`}
        >
          <AlertTriangle
            className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
              area.recoveryStatus === 'permanent'
                ? 'text-[var(--accent-rose-strong)]'
                : 'text-[var(--accent-prism-strong)]'
            }`}
            aria-hidden="true"
          />
          <p>
            <span className="font-bold">Easy to Miss: </span>
            <SpoilerText text={area.notoriousChests} />
          </p>
        </div>
      )}

      <p className="text-[var(--text-muted)]">
        <span className="font-semibold text-[var(--text-secondary)]">Coming Back: </span>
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
        <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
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
        <p className="woff-rule-t pt-2">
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
        <span className="woff-badge-muted rounded-md px-2 py-0.5 font-medium">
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
  showJewel = true,
}: {
  champion: ChampionEntry;
  showJewel?: boolean;
}) {
  return (
    <div className="space-y-2 text-xs text-[var(--text-secondary)]">
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="woff-badge-prism rounded-md px-2 py-0.5 font-bold">
          {champion.gameOrigin}
        </span>
        <span className="woff-badge-royal rounded-md px-2 py-0.5 font-semibold">
          {!showJewel
            ? 'Champion Medal'
            : champion.hasBaseMedal ? 'Base Medal + Maxima Jewel' : 'Maxima Champion Jewel'}
        </span>
        {showJewel && champion.jewelTwin !== 'None' && (
          <span className="woff-badge-muted rounded-md px-2 py-0.5 font-medium">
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
        {showJewel && (champion.jewelActiveAbility || champion.jewelPassiveAbility) && (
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
        {showJewel && champion.jewelUnlock && (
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
          <span className="woff-badge-prism rounded-full px-2.5 py-0.5 font-semibold">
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

      <div className="woff-callout-royal flex items-start gap-2 p-2.5 text-[var(--text-primary)]">
        <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-royal-strong)]" aria-hidden="true" />
        <p>
          <SpoilerText text={achievement.guideTip} />
        </p>
      </div>

      {achievement.watchpoint && (
        <div className="woff-callout-prism flex items-start gap-2 p-2 text-[var(--text-primary)]">
          <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]" aria-hidden="true" />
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
        <span className="woff-badge-muted rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
          Wt {sw.minWeight}+
        </span>
        <span className="woff-badge-muted rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium">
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
      {sw.routeNote && (
        <p className="text-[var(--text-secondary)]">
          <strong className="text-[var(--text-primary)]">Exact Location: </strong>
          <SpoilerText text={sw.routeNote} />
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

const SANDSTALKER_ROWS = ['A', 'B', 'C', 'D', 'E'] as const;
const SANDSTALKER_COLS = [1, 2, 3, 4, 5] as const;
const SANDSTALKER_PRIMARY_UNITS: Readonly<
  Record<string, { badge: string; label: string }>
> = {
  B2: { badge: 'woff-badge-royal', label: 'Terra (3)' },
  D4: { badge: 'woff-badge-prism', label: 'Shelke (2)' },
  A5: { badge: 'woff-badge-muted', label: 'Vivi (1)' },
};

const SandstalkerGridReference = memo(function SandstalkerGridReference() {
  return (
    <div className="woff-inset space-y-2 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-royal-strong)]">
          5×5 Tactical Board Reference (B2 / D4 / A5 Spread)
        </p>
        <span className="text-[11px] font-medium text-[var(--text-muted)]">
          Rows A–E · Columns 1–5 (move right 4 from A1 = A5)
        </span>
      </div>
      <div className="overflow-x-auto pb-1">
        <table
          aria-label="Sandstalker 5 by 5 opening grid"
          className="w-full min-w-[340px] border-collapse text-center font-mono text-[11px]"
        >
          <thead>
            <tr>
              <th scope="col" className="p-1 text-[var(--text-muted)]">
                Row \ Col
              </th>
              {SANDSTALKER_COLS.map((col) => (
                <th
                  key={col}
                  scope="col"
                  className="p-1 font-bold text-[var(--text-primary)]"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SANDSTALKER_ROWS.map((row) => (
              <tr key={row}>
                <th
                  scope="row"
                  className="p-1 font-bold text-[var(--text-primary)]"
                >
                  {row}
                </th>
                {SANDSTALKER_COLS.map((col) => {
                  const coord = `${row}${col}`;
                  const unit = SANDSTALKER_PRIMARY_UNITS[coord];
                  return (
                    <td
                      key={coord}
                      className="border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-1.5"
                    >
                      <div className="font-semibold text-[var(--text-muted)]">
                        {coord}
                      </div>
                      {unit && (
                        <span
                          className={`${unit.badge} mt-0.5 inline-block rounded px-1.5 py-0.5 font-sans text-[11px] font-semibold`}
                        >
                          {unit.label}
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
});

export const MinigameDossierBody = memo(function MinigameDossierBody({
  minigame,
}: {
  minigame: MinigameEntry;
}) {
  return (
    <div className="space-y-3">
      <dl className="grid gap-2 text-xs text-[var(--text-secondary)] sm:grid-cols-2 sm:text-sm">
        <div>
          <dt className="font-bold text-[var(--text-primary)]">Unlock</dt>
          <dd>
            <SpoilerText text={minigame.unlockQuest} />
          </dd>
        </div>
        <div>
          <dt className="font-bold text-[var(--text-primary)]">Best Replay Spot</dt>
          <dd>
            <SpoilerText text={minigame.replayLocation} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-bold text-[var(--text-primary)]">Rules</dt>
          <dd>
            <SpoilerText text={minigame.rules} />
          </dd>
        </div>
        <div className="sm:col-span-2">
          <dt className="font-bold text-[var(--text-primary)]">Trophy Goal</dt>
          <dd className="font-semibold text-[var(--accent-royal-strong)]">
            <SpoilerText text={minigame.trophyRequirement} />
          </dd>
        </div>
      </dl>

      {minigame.mementoOrJewelRequirement && (
        <div className="woff-callout-prism flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)] sm:text-sm">
          <Sparkles
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
            aria-hidden="true"
          />
          <p className="font-medium">
            <SpoilerText text={minigame.mementoOrJewelRequirement} />
          </p>
        </div>
      )}

      {minigame.baseVsMaximaNote && (
        <div className="woff-callout-prism flex items-start gap-2.5 p-3 text-xs text-[var(--text-primary)] sm:text-sm">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-prism-strong)]"
            aria-hidden="true"
          />
          <p className="font-semibold">
            <SpoilerText text={minigame.baseVsMaximaNote} />
          </p>
        </div>
      )}

      {minigame.quickCues && minigame.quickCues.length > 0 && (
        <div className="grid gap-2 sm:grid-cols-3">
          {minigame.quickCues.map((cue) => (
            <div
              key={cue.label}
              className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 text-xs"
            >
              <p className="font-bold uppercase tracking-wider text-[var(--accent-prism-strong)]">
                {cue.label}
              </p>
              <p className="mt-1 font-medium leading-snug text-[var(--text-primary)]">
                <SpoilerText text={cue.value} />
              </p>
            </div>
          ))}
        </div>
      )}

      {minigame.id === 'mg-01' && <SandstalkerGridReference />}

      <div className="woff-inset space-y-2 p-3.5">
        <p className="text-xs font-bold uppercase tracking-wider text-[var(--accent-emerald-strong)]">
          Step-by-Step 100% Trophy Strategy
        </p>
        <ol className="list-decimal space-y-1.5 pl-5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
          {minigame.strategyTips.map((tip, idx) => (
            <li key={idx}>
              <SpoilerText text={tip} />
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
});
