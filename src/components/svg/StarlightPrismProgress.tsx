import { memo, useId } from 'react';

export type PrismProgressTone = 'sky' | 'gold' | 'mint' | 'rose';

interface StarlightPrismProgressProps {
  value: number;
  max: number;
  ariaLabel: string;
  tone?: PrismProgressTone;
  size?: 'sm' | 'md';
  className?: string;
}

const TONE_VARS: Readonly<
  Record<
    PrismProgressTone,
    {
      fill: string;
      shine: string;
      gem: string;
      gemStroke: string;
    }
  >
> = {
  sky: {
    fill: 'var(--accent-royal)',
    shine: 'var(--prism-shine-sky)',
    gem: 'var(--accent-royal)',
    gemStroke: 'var(--accent-royal-strong)',
  },
  gold: {
    fill: 'var(--accent-prism)',
    shine: 'var(--prism-shine-gold)',
    gem: 'var(--accent-prism)',
    gemStroke: 'var(--accent-prism-strong)',
  },
  mint: {
    fill: 'var(--accent-emerald)',
    shine: 'var(--prism-shine-mint)',
    gem: 'var(--accent-emerald)',
    gemStroke: 'var(--accent-emerald-strong)',
  },
  rose: {
    fill: 'var(--accent-rose)',
    shine: 'var(--prism-shine-rose)',
    gem: 'var(--accent-rose)',
    gemStroke: 'var(--accent-rose-strong)',
  },
};

/**
 * Zero-inline-style SVG Starlight Prism progress meter styled after Grymoire's
 * storybook prism crystal gauges. Uses SVG geometry attributes only (strict CSP safe).
 */
export const StarlightPrismProgress = memo(function StarlightPrismProgress({
  value,
  max,
  ariaLabel,
  tone = 'sky',
  size = 'md',
  className = '',
}: StarlightPrismProgressProps) {
  const clipId = useId();
  const safeMax = max > 0 ? max : 1;
  const clamped = Math.max(0, Math.min(value, safeMax));
  const ratio = clamped / safeMax;
  const fillWidth = Math.round(ratio * 4000) / 10; // 0..400 SVG units
  const isComplete = clamped >= safeMax && max > 0;
  const palette = TONE_VARS[tone];

  const trackHeightClass = size === 'sm' ? 'h-2.5' : 'h-3.5';

  return (
    <div
      role="progressbar"
      aria-label={ariaLabel}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-valuenow={clamped}
      className={`flex w-full items-center gap-2 ${className}`}
    >
      {size === 'md' && (
        <svg
          width="18"
          height="18"
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M10 1.5 L17.5 10 L10 18.5 L2.5 10 Z"
            fill={palette.gem}
            stroke="var(--book-outline)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path d="M10 3.2 L15.5 10 L10 10.4 Z" fill={palette.shine} fillOpacity="0.7" />
          <circle cx="10" cy="10" r="1.9" fill="var(--bg-folio)" />
        </svg>
      )}

      <div
        className={`woff-prism-track relative flex-1 overflow-hidden rounded-full ${trackHeightClass}`}
      >
        <svg
          viewBox="0 0 400 16"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-full w-full"
        >
          <defs>
            <clipPath id={clipId}>
              <rect x="0" y="0" width={fillWidth} height="16" />
            </clipPath>
          </defs>

          {/* Filled prism crystal bar */}
          {fillWidth > 0 && (
            <g clipPath={`url(#${clipId})`}>
              <rect x="0" y="0" width="400" height="16" fill={palette.fill} />
              {/* Top faceted gloss */}
              <rect x="0" y="0" width="400" height="6" fill={palette.shine} fillOpacity="0.42" />
              {/* Diagonal storybook prism facets */}
              <path
                d="M14 16 L30 0 L44 0 L28 16 Z M78 16 L94 0 L108 0 L92 16 Z M142 16 L158 0 L172 0 L156 16 Z M206 16 L222 0 L236 0 L220 16 Z M270 16 L286 0 L300 0 L284 16 Z M334 16 L350 0 L364 0 L348 16 Z"
                fill="var(--bg-folio)"
                fillOpacity="0.2"
              />
              {/* Bright leading crystal glint */}
              <rect
                x={Math.max(0, fillWidth - 4)}
                y="0"
                width="4"
                height="16"
                fill="var(--bg-folio)"
                fillOpacity="0.65"
              />
            </g>
          )}

          {/* Quarter-milestone stitched storybook ticks */}
          <line
            x1="100"
            y1="2"
            x2="100"
            y2="14"
            stroke="var(--book-outline)"
            strokeOpacity="0.25"
            strokeWidth="1.4"
            strokeDasharray="2 2"
          />
          <line
            x1="200"
            y1="1"
            x2="200"
            y2="15"
            stroke="var(--book-outline)"
            strokeOpacity="0.32"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
          <line
            x1="300"
            y1="2"
            x2="300"
            y2="14"
            stroke="var(--book-outline)"
            strokeOpacity="0.25"
            strokeWidth="1.4"
            strokeDasharray="2 2"
          />
        </svg>
      </div>

      {/* Starlight Crown Sparkle — glows golden when complete */}
      <svg
        width={size === 'sm' ? 14 : 19}
        height={size === 'sm' ? 14 : 19}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M12 2 L14.9 8.6 L22 12 L14.9 15.4 L12 22 L9.1 15.4 L2 12 L9.1 8.6 Z"
          fill={isComplete ? 'var(--accent-prism)' : 'var(--bg-elevated)'}
          stroke={isComplete ? 'var(--book-outline)' : 'var(--border-control)'}
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <circle
          cx="12"
          cy="12"
          r={isComplete ? 2.4 : 1.7}
          fill={isComplete ? 'var(--bg-folio)' : palette.gem}
        />
      </svg>
    </div>
  );
});
