import { memo } from 'react';

export type PrismProgressTone = 'sky' | 'gold' | 'mint' | 'rose';

interface StarlightPrismProgressProps {
  value: number;
  max: number;
  ariaLabel: string;
  tone?: PrismProgressTone;
  size?: 'sm' | 'md';
  className?: string;
}

const TONE_FILL: Readonly<Record<PrismProgressTone, string>> = {
  sky: 'var(--accent-royal)',
  gold: 'var(--accent-prism)',
  mint: 'var(--accent-emerald)',
  rose: 'var(--accent-rose)',
};

/**
 * Zero-inline-style SVG progress meter. Uses SVG geometry attributes only (strict CSP safe).
 */
export const StarlightPrismProgress = memo(function StarlightPrismProgress({
  value,
  max,
  ariaLabel,
  tone = 'sky',
  size = 'md',
  className = '',
}: StarlightPrismProgressProps) {
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.max(0, Math.min(value, safeMax));
  const fillWidth = Math.round((clamped / safeMax) * 4000) / 10;
  const isComplete = clamped >= safeMax && max > 0;
  const fill = TONE_FILL[isComplete ? 'mint' : tone];
  const trackHeightClass = size === 'sm' ? 'h-2' : 'h-2.5';

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      className={`woff-prism-track overflow-hidden rounded-full ${trackHeightClass} ${className}`}
    >
      <svg
        viewBox="0 0 400 10"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="block h-full w-full"
      >
        {fillWidth > 0 && <rect x="0" y="0" width={fillWidth} height="10" fill={fill} />}
      </svg>
    </div>
  );
});
