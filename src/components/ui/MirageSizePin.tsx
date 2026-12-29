import { memo } from 'react';
import type { MirageSize } from '../../types/guide';

interface MirageSizePinProps {
  size: MirageSize;
  showWord?: boolean;
  className?: string;
}

const SIZE_META: Readonly<
  Record<MirageSize, { pinClass: string; fullLabel: string; pips: number }>
> = {
  S: { pinClass: 'woff-pin-s', fullLabel: 'Small', pips: 1 },
  M: { pinClass: 'woff-pin-m', fullLabel: 'Medium', pips: 2 },
  L: { pinClass: 'woff-pin-l', fullLabel: 'Large', pips: 3 },
  XL: { pinClass: 'woff-pin-xl', fullLabel: 'Mega XL', pips: 4 },
};

/**
 * Collectible enamel pin badge for Mirage Stack sizes (S / M / L / XL)
 * with miniature stacked-prism gem icons.
 */
export const MirageSizePin = memo(function MirageSizePin({
  size,
  showWord = false,
  className = '',
}: MirageSizePinProps) {
  const meta = SIZE_META[size];

  return (
    <span
      title={`Stack Size ${size} (${meta.fullLabel})`}
      className={`${meta.pinClass} inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-[11px] font-medium leading-none tracking-tight ${className}`}
    >
      <svg
        width="12"
        height="12"
        viewBox="0 0 16 16"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        {size === 'S' && (
          <path
            d="M8 3 L12.5 8 L8 13 L3.5 8 Z"
            fill="currentColor"
          />
        )}
        {size === 'M' && (
          <>
            <path d="M8 1.5 L11.5 5 L8 8.5 L4.5 5 Z" fill="currentColor" />
            <path d="M8 7.5 L12.5 11.2 L8 15 L3.5 11.2 Z" fill="currentColor" fillOpacity="0.72" />
          </>
        )}
        {size === 'L' && (
          <>
            <path d="M8 0.8 L10.8 3.6 L8 6.4 L5.2 3.6 Z" fill="currentColor" />
            <path d="M8 5.2 L11.8 8.3 L8 11.4 L4.2 8.3 Z" fill="currentColor" fillOpacity="0.82" />
            <path d="M8 9.8 L13 12.7 L8 15.6 L3 12.7 Z" fill="currentColor" fillOpacity="0.6" />
          </>
        )}
        {size === 'XL' && (
          <path
            d="M8 1 L10.1 5.8 L15 8 L10.1 10.2 L8 15 L5.9 10.2 L1 8 L5.9 5.8 Z"
            fill="currentColor"
          />
        )}
      </svg>
      <span>{showWord ? `Size ${size}` : size}</span>
    </span>
  );
});
