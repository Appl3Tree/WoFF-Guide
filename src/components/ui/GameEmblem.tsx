import { memo, useId } from 'react';

interface GameEmblemProps {
  className?: string;
}

/**
 * Hand-crafted original World of Final Fantasy: Maxima main-menu title emblem.
 * Evokes WoFF's whimsical title screen silhouette: an ornate Grymoire Crystal-Key
 * & Prismarium Star-Crest framed by a stacked S / M / L Mirage-Totem silhouette
 * (with crowned mini-Chocobo & Moogle-pom aura) and swirling storybook gold scroll
 * filigree, overlapped by the iconic curved WORLD OF FINAL FANTASY · MAXIMA emblem.
 */
export const GameEmblem = memo(function GameEmblem({ className = '' }: GameEmblemProps) {
  const uid = useId();
  const auraGradId = `${uid}-aura`;
  const skyArcGradId = `${uid}-sky-arc`;
  const maximaGradId = `${uid}-maxima-gold`;
  const keyGradId = `${uid}-key-gold`;
  const prismSkyGradId = `${uid}-prism-sky`;
  const prismGoldGradId = `${uid}-prism-gold`;
  const prismRoseGradId = `${uid}-prism-rose`;

  return (
    <figure
      className={`relative mx-auto flex w-full max-w-[440px] flex-col items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 460 318"
        fill="none"
        role="img"
        aria-label="World of Final Fantasy: Maxima — Grymoire Crystal-Key & S/M/L Mirage-Totem Storybook Emblem"
        className="h-auto w-full drop-shadow-[0_6px_14px_var(--pin-shadow)]"
      >
        <defs>
          <radialGradient id={auraGradId} cx="50%" cy="46%" r="48%">
            <stop offset="0%" stopColor="var(--emblem-gold-glow)" />
            <stop offset="56%" stopColor="var(--emblem-sky-glow)" />
            <stop offset="100%" stopColor="var(--emblem-sky-glow)" stopOpacity="0" />
          </radialGradient>

          <linearGradient id={skyArcGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent-royal)" />
            <stop offset="28%" stopColor="var(--emblem-arc-fill)" />
            <stop offset="72%" stopColor="var(--emblem-arc-fill)" />
            <stop offset="100%" stopColor="var(--accent-royal)" />
          </linearGradient>

          <linearGradient id={maximaGradId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="var(--emblem-gold-start)" />
            <stop offset="58%" stopColor="var(--accent-prism-ribbon)" />
            <stop offset="100%" stopColor="var(--emblem-gold-end)" />
          </linearGradient>

          <linearGradient id={keyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--prism-shine-gold)" />
            <stop offset="52%" stopColor="var(--accent-prism-ribbon)" />
            <stop offset="100%" stopColor="var(--accent-prism)" />
          </linearGradient>

          <linearGradient id={prismSkyGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--prism-shine-sky)" />
            <stop offset="50%" stopColor="var(--accent-royal)" />
            <stop offset="100%" stopColor="var(--accent-royal-strong)" />
          </linearGradient>

          <linearGradient id={prismGoldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--prism-shine-gold)" />
            <stop offset="55%" stopColor="var(--accent-prism-ribbon)" />
            <stop offset="100%" stopColor="var(--accent-prism)" />
          </linearGradient>

          <linearGradient id={prismRoseGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="var(--prism-shine-rose)" />
            <stop offset="55%" stopColor="var(--accent-rose)" />
            <stop offset="100%" stopColor="var(--accent-rose-strong)" />
          </linearGradient>
        </defs>

        {/* Soft Illustrated Storybook Sunburst & Prismarium Glow */}
        <ellipse cx="230" cy="146" rx="205" ry="132" fill={`url(#${auraGradId})`} />

        {/* Outer Ornate Grymoire Storybook Wreath Ring (Double Stitched Gold) */}
        <ellipse
          cx="230"
          cy="146"
          rx="168"
          ry="118"
          fill="var(--bg-elevated)"
          fillOpacity="0.62"
          stroke="var(--border-gilt)"
          strokeWidth="2.4"
        />
        <ellipse
          cx="230"
          cy="146"
          rx="158"
          ry="109"
          fill="none"
          stroke="var(--accent-prism-ribbon)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />

        {/* Swirling Storybook Gold Scroll Filigree (Left & Right Wings) */}
        <g stroke="var(--border-gilt)" strokeWidth="2.3" strokeLinecap="round" fill="none">
          {/* Left flourishes */}
          <path d="M84 126 C52 104 42 74 64 58 C82 45 104 60 94 78 C86 90 70 86 73 74" />
          <path d="M74 168 C40 182 34 218 58 232 C76 242 96 228 88 212 C82 200 68 205 70 216" />
          <path d="M108 66 C130 42 162 32 192 36" />
          {/* Right flourishes */}
          <path d="M376 126 C408 104 418 74 396 58 C378 45 356 60 366 78 C374 90 390 86 387 74" />
          <path d="M386 168 C420 182 426 218 402 232 C384 242 364 228 372 212 C378 200 392 205 390 216" />
          <path d="M352 66 C330 42 298 32 268 36" />
        </g>

        {/* Radiating Prismarium Star-Crest Spires behind the Totem */}
        <g opacity="0.9">
          <path
            d="M230 14 L244 92 L318 68 L266 130 L348 156 L264 176 L298 242 L230 198 L162 242 L196 176 L112 156 L194 130 L142 68 L216 92 Z"
            fill="var(--accent-royal-soft)"
            stroke="var(--accent-royal)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M230 28 L240 100 L300 84 L256 134 L322 156 L254 170 L280 222 L230 186 L180 222 L206 170 L138 156 L204 134 L160 84 L220 100 Z"
            fill="var(--accent-prism-soft)"
            stroke="var(--border-gilt)"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </g>

        {/* Ornate Grymoire Crystal-Key (Vertical Spine) */}
        <g>
          {/* Key Bow — Crowned Prism Star Ring at Top */}
          <circle
            cx="230"
            cy="46"
            r="22"
            fill={`url(#${keyGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="2.2"
          />
          <circle
            cx="230"
            cy="46"
            r="13.5"
            fill="var(--bg-folio)"
            stroke="var(--book-outline)"
            strokeWidth="1.6"
          />
          {/* Crystal-Key Bow Inner Star */}
          <path
            d="M230 34.5 L233.4 42.6 L241.5 46 L233.4 49.4 L230 57.5 L226.6 49.4 L218.5 46 L226.6 42.6 Z"
            fill="var(--accent-royal)"
            stroke="var(--book-outline)"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Key Stem & Ornate Collar */}
          <rect
            x="224"
            y="66"
            width="12"
            height="196"
            rx="5"
            fill={`url(#${keyGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="2"
          />
          {/* Key Filigree Teeth (Bottom Right & Left Symmetrical Crystal Bits) */}
          <path
            d="M236 228 H258 L252 242 H236 Z M236 246 H250 L246 256 H236 Z"
            fill={`url(#${keyGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M224 228 H202 L208 242 H224 Z M224 246 H210 L214 256 H224 Z"
            fill={`url(#${keyGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* Crystal Key Finial Tip */}
          <path
            d="M230 256 L241 271 L230 288 L219 271 Z"
            fill={`url(#${prismSkyGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>

        {/* ============================================================
            Whimsical Stacked S / M / L Mirage-Totem Silhouette Aura
            ============================================================ */}

        {/* Base Tier (L) — Prism-Sky Guardian Totem + Serafie/Guardian Wings */}
        <g>
          {/* Left & Right Storybook Guardian Wing Silhouettes */}
          <path
            d="M158 176 C122 164 102 138 110 116 C118 98 144 108 164 134 C146 138 136 150 144 162 Z"
            fill="var(--accent-royal)"
            fillOpacity="0.88"
            stroke="var(--book-outline)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M302 176 C338 164 358 138 350 116 C342 98 316 108 296 134 C314 138 324 150 316 162 Z"
            fill="var(--accent-royal)"
            fillOpacity="0.88"
            stroke="var(--book-outline)"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* L Prism Crystal */}
          <path
            d="M230 132 L302 176 L230 220 L158 176 Z"
            fill={`url(#${prismSkyGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M230 132 L292 176 L230 180 Z"
            fill="var(--prism-shine-sky)"
            fillOpacity="0.52"
          />
          {/* L Stack Pin Medallion */}
          <circle
            cx="118"
            cy="146"
            r="11.5"
            fill="var(--accent-royal-soft)"
            stroke="var(--book-outline)"
            strokeWidth="1.7"
          />
          <text
            x="118"
            y="150.3"
            textAnchor="middle"
            fontFamily="Fredoka, Nunito, sans-serif"
            fontWeight="700"
            fontSize="11.5"
            fill="var(--accent-royal-strong)"
          >
            L
          </text>
        </g>

        {/* Middle Tier (M) — Honey-Gold Tama-Eared Mirage Totem */}
        <g>
          {/* Charming Tama-inspired fox-ear silhouette aura flanking M prism */}
          <path
            d="M196 114 C180 90 166 86 164 98 C162 110 176 124 192 128 Z"
            fill="var(--prism-shine-gold)"
            stroke="var(--book-outline)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M264 114 C280 90 294 86 296 98 C298 110 284 124 268 128 Z"
            fill="var(--prism-shine-gold)"
            stroke="var(--book-outline)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          {/* M Prism Crystal */}
          <path
            d="M230 92 L284 128 L230 164 L176 128 Z"
            fill={`url(#${prismGoldGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M230 92 L275 128 L230 131 Z"
            fill="var(--prism-shine-gold)"
            fillOpacity="0.62"
          />
          {/* M Stack Pin Medallion */}
          <circle
            cx="342"
            cy="146"
            r="11.5"
            fill="var(--accent-prism-soft)"
            stroke="var(--book-outline)"
            strokeWidth="1.7"
          />
          <text
            x="342"
            y="150.3"
            textAnchor="middle"
            fontFamily="Fredoka, Nunito, sans-serif"
            fontWeight="700"
            fontSize="11.5"
            fill="var(--accent-prism-strong)"
          >
            M
          </text>
        </g>

        {/* Top Tier (S) — Crowned Mini-Chocobo Tuft & Moogle-Pom Silhouette Aura */}
        <g>
          {/* Left whimsical Mini-Chocobo Chick silhouette aura */}
          <g>
            <circle
              cx="188"
              cy="76"
              r="14.5"
              fill="var(--accent-prism-ribbon)"
              stroke="var(--book-outline)"
              strokeWidth="1.7"
            />
            {/* Chocobo head feather tuft */}
            <path
              d="M185 62 C180 54 188 50 191 58 C194 52 200 56 194 63"
              fill="var(--accent-prism-ribbon)"
              stroke="var(--book-outline)"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Cute beak & sparkle eye */}
            <path
              d="M174 75 L167 78 L175 81 Z"
              fill="var(--accent-rose)"
              stroke="var(--icon-ink)"
              strokeWidth="1.3"
              strokeLinejoin="round"
            />
            <circle cx="183" cy="74.5" r="2.1" fill="var(--icon-ink)" />
            <circle cx="182.3" cy="73.8" r="0.7" fill="var(--icon-parchment)" />
          </g>

          {/* Right whimsical Moogle-Pom silhouette aura */}
          <g>
            <circle
              cx="272"
              cy="76"
              r="14.5"
              fill="var(--icon-parchment)"
              stroke="var(--icon-ink)"
              strokeWidth="1.7"
            />
            {/* Moogle ears */}
            <path
              d="M262 65 L259 55 L269 62 Z M282 65 L285 55 L275 62 Z"
              fill="var(--icon-parchment-shade)"
              stroke="var(--icon-ink)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />
            {/* Iconic Moogle pom-pom antenna */}
            <path
              d="M272 62 C272 52 282 47 288 52"
              stroke="var(--border-gilt)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <circle
              cx="290"
              cy="54"
              r="4.5"
              fill="var(--accent-rose)"
              stroke="var(--icon-ink)"
              strokeWidth="1.4"
            />
            {/* Happy closed crescent eyes */}
            <path
              d="M266 76 Q268.5 73.5 271 76 M274 76 Q276.5 73.5 279 76"
              stroke="var(--icon-ink)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <ellipse cx="272.5" cy="79.5" rx="2.6" ry="1.8" fill="var(--accent-rose)" />
          </g>

          {/* Center S Coral-Rose Crown Prism */}
          <path
            d="M230 62 L259 88 L230 114 L201 88 Z"
            fill={`url(#${prismRoseGradId})`}
            stroke="var(--book-outline)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M230 62 L252 88 L230 90 Z"
            fill="var(--prism-shine-rose)"
            fillOpacity="0.6"
          />
          <circle cx="230" cy="88" r="3.4" fill="var(--bg-folio)" />

          {/* Tiny golden storybook crown perched over the S tier */}
          <path
            d="M219 63 L222 52 L230 58 L238 52 L241 63 Z"
            fill="var(--accent-prism-ribbon)"
            stroke="var(--book-outline)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* S Stack Pin Medallion */}
          <circle
            cx="148"
            cy="64"
            r="10.5"
            fill="var(--accent-rose-soft)"
            stroke="var(--book-outline)"
            strokeWidth="1.6"
          />
          <text
            x="148"
            y="68"
            textAnchor="middle"
            fontFamily="Fredoka, Nunito, sans-serif"
            fontWeight="700"
            fontSize="11"
            fill="var(--accent-rose-strong)"
          >
            S
          </text>
        </g>

        {/* Floating Twinkling Prismarium Starlight Motes */}
        <g>
          <path
            d="M116 82 L119 89 L126 92 L119 95 L116 102 L113 95 L106 92 L113 89 Z"
            fill="var(--accent-prism-ribbon)"
            stroke="var(--book-outline)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M344 82 L347 89 L354 92 L347 95 L344 102 L341 95 L334 92 L341 89 Z"
            fill="var(--accent-royal)"
            stroke="var(--book-outline)"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M134 218 L136.5 223.5 L142 226 L136.5 228.5 L134 234 L131.5 228.5 L126 226 L131.5 223.5 Z"
            fill="var(--accent-emerald)"
          />
          <path
            d="M326 218 L328.5 223.5 L334 226 L328.5 228.5 L326 234 L323.5 228.5 L318 226 L323.5 223.5 Z"
            fill="var(--accent-rose)"
          />
          <circle cx="88" cy="146" r="3" fill="var(--accent-prism)" />
          <circle cx="372" cy="146" r="3" fill="var(--accent-prism)" />
        </g>

        {/* ============================================================
            OVERLAPPING OFFICIAL-SILHOUETTE TITLE TYPOGRAPHY
            WORLD (curved L flourish) · Arched Sky Banner "OF" ·
            FINAL FANTASY · Flared Gold "MAXIMA" Ribbon
            ============================================================ */}

        {/* Curved Prism-Sky Storybook Banner Arc behind "OF" */}
        <path
          d="M72 178 Q230 144 388 178 L382 197 Q230 165 78 197 Z"
          fill={`url(#${skyArcGradId})`}
          stroke="var(--book-outline)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M84 182 Q230 151 376 182"
          stroke="var(--prism-shine-sky)"
          strokeWidth="1.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* "WORLD" overlapping the Mirage Totem & Crystal-Key */}
        <text
          x="230"
          y="153"
          textAnchor="middle"
          fontFamily="Fredoka, Nunito, system-ui, sans-serif"
          fontWeight="700"
          fontSize="52"
          letterSpacing="3"
          fill="var(--emblem-ink)"
          stroke="var(--emblem-halo)"
          strokeWidth="7"
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          WORLD
        </text>
        {/* Signature sweeping curved tail flourish beneath the L in WORLD */}
        <path
          d="M250 152 Q272 167 302 153"
          stroke="var(--emblem-halo)"
          strokeWidth="6.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M250 152 Q272 167 302 153"
          stroke="var(--accent-prism)"
          strokeWidth="3.2"
          strokeLinecap="round"
          fill="none"
        />

        {/* "OF" centered inside a jeweled oval seal on the curved sky arc */}
        <ellipse
          cx="230"
          cy="176"
          rx="26"
          ry="13.5"
          fill="var(--bg-folio)"
          stroke="var(--book-outline)"
          strokeWidth="2"
        />
        <text
          x="230"
          y="181.5"
          textAnchor="middle"
          fontFamily="Fredoka, Nunito, system-ui, sans-serif"
          fontWeight="700"
          fontSize="16.5"
          letterSpacing="2"
          fill="var(--accent-royal-strong)"
        >
          OF
        </text>

        {/* "FINAL FANTASY" bold overlapping main band */}
        <text
          x="230"
          y="233"
          textAnchor="middle"
          fontFamily="Fredoka, Nunito, system-ui, sans-serif"
          fontWeight="700"
          fontSize="44"
          letterSpacing="2"
          fill="var(--emblem-ink)"
          stroke="var(--emblem-halo)"
          strokeWidth="7.5"
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          FINAL FANTASY
        </text>

        {/* Twin Storybook Gold Speed-Ribbon Flourishes Flanking "MAXIMA" */}
        <g stroke="var(--border-gilt)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M58 261 L114 265" />
          <path d="M70 270 L116 273" />
          <path d="M84 278 L118 280" />
          <path d="M402 261 L346 265" />
          <path d="M390 270 L344 273" />
          <path d="M376 278 L342 280" />
        </g>

        {/* Curved Warm Gold "MAXIMA" Crest */}
        <text
          x="230"
          y="281"
          textAnchor="middle"
          fontFamily="Fredoka, Nunito, system-ui, sans-serif"
          fontWeight="700"
          fontSize="37"
          letterSpacing="5.5"
          fill={`url(#${maximaGradId})`}
          stroke="var(--book-outline)"
          strokeWidth="4.6"
          strokeLinejoin="round"
          paintOrder="stroke"
        >
          MAXIMA
        </text>

        {/* Bottom Storybook Seal Subtitle */}
        <text
          x="230"
          y="305"
          textAnchor="middle"
          fontFamily="Nunito, system-ui, sans-serif"
          fontWeight="700"
          fontSize="11.5"
          letterSpacing="3.4"
          fill="var(--text-muted)"
        >
          GRYMOIRE STORYBOOK CODEX
        </text>
      </svg>
    </figure>
  );
});
