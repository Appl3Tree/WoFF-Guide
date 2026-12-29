import { useEffect, useId, useRef, type ReactNode, type RefObject } from 'react';
import { X } from 'lucide-react';

let bodyScrollLockCount = 0;

// eslint-disable-next-line react-refresh/only-export-components
export function lockBodyScroll(): () => void {
  bodyScrollLockCount += 1;
  document.body.classList.add('overflow-hidden');
  let released = false;
  return () => {
    if (released) return;
    released = true;
    bodyScrollLockCount = Math.max(0, bodyScrollLockCount - 1);
    if (bodyScrollLockCount === 0) {
      document.body.classList.remove('overflow-hidden');
    }
  };
}

interface ModalShellProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  maxWidthClass?: string;
  headerExtra?: ReactNode;
  closeDisabled?: boolean;
  shouldRestoreFocus?: () => boolean;
  initialFocusRef?: RefObject<HTMLElement | null>;
  children: ReactNode;
}

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'textarea:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getVisibleFocusables(container: HTMLElement): HTMLElement[] {
  const candidates = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return candidates.filter((el) => {
    if (el.hasAttribute('disabled') || el.getAttribute('aria-hidden') === 'true') {
      return false;
    }
    return el.getClientRects().length > 0;
  });
}

export function ModalShell({
  open,
  onClose,
  title,
  subtitle,
  maxWidthClass = 'max-w-xl',
  headerExtra,
  closeDisabled = false,
  shouldRestoreFocus,
  initialFocusRef,
  children,
}: ModalShellProps) {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const onCloseRef = useRef(onClose);
  const closeDisabledRef = useRef(closeDisabled);
  const shouldRestoreFocusRef = useRef(shouldRestoreFocus);
  const initialFocusRefHolder = useRef(initialFocusRef);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    onCloseRef.current = onClose;
    closeDisabledRef.current = closeDisabled;
    shouldRestoreFocusRef.current = shouldRestoreFocus;
    initialFocusRefHolder.current = initialFocusRef;
  }, [onClose, closeDisabled, shouldRestoreFocus, initialFocusRef]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement && document.activeElement !== document.body
        ? document.activeElement
        : null;
    const releaseScrollLock = lockBodyScroll();

    const dialogEl = dialogRef.current;
    if (dialogEl) {
      const preferred = initialFocusRefHolder.current?.current;
      if (
        preferred &&
        dialogEl.contains(preferred) &&
        !preferred.hasAttribute('disabled') &&
        preferred.getAttribute('aria-hidden') !== 'true'
      ) {
        preferred.focus();
      } else {
        const items = getVisibleFocusables(dialogEl);
        const firstFocusable = items[0];
        if (firstFocusable) {
          firstFocusable.focus();
        } else {
          dialogEl.focus();
        }
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.isComposing) return;

      if (e.key === 'Escape') {
        if (!closeDisabledRef.current) {
          e.preventDefault();
          onCloseRef.current();
        }
        return;
      }

      if (e.key !== 'Tab') return;
      const dialog = dialogRef.current;
      if (!dialog) return;

      const items = getVisibleFocusables(dialog);
      if (items.length === 0) {
        e.preventDefault();
        dialog.focus();
        return;
      }

      const first = items[0]!;
      const last = items[items.length - 1]!;
      const active = document.activeElement;

      if (active === dialog || !(active instanceof HTMLElement) || !dialog.contains(active)) {
        e.preventDefault();
        if (e.shiftKey) last.focus();
        else first.focus();
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      releaseScrollLock();
      const restore = shouldRestoreFocusRef.current ? shouldRestoreFocusRef.current() : true;
      if (
        restore &&
        previouslyFocused &&
        previouslyFocused.isConnected &&
        !previouslyFocused.closest('[inert]')
      ) {
        previouslyFocused.focus();
      }
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--scrim)] p-3 sm:p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget && !closeDisabled) {
          onClose();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={subtitle ? descId : undefined}
        tabIndex={-1}
        className={`woff-folio woff-gilt-rule relative flex max-h-[90vh] w-full ${maxWidthClass} flex-col overflow-hidden`}
      >
        <div className="flex items-start justify-between gap-3 border-b-2 border-dashed border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3.5 sm:px-5">
          <div className="min-w-0 flex-1">
            <h2
              id={titleId}
              className="font-storybook text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
            >
              {title}
            </h2>
            {subtitle && (
              <p id={descId} className="mt-0.5 text-xs text-[var(--text-muted)] sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {headerExtra}
            {!closeDisabled && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close dialog"
                className="woff-btn-ghost woff-touch inline-flex h-11 w-11 items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
        <div className="overflow-y-auto px-4 py-4 sm:px-5">{children}</div>
      </div>
    </div>
  );
}
