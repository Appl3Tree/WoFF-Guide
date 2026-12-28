import { useId } from 'react';

/**
 * Theme-adaptive flowchart from Castle Exnine Normal Ending through the Postscript
 * 41-Intervention Gate, True Ending, EX Dungeons, and Maxima Endgame.
 * Spoiler-free title and description.
 */
export function TrueEndingAndExFlowSvg() {
  const titleId = useId();
  const descId = useId();

  return (
    <div className="overflow-x-auto pb-1">
      <svg
        viewBox="0 0 1160 288"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        className="h-auto w-full min-w-[760px]"
      >
        <title id={titleId}>True Ending, EX Dungeons &amp; Maxima Postgame Route</title>
        <desc id={descId}>
          Four-stage completion route from Chapter 21 Castle Exnine Normal Ending through the
          Postscript 41-Intervention Gate, True Ending EX Dungeons A, B, C, and Z, and Maxima
          Postgame challenges, paired with zero-missable and Treasure Tracker reminders.
        </desc>

        <defs>
          <marker
            id="woff-flow-arrow"
            viewBox="0 0 10 10"
            refX="8.5"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto"
          >
            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--border-gilt)" />
          </marker>
        </defs>

        {/* Outer Storybook Board Frame */}
        <rect
          x="4"
          y="4"
          width="1152"
          height="280"
          rx="12"
          fill="var(--bg-elevated)"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />

        {/* STAGE 1 */}
        <rect
          x="18"
          y="18"
          width="250"
          height="144"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-royal)"
          strokeWidth="1.8"
        />
        <rect
          x="18"
          y="18"
          width="250"
          height="32"
          rx="10"
          fill="var(--accent-royal-soft)"
        />
        <text
          x="32"
          y="39"
          fill="var(--accent-royal-strong)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          1. Ch. 21 Castle Exnine
        </text>
        <text
          x="32"
          y="70"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Normal Ending Clear
        </text>
        <text
          x="32"
          y="94"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Clear Castle Exnine finale
        </text>
        <text
          x="32"
          y="115"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Save cleared game data
        </text>
        <text
          x="32"
          y="136"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Reload &amp; answer “No!”
        </text>

        {/* Arrow 1 -> 2 */}
        <line
          x1="270"
          y1="90"
          x2="298"
          y2="90"
          stroke="var(--border-gilt)"
          strokeWidth="2.2"
          markerEnd="url(#woff-flow-arrow)"
        />

        {/* STAGE 2 — Highlighted Gate */}
        <rect
          x="300"
          y="18"
          width="274"
          height="144"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-rose)"
          strokeWidth="2"
        />
        <rect
          x="300"
          y="18"
          width="274"
          height="32"
          rx="10"
          fill="var(--accent-rose-soft)"
        />
        <text
          x="314"
          y="39"
          fill="var(--accent-rose-strong)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          2. Postscript &amp; 41-Quest Gate
        </text>
        <text
          x="314"
          y="70"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          7 Pleiades + Vestiges of Life
        </text>
        <text
          x="314"
          y="94"
          fill="var(--accent-rose-strong)"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • ALL 41 Base Interventions
        </text>
        <text
          x="314"
          y="115"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Finish BEFORE Serafie “Yes”
        </text>
        <text
          x="314"
          y="136"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Unlocks EX A / B / C at once
        </text>

        {/* Arrow 2 -> 3 */}
        <line
          x1="576"
          y1="90"
          x2="604"
          y2="90"
          stroke="var(--border-gilt)"
          strokeWidth="2.2"
          markerEnd="url(#woff-flow-arrow)"
        />

        {/* STAGE 3 */}
        <rect
          x="606"
          y="18"
          width="250"
          height="144"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-prism)"
          strokeWidth="1.8"
        />
        <rect
          x="606"
          y="18"
          width="250"
          height="32"
          rx="10"
          fill="var(--accent-prism-soft)"
        />
        <text
          x="620"
          y="39"
          fill="var(--accent-prism-strong)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          3. True Ending &amp; EX Tier
        </text>
        <text
          x="620"
          y="70"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Operation Salvation Cleared
        </text>
        <text
          x="620"
          y="94"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • 3-Mirage Stacks unlocked
        </text>
        <text
          x="620"
          y="115"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • EX Dungeons A, B, C &amp; Z
        </text>
        <text
          x="620"
          y="136"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • All towns reopen permanently
        </text>

        {/* Arrow 3 -> 4 */}
        <line
          x1="858"
          y1="90"
          x2="886"
          y2="90"
          stroke="var(--border-gilt)"
          strokeWidth="2.2"
          markerEnd="url(#woff-flow-arrow)"
        />

        {/* STAGE 4 */}
        <rect
          x="888"
          y="18"
          width="254"
          height="144"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-emerald)"
          strokeWidth="1.8"
        />
        <rect
          x="888"
          y="18"
          width="254"
          height="32"
          rx="10"
          fill="var(--accent-emerald-soft)"
        />
        <text
          x="902"
          y="39"
          fill="var(--accent-emerald-strong)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          4. Maxima Postgame
        </text>
        <text
          x="902"
          y="70"
          fill="var(--text-primary)"
          fontSize="12.5"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Superbosses &amp; Secret Ending
        </text>
        <text
          x="902"
          y="94"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Hidden Dungeon &amp; 6 Seals
        </text>
        <text
          x="902"
          y="115"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Sealed Dragon &amp; Creator
        </text>
        <text
          x="902"
          y="136"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          • Secret Ending &amp; Time Attacks
        </text>

        {/* BOTTOM CALLOUT LEFT — 41-Intervention Gate */}
        <rect
          x="18"
          y="180"
          width="556"
          height="90"
          rx="10"
          fill="var(--accent-rose-soft)"
          stroke="var(--accent-rose)"
          strokeWidth="1.4"
        />
        <text
          x="34"
          y="206"
          fill="var(--accent-rose-strong)"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          41-Intervention Gate (Saves a Full Final-Boss Replay)
        </text>
        <text
          x="34"
          y="230"
          fill="var(--text-primary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Clear all 41 Base Intervention Quests (82 Arma Gems) before telling Serafie “Yes” for
        </text>
        <text
          x="34"
          y="250"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Operation Salvation. EX Dungeons A, B &amp; C open at once; Free DLC quest is optional.
        </text>

        {/* BOTTOM CALLOUT RIGHT — Zero Permanent Missables + Treasure Tracker */}
        <rect
          x="592"
          y="180"
          width="550"
          height="90"
          rx="10"
          fill="var(--accent-royal-soft)"
          stroke="var(--accent-royal)"
          strokeWidth="1.4"
        />
        <text
          x="608"
          y="206"
          fill="var(--accent-royal-strong)"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Zero Permanent Missables + Maxima Treasure Tracker
        </text>
        <text
          x="608"
          y="230"
          fill="var(--text-primary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Every town, chest, Murkrift, Mirage, and Miniventure remains accessible after True Ending.
        </text>
        <text
          x="608"
          y="250"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Use the postgame Treasure Tracker radar to pinpoint any missed chests out of all 253.
        </text>
      </svg>
    </div>
  );
}
