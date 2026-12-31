interface PrismStackCrestProps {
  size?: number;
  className?: string;
}

/**
 * Compact Grymoire Crystal-Key & stacked S / M / L Mirage-Totem enamel crest
 * framed inside a stitched golden storybook plaque with 4 jewel corner rivets.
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
      <rect x="4.5" y="4.5" width="39" height="39" rx="12" fill="var(--border-subtle)" />

      {/* Hardcover enamel medallion frame */}
      <rect
        x="2"
        y="2"
        width="39"
        height="39"
        rx="12"
        fill="var(--bg-elevated)"
        stroke="var(--book-outline)"
        strokeWidth="2.1"
      />
      <rect
        x="5.5"
        y="5.5"
        width="32"
        height="32"
        rx="8.5"
        fill="none"
        stroke="var(--border-gilt)"
        strokeWidth="1.25"
        strokeDasharray="3 2.4"
      />

      {/* Four jewel-toned corner rivets */}
      <circle cx="8.5" cy="8.5" r="1.45" fill="var(--accent-royal)" stroke="var(--book-outline)" strokeWidth="0.9" />
      <circle cx="34.5" cy="8.5" r="1.45" fill="var(--accent-prism-ribbon)" stroke="var(--book-outline)" strokeWidth="0.9" />
      <circle cx="8.5" cy="34.5" r="1.45" fill="var(--accent-rose)" stroke="var(--book-outline)" strokeWidth="0.9" />
      <circle cx="34.5" cy="34.5" r="1.45" fill="var(--accent-emerald)" stroke="var(--book-outline)" strokeWidth="0.9" />

      {/* Grymoire Crystal-Key golden bow & spine */}
      <circle
        cx="21.5"
        cy="9.8"
        r="3.4"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.25"
      />
      <circle cx="21.5" cy="9.8" r="1.3" fill="var(--bg-folio)" />
      <rect
        x="20.2"
        y="12.5"
        width="2.6"
        height="22.5"
        rx="1.2"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.1"
      />

      {/* Base Tier — Large (L) Prism-Sky Gem */}
      <path
        d="M21.5 22.5 L33 30.3 L21.5 37.8 L10 30.3 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 22.5 L31.5 30.3 L21.5 30.8 Z"
        fill="var(--prism-shine-sky)"
        fillOpacity="0.6"
      />

      {/* Middle Tier — Medium (M) Honey-Gold Prism */}
      <path
        d="M21.5 15 L29.5 21.3 L21.5 27.3 L13.5 21.3 Z"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M21.5 15 L28 21.3 L21.5 21.8 Z"
        fill="var(--prism-shine-gold)"
        fillOpacity="0.7"
      />

      {/* Top Tier — Small (S) Coral-Rose Crown Prism */}
      <path
        d="M21.5 9.2 L26.2 13.9 L21.5 18.6 L16.8 13.9 Z"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <circle cx="21.5" cy="13.9" r="1.4" fill="var(--bg-folio)" />

      {/* Storybook corner starlight twinkle */}
      <path
        d="M14 11.2 L14.8 13 L16.6 13.8 L14.8 14.6 L14 16.4 L13.2 14.6 L11.4 13.8 L13.2 13 Z"
        fill="var(--accent-prism)"
      />
    </svg>
  );
}
