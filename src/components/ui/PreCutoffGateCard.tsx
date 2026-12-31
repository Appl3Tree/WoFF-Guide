import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, ShieldAlert } from 'lucide-react';
import {
  RECOVERY_BADGE_META,
  type EvaluatedPreCutoffGate,
} from '../../lib/companion';
import { StarlightPrismProgress } from '../svg/StarlightPrismProgress';
import { SpoilerText } from './SpoilerText';
import { WoffCheckbox } from './WoffCheckbox';

interface PreCutoffGateCardProps {
  evaluated: EvaluatedPreCutoffGate;
  onToggleChecked: (id: string) => void;
  getItemLabel: (id: string) => string;
}

const INITIAL_VISIBLE_COUNT = 8;

export function PreCutoffGateCard({
  evaluated,
  onToggleChecked,
  getItemLabel,
}: PreCutoffGateCardProps) {
  const [expandedAll, setExpandedAll] = useState(false);

  if (evaluated.totalCount === 0) return null;

  const { gate, remainingIds, doneCount, totalCount, isSafeToAdvance } = evaluated;
  const recoveryMeta = RECOVERY_BADGE_META[gate.recoveryStatus];
  const hiddenCount = Math.max(0, remainingIds.length - INITIAL_VISIBLE_COUNT);
  const visibleRemaining = expandedAll
    ? remainingIds
    : remainingIds.slice(0, INITIAL_VISIBLE_COUNT);

  const isPermanentCutoff = gate.recoveryStatus === 'permanent';
  const calloutClass = isSafeToAdvance
    ? 'woff-callout-emerald'
    : isPermanentCutoff
      ? 'woff-callout-rose woff-cutoff-active'
      : 'woff-callout-prism woff-cutoff-active';

  return (
    <section
      id={gate.id}
      aria-label={`Before You Leave Gate: ${gate.title}`}
      className={`${calloutClass} p-4 sm:p-5`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-2.5">
          {isSafeToAdvance ? (
            <CheckCircle2
              className="mt-0.5 h-5 w-5 shrink-0 text-[var(--accent-emerald-strong)]"
              aria-hidden="true"
            />
          ) : (
            <ShieldAlert
              className={`mt-0.5 h-5 w-5 shrink-0 ${
                isPermanentCutoff
                  ? 'text-[var(--accent-rose-strong)]'
                  : 'text-[var(--accent-prism-strong)]'
              }`}
              aria-hidden="true"
            />
          )}
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full px-2.5 py-0.5 font-storybook text-[11px] font-semibold uppercase tracking-wider ${
                  isSafeToAdvance
                    ? 'woff-badge-emerald'
                    : isPermanentCutoff
                      ? 'woff-badge-rose'
                      : 'woff-badge-prism'
                }`}
              >
                {isSafeToAdvance
                  ? 'Safe to Advance'
                  : `Before You Leave · ${remainingIds.length} Open`}
              </span>
              <span
                className={`${recoveryMeta.badgeClass} rounded-full px-2.5 py-0.5 text-[11px] font-semibold`}
              >
                {gate.recoveryLabel}
              </span>
            </div>
            <h3 className="font-storybook text-base font-bold text-[var(--text-primary)] sm:text-lg">
              <SpoilerText text={gate.title} />
            </h3>
            <p className="text-xs text-[var(--text-secondary)]">
              <SpoilerText text={gate.subtitle} />
            </p>
          </div>
        </div>

        <span className="woff-badge-muted shrink-0 rounded-full px-2.5 py-1 font-mono text-xs font-semibold tabular-nums">
          {doneCount}/{totalCount} cleared
        </span>
      </div>

      <StarlightPrismProgress
        value={doneCount}
        max={totalCount}
        ariaLabel={`${gate.title} readiness`}
        tone={isSafeToAdvance ? 'mint' : isPermanentCutoff ? 'rose' : 'gold'}
        size="sm"
        className="mt-3"
      />

      <p className="mt-2.5 text-xs font-medium leading-relaxed text-[var(--text-primary)] sm:text-sm">
        <SpoilerText text={isSafeToAdvance ? gate.safeMessage : gate.warningSummary} />
      </p>

      {!isSafeToAdvance && visibleRemaining.length > 0 && (
        <div className="mt-3 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Still Unchecked ({remainingIds.length} remaining — check off live right here):
          </p>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {visibleRemaining.map((id) => {
              const label = getItemLabel(id);
              return (
                <li
                  key={id}
                  className="flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-folio)] px-2 py-1"
                >
                  <WoffCheckbox
                    checked={false}
                    onChange={() => onToggleChecked(id)}
                    ariaLabel={`Mark gate item complete: ${label}`}
                  />
                  <span className="min-w-0 flex-1 text-xs font-semibold text-[var(--text-primary)]">
                    {label}
                  </span>
                </li>
              );
            })}
          </ul>

          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setExpandedAll((prev) => !prev)}
              className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
            >
              {expandedAll ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show fewer gate items</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Show {hiddenCount} more unchecked gate items</span>
                </>
              )}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
