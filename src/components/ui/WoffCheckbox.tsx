import { memo } from 'react';
import { Check } from 'lucide-react';

interface WoffCheckboxProps {
  id?: string;
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
  disabled?: boolean;
}

/**
 * Tactile hardcover Grymoire Prismarium check stamp with a genuine 44x44px accessible
 * native <input type="checkbox"> hit target for touch, keyboard, and screen readers.
 */
export const WoffCheckbox = memo(function WoffCheckbox({
  id,
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: WoffCheckboxProps) {
  return (
    <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        aria-label={ariaLabel}
        className="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-flex h-6 w-6 items-center justify-center rounded-lg border-2 transition-colors peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--focus-ring)] ${
          checked
            ? 'border-[var(--book-outline)] bg-[var(--accent-royal-btn)] text-[var(--accent-royal-ink)] shadow-[1.5px_1.5px_0_0_var(--book-edge)]'
            : 'border-[var(--border-control)] bg-[var(--bg-folio)] text-transparent shadow-[1.5px_1.5px_0_0_var(--book-edge)] peer-hover:border-[var(--accent-prism)]'
        }`}
      >
        <Check className="h-3.5 w-3.5 stroke-[3.2]" />
      </span>
    </span>
  );
});
