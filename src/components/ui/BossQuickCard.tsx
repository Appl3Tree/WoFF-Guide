import { memo } from 'react';
import { AlertTriangle, Gift, Shield, Sparkles, Swords, Zap } from 'lucide-react';
import type { BossQuickCard as BossQuickCardData } from '../../types/guide';
import { SpoilerRevealTitle, SpoilerText } from './SpoilerText';

interface BossQuickCardProps {
  card: BossQuickCardData;
}

export const BossQuickCard = memo(function BossQuickCard({ card }: BossQuickCardProps) {
  return (
    <div className="rounded-2xl border-2 border-[var(--book-outline)] bg-[var(--bg-elevated)] p-3.5 shadow-sm">
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b-2 border-dashed border-[var(--border-subtle)] pb-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="woff-badge-prism inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-storybook text-[11px] font-bold uppercase tracking-wider">
            <Swords className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Boss Quick-Card</span>
          </span>
          <h4 className="min-w-0 font-storybook text-sm font-bold text-[var(--text-primary)] sm:text-base">
            <SpoilerRevealTitle
              safeText={card.safeBoss ?? card.boss}
              realText={card.boss}
              itemLabel="Boss Quick-Card"
            />
          </h4>
        </div>
      </div>

      <dl className="grid gap-2 text-xs sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[10px] text-[var(--accent-royal-strong)]">
            <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Weakness</span>
          </dt>
          <dd className="font-semibold text-[var(--text-primary)]">
            <SpoilerText text={card.weakness} />
          </dd>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[10px] text-[var(--text-muted)]">
            <Shield className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Immune / Resist</span>
          </dt>
          <dd className="text-[var(--text-secondary)]">
            <SpoilerText text={card.immuneOrResist} />
          </dd>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[10px] text-[var(--accent-prism-strong)]">
            <Gift className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Key Drop / Imprism</span>
          </dt>
          <dd className="text-[var(--text-secondary)]">
            <SpoilerText text={card.keyDropOrImprism} />
          </dd>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 font-bold uppercase tracking-wider text-[10px] text-[var(--accent-emerald-strong)]">
            <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Stagger / Break Trigger</span>
          </dt>
          <dd className="text-[var(--text-secondary)]">
            <SpoilerText text={card.staggerOrBreak} />
          </dd>
        </div>
      </dl>

      <div className="woff-callout-rose mt-2.5 flex items-start gap-2 p-2.5 text-xs text-[var(--text-primary)]">
        <AlertTriangle
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-rose-strong)]"
          aria-hidden="true"
        />
        <p>
          <span className="font-bold">Kill-Move Warning: </span>
          <SpoilerText text={card.killMoveWarning} />
        </p>
      </div>
    </div>
  );
});
