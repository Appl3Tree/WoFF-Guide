import { memo } from 'react';
import { AlertTriangle, Gift, Shield, Sparkles, Swords, Zap } from 'lucide-react';
import type { BossQuickCard as BossQuickCardData } from '../../types/guide';
import { SpoilerRevealTitle, SpoilerText } from './SpoilerText';

interface BossQuickCardProps {
  card: BossQuickCardData;
}

export const BossQuickCard = memo(function BossQuickCard({ card }: BossQuickCardProps) {
  return (
    <div className="woff-cutoff-active rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
      <div className="mb-3 flex flex-wrap items-center gap-2 border-b border-[var(--border-subtle)] pb-2">
        <span className="woff-badge-prism inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-storybook text-[11px] font-semibold uppercase tracking-wider">
          <Swords className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Boss Notes</span>
        </span>
        <h4 className="min-w-0 font-storybook text-sm font-bold text-[var(--text-primary)] sm:text-base">
          <SpoilerRevealTitle
            safeText={card.safeBoss ?? card.boss}
            realText={card.boss}
            itemLabel="Boss Notes"
          />
        </h4>
      </div>

      <dl className="grid gap-2 text-xs sm:grid-cols-2">
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-royal-strong)]">
            <Zap className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Weakness</span>
          </dt>
          <dd className="font-semibold text-[var(--text-primary)]">
            <SpoilerText text={card.weakness} />
          </dd>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <Shield className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Immunities and Resistances</span>
          </dt>
          <dd className="text-[var(--text-secondary)]">
            <SpoilerText text={card.immuneOrResist} />
          </dd>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-prism-strong)]">
            <Gift className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Rewards and Capture</span>
          </dt>
          <dd className="text-[var(--text-secondary)]">
            <SpoilerText text={card.keyDropOrImprism} />
          </dd>
        </div>

        <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-folio)] p-2.5">
          <dt className="mb-0.5 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>How to Fight</span>
          </dt>
          <dd className="text-[var(--text-secondary)]">
            <SpoilerText text={card.staggerOrBreak} />
          </dd>
        </div>
      </dl>

      <div className="woff-callout-prism mt-2.5 flex items-start gap-2 p-2.5 text-xs text-[var(--text-primary)]">
        <AlertTriangle
          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-prism-strong)]"
          aria-hidden="true"
        />
        <p>
          <span className="font-bold">Watch out: </span>
          <SpoilerText text={card.killMoveWarning} />
        </p>
      </div>
    </div>
  );
});
