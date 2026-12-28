import { memo, useEffect, useMemo, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { cleanSpoilerText } from '../../lib/spoiler';

interface SpoilerTextProps {
  text?: string;
  safeText?: string;
  realText?: string;
  revealed?: boolean;
  className?: string;
}

export const SpoilerText = memo(function SpoilerText({
  text,
  safeText,
  realText,
  revealed = false,
  className,
}: SpoilerTextProps) {
  const { state } = useGuideProgress();
  const effectiveSafe = state.preferences.spoilerSafe && !revealed;

  const resolved = useMemo(() => {
    if (safeText !== undefined && realText !== undefined) {
      return effectiveSafe ? cleanSpoilerText(safeText, true) : cleanSpoilerText(realText, false);
    }
    return cleanSpoilerText(text ?? safeText ?? realText ?? '', effectiveSafe);
  }, [text, safeText, realText, effectiveSafe]);

  return <span className={className}>{resolved}</span>;
});

interface SpoilerRevealTitleProps {
  safeText?: string;
  realText: string;
  itemLabel?: string;
  className?: string;
}

/**
 * Renders spoiler-safe text while global Spoiler-Safe is ON, paired with a 44px-tall
 * per-item reveal toggle whenever the unredacted story name differs from the safe label.
 */
export const SpoilerRevealTitle = memo(function SpoilerRevealTitle({
  safeText,
  realText,
  itemLabel,
  className = '',
}: SpoilerRevealTitleProps) {
  const { state } = useGuideProgress();
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (state.preferences.spoilerSafe) {
      setRevealed(false);
    }
  }, [state.preferences.spoilerSafe]);

  const safeClean = useMemo(
    () => cleanSpoilerText(safeText ?? realText, true),
    [safeText, realText],
  );
  const realClean = useMemo(() => cleanSpoilerText(realText, false), [realText]);

  const differs = safeClean.trim().toLowerCase() !== realClean.trim().toLowerCase();
  const canToggle = state.preferences.spoilerSafe && differs;
  const showingReal = !state.preferences.spoilerSafe || revealed;

  return (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span className={className}>{showingReal ? realClean : safeClean}</span>
      {canToggle && (
        <button
          type="button"
          aria-pressed={revealed}
          aria-label={`Reveal plot spoiler for ${itemLabel ?? safeClean}`}
          onClick={(e) => {
            e.stopPropagation();
            setRevealed((prev) => !prev);
          }}
          className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-2.5 py-1.5 font-sans text-xs font-semibold text-[var(--accent-royal-strong)]"
        >
          {revealed ? (
            <>
              <EyeOff className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span aria-hidden="true">Hide plot</span>
            </>
          ) : (
            <>
              <Eye className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span aria-hidden="true">Reveal plot</span>
            </>
          )}
        </button>
      )}
    </span>
  );
});
