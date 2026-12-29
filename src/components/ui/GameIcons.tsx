import { memo } from 'react';

export interface GameIconProps {
  className?: string;
  size?: number;
}

export type GameIconComponent = React.ComponentType<GameIconProps>;

/**
 * Grymoire Open Storybook — Overview / Storybook Hub icon.
 * Open hardcover tome with sky-azure cover, sunlit stitched parchment pages,
 * coral bookmark ribbon, and floating honey-gold starlight prism.
 */
export const GrymoireStorybookIcon = memo(function GrymoireStorybookIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Hardcover outer binding */}
      <path
        d="M2.5 7.5 C2.5 6.4 3.4 5.6 4.5 5.6 L11.5 7.2 L19.5 5.6 C20.6 5.6 21.5 6.4 21.5 7.5 V18.2 C21.5 19.2 20.7 19.9 19.7 20 L12 21.2 L4.3 20 C3.3 19.9 2.5 19.2 2.5 18.2 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Left & right parchment pages */}
      <path
        d="M4.3 7.2 L12 8.7 L12 19.4 L4.3 18.1 Z"
        fill="var(--icon-parchment)"
        stroke="var(--icon-ink)"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M19.7 7.2 L12 8.7 L12 19.4 L19.7 18.1 Z"
        fill="var(--icon-parchment-shade)"
        stroke="var(--icon-ink)"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Gilt script lines on pages */}
      <path
        d="M6.3 10.6 L10 11.3 M6.3 13.4 L10 14.1 M14 11.3 L17.7 10.6 M14 14.1 L17.7 13.4"
        stroke="var(--border-gilt)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      {/* Coral bookmark ribbon */}
      <path
        d="M15.1 7.9 V14.6 L16.5 13.3 L17.9 14.6 V7.4 Z"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      {/* Floating golden Grymoire star */}
      <path
        d="M12 1.4 L13 3.7 L15.3 4.6 L13 5.5 L12 7.8 L11 5.5 L8.7 4.6 L11 3.7 Z"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
});

/**
 * Stacked S / M / L Mirage Totem — Story Walkthrough icon.
 * Three cheerful stacked Mirage prisms topped with a tiny crowned Moogle-pom aura.
 */
export const MirageTotemIcon = memo(function MirageTotemIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* L Base — Prism-Sky guardian tier */}
      <path
        d="M12 12.6 L20.4 17.3 L12 22 L3.6 17.3 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 12.6 L19.2 17.3 L12 17.8 Z" fill="var(--prism-shine-sky)" fillOpacity="0.65" />

      {/* M Middle — Honey-Gold tier */}
      <path
        d="M12 7.4 L18 11.4 L12 15.4 L6 11.4 Z"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M12 7.4 L17 11.4 L12 11.8 Z" fill="var(--prism-shine-gold)" fillOpacity="0.72" />

      {/* S Crown — Coral-Rose mini totem */}
      <path
        d="M12 3.3 L15.7 6.5 L12 9.7 L8.3 6.5 Z"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="6.5" r="1.25" fill="var(--bg-folio)" />

      {/* Playful Moogle-pom & Chocobo tuft crown */}
      <path
        d="M12 3.2 C12 2.2 13.4 1.6 14.3 2.1"
        stroke="var(--book-outline)"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <circle
        cx="15.2"
        cy="2.4"
        r="1.45"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.15"
      />
      {/* Twinkling side sparkle */}
      <path
        d="M4.3 5.2 L4.9 6.6 L6.3 7.2 L4.9 7.8 L4.3 9.2 L3.7 7.8 L2.3 7.2 L3.7 6.6 Z"
        fill="var(--accent-prism)"
      />
    </svg>
  );
});

/**
 * Mirage Prism Crystal — Mirage Manual & Transfiguration icon.
 * Isometric Prismarium cube-crystal in Prism-Sky, Honey-Gold & Mint facets.
 */
export const MiragePrismIcon = memo(function MiragePrismIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Top diamond facet */}
      <path
        d="M12 2.6 L20.2 7.2 L12 11.8 L3.8 7.2 Z"
        fill="var(--prism-shine-sky)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Left azure facet */}
      <path
        d="M3.8 7.2 L12 11.8 V21.2 L3.8 16.5 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Right clover-mint / gold prism facet */}
      <path
        d="M20.2 7.2 L12 11.8 V21.2 L20.2 16.5 Z"
        fill="var(--accent-emerald)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Inner glowing gold core prism */}
      <path
        d="M12 8.2 L15.1 11.8 L12 15.6 L8.9 11.8 Z"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11.8" r="1.2" fill="var(--bg-folio)" />
      {/* Orbiting prism sparkles */}
      <path
        d="M19.5 1.8 L20.1 3.2 L21.5 3.8 L20.1 4.4 L19.5 5.8 L18.9 4.4 L17.5 3.8 L18.9 3.2 Z"
        fill="var(--accent-prism)"
      />
    </svg>
  );
});

/**
 * Serafie Wing & Intervention Scroll — Quests, Interventions & Rifts icon.
 * Cream parchment scroll sealed with a golden star clasp and twin Serafie fairy wings.
 */
export const SerafieScrollIcon = memo(function SerafieScrollIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left & right Serafie fairy wings */}
      <path
        d="M7.5 10.6 C3.4 9.5 1.8 6.4 2.7 4.4 C3.6 2.8 6.6 4.4 8.5 7.4 Z"
        fill="var(--prism-shine-sky)"
        stroke="var(--book-outline)"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 10.6 C20.6 9.5 22.2 6.4 21.3 4.4 C20.4 2.8 17.4 4.4 15.5 7.4 Z"
        fill="var(--prism-shine-sky)"
        stroke="var(--book-outline)"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Parchment scroll body */}
      <rect
        x="6.2"
        y="4.5"
        width="11.6"
        height="15.2"
        rx="2.6"
        fill="var(--icon-parchment)"
        stroke="var(--icon-ink)"
        strokeWidth="1.5"
      />
      {/* Top & bottom gilded scroll rollers */}
      <rect
        x="4.8"
        y="3.3"
        width="14.4"
        height="3.1"
        rx="1.5"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.4"
      />
      <rect
        x="4.8"
        y="17.6"
        width="14.4"
        height="3.1"
        rx="1.5"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.4"
      />
      {/* Scroll ink lines */}
      <path
        d="M8.8 9.2 H15.2 M8.8 12 H13.4"
        stroke="var(--border-gilt)"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      {/* Coral-rose wax intervention seal */}
      <circle
        cx="14.5"
        cy="14.5"
        r="2.4"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.25"
      />
      <circle cx="14.5" cy="14.5" r="0.8" fill="var(--prism-shine-gold)" />
    </svg>
  );
});

/**
 * Treasure Chest with Gold Clasp — Chests & Puzzle Switches icon.
 * Rounded storybook chest with golden trim bands, sapphire lock clasp & twinkle.
 */
export const TreasureChestIcon = memo(function TreasureChestIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Domed chest lid */}
      <path
        d="M3.2 10.6 C3.2 6.8 6.4 4.8 12 4.8 C17.6 4.8 20.8 6.8 20.8 10.6 Z"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Chest lower body */}
      <rect
        x="3.2"
        y="10.6"
        width="17.6"
        height="9.4"
        rx="2.4"
        fill="var(--accent-prism)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
      />
      {/* Cream-gold corner & vertical straps */}
      <path
        d="M7.4 5.5 V20 M16.6 5.5 V20"
        stroke="var(--prism-shine-gold)"
        strokeWidth="1.8"
      />
      <path
        d="M7.4 5.5 V20 M16.6 5.5 V20"
        stroke="var(--book-outline)"
        strokeWidth="0.9"
      />
      {/* Horizontal lid seam */}
      <line x1="3.2" y1="10.6" x2="20.8" y2="10.6" stroke="var(--book-outline)" strokeWidth="1.5" />
      {/* Jeweled golden front lock clasp */}
      <rect
        x="9.5"
        y="9"
        width="5"
        height="5.6"
        rx="1.5"
        fill="var(--icon-parchment)"
        stroke="var(--icon-ink)"
        strokeWidth="1.4"
      />
      <path
        d="M12 10.1 L13.4 11.8 L12 13.5 L10.6 11.8 Z"
        fill="var(--accent-royal)"
      />
      {/* Treasure gleam */}
      <path
        d="M19.6 1.8 L20.2 3.2 L21.6 3.8 L20.2 4.4 L19.6 5.8 L19 4.4 L17.6 3.8 L19 3.2 Z"
        fill="var(--accent-prism-ribbon)"
      />
    </svg>
  );
});

/**
 * Coliseum Crossed Swords & Cactuar Star — Champions, Coliseum & Minigames icon.
 */
export const ColiseumArenaIcon = memo(function ColiseumArenaIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Crossed golden arena blades */}
      <path
        d="M4.2 4.2 L8.2 5.2 L18.5 15.5 L15.5 18.5 L5.2 8.2 Z"
        fill="var(--prism-shine-sky)"
        stroke="var(--book-outline)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M19.8 4.2 L15.8 5.2 L5.5 15.5 L8.5 18.5 L18.8 8.2 Z"
        fill="var(--prism-shine-gold)"
        stroke="var(--book-outline)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Hilts */}
      <path
        d="M4 16.5 L7.5 20 M16.5 20 L20 16.5 M18.5 18.5 L20.5 20.5 M5.5 18.5 L3.5 20.5"
        stroke="var(--accent-prism)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M4 16.5 L7.5 20 M16.5 20 L20 16.5"
        stroke="var(--book-outline)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Central Cactuar Star-Crest Medallion */}
      <path
        d="M12 5.8 L13.8 9.2 L17.6 9.8 L14.8 12.5 L15.4 16.2 L12 14.4 L8.6 16.2 L9.2 12.5 L6.4 9.8 L10.2 9.2 Z"
        fill="var(--accent-emerald)"
        stroke="var(--book-outline)"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      {/* Whimsical Cactuar eyes + mouth pips */}
      <circle cx="11" cy="11.2" r="0.7" fill="var(--bg-folio)" />
      <circle cx="13" cy="11.2" r="0.7" fill="var(--bg-folio)" />
      <ellipse cx="12" cy="12.9" rx="0.65" ry="0.95" fill="var(--bg-folio)" />
    </svg>
  );
});

/**
 * Mirajewel Emporium Gem — Items, Mirajewels, Ability Seeds & Shops icon.
 */
export const MirajewelEmporiumIcon = memo(function MirajewelEmporiumIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Golden brooch mount */}
      <circle
        cx="12"
        cy="12.6"
        r="8.4"
        fill="var(--accent-prism-soft)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
      />
      <circle
        cx="12"
        cy="12.6"
        r="6.2"
        fill="none"
        stroke="var(--border-gilt)"
        strokeWidth="1.2"
        strokeDasharray="2.2 2"
      />
      {/* Top ribbon bow */}
      <path
        d="M8.2 4.6 L12 6.4 L15.8 4.6 L14.4 2.4 L12 4.2 L9.6 2.4 Z"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* Center multifaceted Mirajewel */}
      <path
        d="M12 7.2 L16.8 12.6 L12 18 L7.2 12.6 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M12 7.2 L15.8 12.6 L12 13 Z" fill="var(--prism-shine-sky)" fillOpacity="0.72" />
      <circle cx="12" cy="12.6" r="1.4" fill="var(--prism-shine-gold)" />
    </svg>
  );
});

/**
 * Champion Jewel Medallion — Trophies, Achievements & Maxima Honors icon.
 */
export const ChampionMedallionIcon = memo(function ChampionMedallionIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Twin victory ribbon tails */}
      <path
        d="M7.2 15.8 L5.2 21.8 L9 20.1 L10.6 21.8 L11.4 16.5 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path
        d="M16.8 15.8 L18.8 21.8 L15 20.1 L13.4 21.8 L12.6 16.5 Z"
        fill="var(--accent-rose)"
        stroke="var(--book-outline)"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      {/* Outer scalloped golden medallion */}
      <circle
        cx="12"
        cy="10.4"
        r="7.4"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
      />
      <circle
        cx="12"
        cy="10.4"
        r="5.2"
        fill="var(--icon-parchment)"
        stroke="var(--border-gilt)"
        strokeWidth="1.2"
      />
      {/* Champion Star Jewel */}
      <path
        d="M12 6.2 L13.3 8.9 L16.2 9.3 L14.1 11.3 L14.6 14.2 L12 12.8 L9.4 14.2 L9.9 11.3 L7.8 9.3 L10.7 8.9 Z"
        fill="var(--accent-prism)"
        stroke="var(--book-outline)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Top ruby stud */}
      <circle
        cx="12"
        cy="2.7"
        r="1.4"
        fill="var(--accent-emerald)"
        stroke="var(--book-outline)"
        strokeWidth="1.15"
      />
    </svg>
  );
});

/**
 * Playful Golden Star-and-Ribbon Active Menu Pointer.
 * Marks the currently selected Storybook Bookmark-Ribbon tab.
 */
export const StarRibbonPointerIcon = memo(function StarRibbonPointerIcon({
  className = 'h-5 w-5',
  size,
}: GameIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 22"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Fluttering swallowtail ribbon tail */}
      <path
        d="M2 7.5 L12.5 7.5 L12.5 14.5 L2 14.5 L5.2 11 Z"
        fill="var(--accent-royal)"
        stroke="var(--book-outline)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M4.6 9.5 H11.5"
        stroke="var(--prism-shine-sky)"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      {/* Playful golden 4-point storybook star pointer */}
      <path
        d="M16.5 2.2 L19.1 8.3 L25.8 11 L19.1 13.7 L16.5 19.8 L13.9 13.7 L8.6 11 L13.9 8.3 Z"
        fill="var(--accent-prism-ribbon)"
        stroke="var(--book-outline)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M16.5 4.8 L18.2 9.2 L22.5 11 L18.2 12.8 L16.5 17.2 L14.8 12.8 L11.5 11 L14.8 9.2 Z"
        fill="var(--prism-shine-gold)"
        fillOpacity="0.65"
      />
      <circle cx="16.5" cy="11" r="1.75" fill="var(--bg-folio)" />
    </svg>
  );
});
