import { useId } from 'react';

const FIELD_ABILITIES = [
  { name: 'Chill', role: 'Freeze lava & water', mirages: 'Bablizz, Shiva★', accent: 'var(--accent-royal)', soft: 'var(--accent-royal-soft)', text: 'var(--accent-royal-strong)' },
  { name: 'Flutter', role: 'Glide across gaps', mirages: 'Floating Eye, Sylph', accent: 'var(--accent-emerald)', soft: 'var(--accent-emerald-soft)', text: 'var(--accent-emerald-strong)' },
  { name: 'Sizzle', role: 'Burn brush & ice', mirages: 'Fritt, Ifrit★', accent: 'var(--accent-rose)', soft: 'var(--accent-rose-soft)', text: 'var(--accent-rose-strong)' },
  { name: 'Smash', role: 'Shatter boulders', mirages: 'Copper Gnome, Titan', accent: 'var(--accent-prism)', soft: 'var(--accent-prism-soft)', text: 'var(--accent-prism-strong)' },
  { name: 'Zap', role: 'Power mechanisms', mirages: 'Zapt, Ramuh★', accent: 'var(--accent-prism)', soft: 'var(--accent-prism-soft)', text: 'var(--accent-prism-strong)' },
  { name: 'Joyride', role: 'Faster field mount', mirages: 'Chocobo, Magitek', accent: 'var(--accent-royal)', soft: 'var(--accent-royal-soft)', text: 'var(--accent-royal-strong)' },
  { name: 'Stroll', role: 'Walking bonus', mirages: 'Tama, Moogle', accent: 'var(--accent-emerald)', soft: 'var(--accent-emerald-soft)', text: 'var(--accent-emerald-strong)' },
] as const;

const AIRSHIP_SEALS = [
  { label: 'Fire Seal', req: '150 Fire · Wt 15', col: 0, row: 0, accent: 'var(--accent-rose)', text: 'var(--accent-rose-strong)' },
  { label: 'Earth Seal', req: '200 Earth · Wt 14', col: 1, row: 0, accent: 'var(--accent-prism)', text: 'var(--accent-prism-strong)' },
  { label: 'Thunder Seal', req: '175 Thunder · Wt 14', col: 2, row: 0, accent: 'var(--accent-prism)', text: 'var(--accent-prism-strong)' },
  { label: 'Ice Seal', req: '150 Ice · Wt 14', col: 0, row: 1, accent: 'var(--accent-royal)', text: 'var(--accent-royal-strong)' },
  { label: 'Water Seal', req: '150 Water · Wt 14', col: 1, row: 1, accent: 'var(--accent-royal)', text: 'var(--accent-royal-strong)' },
  { label: 'Wind Seal', req: '175 Wind · Wt 14', col: 2, row: 1, accent: 'var(--accent-emerald)', text: 'var(--accent-emerald-strong)' },
] as const;

/**
 * Visual field-guide cheat sheet showing all 7 Support Abilities, Base Dungeon Switch Highs,
 * and all 6 Maxima Airship Elemental Seal thresholds.
 */
export function FieldActionsAndSwitchesSvg() {
  const titleId = useId();
  const descId = useId();

  return (
    <div className="overflow-x-auto pb-1">
      <svg
        viewBox="0 0 1160 272"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        className="h-auto w-full min-w-[760px]"
      >
        <title id={titleId}>All 7 Field Support Abilities &amp; Puzzle Switch Thresholds</title>
        <desc id={descId}>
          Quick reference for the seven Field Support Abilities (Chill, Flutter, Sizzle, Smash,
          Zap, Joyride, and Stroll) alongside Base Dungeon switch highs and all six Maxima Airship
          Elemental Seal resistance and weight thresholds.
        </desc>

        {/* Outer Frame */}
        <rect
          x="4"
          y="4"
          width="1152"
          height="264"
          rx="12"
          fill="var(--bg-elevated)"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />

        {/* Top Section Label */}
        <text
          x="20"
          y="30"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          7 Field Support Abilities (Keep One of Each Handy in Your Prism Case)
        </text>

        {/* 7 Field Ability Cards */}
        {FIELD_ABILITIES.map((ab, idx) => {
          const x = 18 + idx * 161;
          return (
            <g key={ab.name}>
              <rect
                x={x}
                y="42"
                width="153"
                height="80"
                rx="8"
                fill="var(--bg-folio)"
                stroke={ab.accent}
                strokeWidth="1.4"
              />
              <rect
                x={x}
                y="42"
                width="153"
                height="24"
                rx="8"
                fill={ab.soft}
              />
              <text
                x={x + 10}
                y="58"
                fill={ab.text}
                fontSize="12"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {ab.name}
              </text>
              <text
                x={x + 10}
                y="84"
                fill="var(--text-primary)"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {ab.role}
              </text>
              <text
                x={x + 10}
                y="105"
                fill="var(--text-secondary)"
                fontSize="10"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {ab.mirages}
              </text>
            </g>
          );
        })}

        {/* Bottom Left — Base Dungeon Switch Highs */}
        <rect
          x="18"
          y="138"
          width="330"
          height="116"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--border-gilt)"
          strokeWidth="1.5"
        />
        <text
          x="32"
          y="162"
          fill="var(--accent-prism-strong)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Base Dungeon Switch Highs (14 Total)
        </text>
        <text
          x="32"
          y="186"
          fill="var(--text-primary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Heaviest: Wt 14 · Water 25 (Windswept Mire)
        </text>
        <text
          x="32"
          y="209"
          fill="var(--text-primary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Highest Resist: 150 Fire · Wt 12 (Valley Seven)
        </text>
        <text
          x="32"
          y="232"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Exnine Ordeal 8: 125 Ice · Wt 11 (3 Chests)
        </text>

        {/* Bottom Right — 6 Maxima Airship Elemental Seals */}
        <rect
          x="364"
          y="138"
          width="778"
          height="116"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-royal)"
          strokeWidth="1.6"
        />
        <text
          x="380"
          y="162"
          fill="var(--accent-royal-strong)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          All 6 Maxima Airship Elemental Seals (Unseal the Crystal Tower Throne)
        </text>

        {AIRSHIP_SEALS.map((seal) => {
          const sx = 380 + seal.col * 252;
          const sy = 174 + seal.row * 38;
          return (
            <g key={seal.label}>
              <rect
                x={sx}
                y={sy}
                width="242"
                height="30"
                rx="6"
                fill="var(--bg-inset)"
                stroke={seal.accent}
                strokeWidth="1.2"
              />
              <text
                x={sx + 10}
                y={sy + 19}
                fill={seal.text}
                fontSize="11.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {seal.label}:
              </text>
              <text
                x={sx + 104}
                y={sy + 19}
                fill="var(--text-primary)"
                fontSize="11.5"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {seal.req}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
