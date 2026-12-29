interface PrismStackCrestProps {
  size?: number;
  className?: string;
}

/**
 * Illustrated stacked S / M / L Mirage Stack Prismarium crest framed like a
 * hardcover Grymoire storybook enamel medallion.
 */
export function PrismStackCrest({ size = 36, className = '' }: PrismStackCrestProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 46 46"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Tactile offset storybook badge shadow */}
      <rect x="4.5" y="4.5" width="39" height="39" rx="11" fill="var(--book-edge)" />

      {/* Hardcover enamel medallion frame */}
      <rect
        x="2"
        y="2"
        width="39"
        height="39"
        rx="11"
        fill="var(--bg-elevated)"
        stroke="var(--book-outline)"
        strokeWidth="2.2"
      />
      <rect
        x="5.5"
        y="5.5"
        width="32"
        height="32"
        rx="8"
        fill="none"
        stroke="var(--border-gilt)"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
      />

      {/* Base Tier — Large (L) Prism-Sky Gem */}
      <path
        d="M21.5 21.5 L33.5 30 L21.5 38 L9.5 30 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 21.5 L32 30 L21.5 30.6 Z"
        fill="var(--prism-shine-sky)"
        fillOpacity="0.55"
      />

      {/* Middle Tier — Medium (M) Honey-Gold Prism */}
      <path
        d="M21.5 12.8 L30 19.6 L21.5 26.2 L13 19.6 Z"
        fill="var(--accent-prism)"
        stroke="var(--book-outline)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 12.8 L28.5 19.6 L21.5 20.1 Z"
        fill="var(--prism-shine-gold)"
        fillOpacity="0.65"
      />

      {/* Top Tier — Small (S) Coral-Rose Crown Prism */}
      <path
        d="M21.5 6.2 L26.6 11.1 L21.5 15.9 L16.4 11.1 Z"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="21.5" cy="11.1" r="1.5" fill="var(--bg-folio)" />

      {/* Storybook corner starlight twinkle */}
      <path
        d="M33.5 9 L34.4 11 L36.4 11.9 L34.4 12.8 L33.5 14.8 L32.6 12.8 L30.6 11.9 L32.6 11 Z"
        fill="var(--accent-prism)"
      />
    </svg>
  );
}
