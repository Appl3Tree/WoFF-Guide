interface PrismStackCrestProps {
  size?: number;
  className?: string;
}

/**
 * Illustrated stacked S / M / L Prismarium diamond crest in Royal Sapphire,
 * Prism Amber Gold, and Coral-Rose gem accents.
 */
export function PrismStackCrest({ size = 34, className = '' }: PrismStackCrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Gilded storybook outer lozenge frame */}
      <rect
        x="2"
        y="2"
        width="40"
        height="40"
        rx="10"
        fill="var(--bg-elevated)"
        stroke="var(--border-gilt)"
        strokeWidth="1.6"
      />
      <rect
        x="5"
        y="5"
        width="34"
        height="34"
        rx="7.5"
        fill="none"
        stroke="var(--border-subtle)"
        strokeWidth="1"
      />

      {/* Base Tier — Large (L) Royal Sapphire Prism */}
      <path
        d="M22 22 L33.5 30.5 L22 38.5 L10.5 30.5 Z"
        fill="var(--accent-royal)"
        stroke="var(--accent-royal-strong)"
        strokeWidth="1.2"
      />
      <path
        d="M22 22 L33.5 30.5 L22 31.2 Z"
        fill="var(--accent-royal-soft)"
        fillOpacity="0.45"
      />

      {/* Middle Tier — Medium (M) Prism Amber Gold Diamond */}
      <path
        d="M22 13 L30 20 L22 26.8 L14 20 Z"
        fill="var(--accent-prism)"
        stroke="var(--border-gilt)"
        strokeWidth="1.2"
      />
      <path
        d="M22 13 L30 20 L22 20.5 Z"
        fill="var(--bg-folio)"
        fillOpacity="0.32"
      />

      {/* Top Tier — Small (S) Coral-Rose Crown Gem */}
      <path
        d="M22 6 L26.8 11 L22 15.8 L17.2 11 Z"
        fill="var(--accent-rose)"
        stroke="var(--accent-rose-strong)"
        strokeWidth="1.1"
      />
      <circle cx="22" cy="11" r="1.4" fill="var(--bg-folio)" />
    </svg>
  );
}
