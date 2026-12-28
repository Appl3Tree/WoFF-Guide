import { useId } from 'react';

/**
 * Starter Trio Fire / Ice / Thunder parallel transfiguration lineages + EX Dungeon variants,
 * paired with Silver Star 100-Board Mastery & EX Dungeon Z Area 6 XP farm callouts.
 */
export function PrismariumLineageSvg() {
  const titleId = useId();
  const descId = useId();

  return (
    <div className="overflow-x-auto pb-1">
      <svg
        viewBox="0 0 1160 296"
        role="img"
        aria-labelledby={`${titleId} ${descId}`}
        className="h-auto w-full min-w-[760px]"
      >
        <title id={titleId}>Starter Trio Prismarium Lineages &amp; 100-Board Mastery</title>
        <desc id={descId}>
          Parallel transfiguration trees for Fire (Fritt to Ifrit or Ifreeta and EX C Weeglee to
          Gleefrit), Ice (Bablizz to Shiva or Shivalry and EX A Brrblizz to Shivver), and Thunder
          (Zapt to Ramuh or Ramewl and EX B Joult to Rairamuh), plus Silver Star mastery and EX
          Dungeon Z Area 6 leveling callouts.
        </desc>

        {/* Outer Storybook Frame */}
        <rect
          x="4"
          y="4"
          width="1152"
          height="288"
          rx="12"
          fill="var(--bg-elevated)"
          stroke="var(--border-subtle)"
          strokeWidth="1.5"
        />

        {/* COLUMN 1 — FIRE LINEAGE */}
        <rect
          x="18"
          y="18"
          width="362"
          height="164"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-rose)"
          strokeWidth="1.8"
        />
        <rect
          x="18"
          y="18"
          width="362"
          height="32"
          rx="10"
          fill="var(--accent-rose-soft)"
        />
        <text
          x="32"
          y="39"
          fill="var(--accent-rose-strong)"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Fire Starter Lineage (Nether Nebula &amp; EX C)
        </text>
        <rect
          x="32"
          y="62"
          width="334"
          height="34"
          rx="6"
          fill="var(--bg-inset)"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <text
          x="44"
          y="83"
          fill="var(--text-primary)"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Fritt → Affrite → Ifrit / Ifreeta
        </text>
        <rect
          x="32"
          y="104"
          width="334"
          height="34"
          rx="6"
          fill="var(--accent-rose-soft)"
          stroke="var(--accent-rose)"
          strokeWidth="1"
        />
        <text
          x="44"
          y="125"
          fill="var(--accent-rose-strong)"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EX C: Weeglee → Gleed → Gleefrit
        </text>
        <text
          x="32"
          y="164"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Standalone ★ boards: Ifrit★ &amp; Ifreeta★ (separate entries)
        </text>

        {/* COLUMN 2 — ICE LINEAGE */}
        <rect
          x="399"
          y="18"
          width="362"
          height="164"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-royal)"
          strokeWidth="1.8"
        />
        <rect
          x="399"
          y="18"
          width="362"
          height="32"
          rx="10"
          fill="var(--accent-royal-soft)"
        />
        <text
          x="413"
          y="39"
          fill="var(--accent-royal-strong)"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Ice Starter Lineage (Nether Nebula &amp; EX A)
        </text>
        <rect
          x="413"
          y="62"
          width="334"
          height="34"
          rx="6"
          fill="var(--bg-inset)"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <text
          x="425"
          y="83"
          fill="var(--text-primary)"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Bablizz → Mishiva → Shiva / Shivalry
        </text>
        <rect
          x="413"
          y="104"
          width="334"
          height="34"
          rx="6"
          fill="var(--accent-royal-soft)"
          stroke="var(--accent-royal)"
          strokeWidth="1"
        />
        <text
          x="425"
          y="125"
          fill="var(--accent-royal-strong)"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EX A: Brrblizz → Shivverina → Shivver
        </text>
        <text
          x="413"
          y="164"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Standalone ★ boards: Shiva★ &amp; Shivalry★ (separate entries)
        </text>

        {/* COLUMN 3 — THUNDER LINEAGE */}
        <rect
          x="780"
          y="18"
          width="362"
          height="164"
          rx="10"
          fill="var(--bg-folio)"
          stroke="var(--accent-prism)"
          strokeWidth="1.8"
        />
        <rect
          x="780"
          y="18"
          width="362"
          height="32"
          rx="10"
          fill="var(--accent-prism-soft)"
        />
        <text
          x="794"
          y="39"
          fill="var(--accent-prism-strong)"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Thunder Starter Lineage (Nether Nebula &amp; EX B)
        </text>
        <rect
          x="794"
          y="62"
          width="334"
          height="34"
          rx="6"
          fill="var(--bg-inset)"
          stroke="var(--border-subtle)"
          strokeWidth="1"
        />
        <text
          x="806"
          y="83"
          fill="var(--text-primary)"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Zapt → Zaphr → Ramuh / Ramewl
        </text>
        <rect
          x="794"
          y="104"
          width="334"
          height="34"
          rx="6"
          fill="var(--accent-prism-soft)"
          stroke="var(--accent-prism)"
          strokeWidth="1"
        />
        <text
          x="806"
          y="125"
          fill="var(--accent-prism-strong)"
          fontSize="12"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EX B: Joult → Voultr → Rairamuh
        </text>
        <text
          x="794"
          y="164"
          fill="var(--text-secondary)"
          fontSize="11"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Standalone ★ boards: Ramuh★ &amp; Ramewl★ (separate entries)
        </text>

        {/* BOTTOM CALLOUT LEFT — Silver Star Rule */}
        <rect
          x="18"
          y="198"
          width="552"
          height="80"
          rx="10"
          fill="var(--accent-prism-soft)"
          stroke="var(--border-gilt)"
          strokeWidth="1.4"
        />
        <text
          x="34"
          y="223"
          fill="var(--accent-prism-strong)"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Silver Star Counts for 100-Board Mastery
        </text>
        <text
          x="34"
          y="246"
          fill="var(--text-primary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Master every SP node in one transfiguration line for +1 Silver Star toward Legendary
        </text>
        <text
          x="34"
          y="265"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Caretaker. Gold Stars (100% full genus sync) are optional; prioritize Lv. 45–60 ★ lines.
        </text>

        {/* BOTTOM CALLOUT RIGHT — EX Dungeon Z Farm */}
        <rect
          x="590"
          y="198"
          width="552"
          height="80"
          rx="10"
          fill="var(--accent-emerald-soft)"
          stroke="var(--accent-emerald)"
          strokeWidth="1.4"
        />
        <text
          x="606"
          y="223"
          fill="var(--accent-emerald-strong)"
          fontSize="13"
          fontWeight="700"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          EX Dungeon Z Area 6 — Fastest Lv. 99 Farm
        </text>
        <text
          x="606"
          y="246"
          fill="var(--text-primary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Equip EXP Boost (EX Dungeon A Chest #1) &amp; Lure Mirajewels beside the Area 6 crystal.
        </text>
        <text
          x="606"
          y="265"
          fill="var(--text-secondary)"
          fontSize="11.5"
          fontFamily="Plus Jakarta Sans, sans-serif"
        >
          Rotate 6 reserve Mirages in your active party; keep Mirajewel inventory below 99!
        </text>
      </svg>
    </div>
  );
}
