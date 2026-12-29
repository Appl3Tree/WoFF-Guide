import { Compass, Sparkles, Trophy } from 'lucide-react';
import { PLAYSTYLE_OPTIONS } from '../../lib/companion';
import type { PlaystyleMode } from '../../types/guide';

interface PlaystyleModeSelectorProps {
  value: PlaystyleMode;
  onChange: (mode: PlaystyleMode) => void;
  variant?: 'toolbar' | 'cards' | 'rail';
  ariaLabel?: string;
}

const MODE_ICON = {
  story: Compass,
  platinum: Trophy,
  '100%': Sparkles,
} as const;

export function PlaystyleModeSelector({
  value,
  onChange,
  variant = 'toolbar',
  ariaLabel = 'Playstyle mode selector',
}: PlaystyleModeSelectorProps) {
  if (variant === 'cards') {
    return (
      <div role="group" aria-label={ariaLabel} className="grid gap-2.5 sm:grid-cols-3">
        {PLAYSTYLE_OPTIONS.map((opt) => {
          const active = value === opt.id;
          const Icon = MODE_ICON[opt.id];
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(opt.id)}
              className={`woff-touch flex flex-col items-start gap-1 rounded-xl border-2 p-3 text-left transition-colors ${
                active
                  ? 'woff-btn-active'
                  : 'border-[var(--border-control)] bg-[var(--bg-elevated)] hover:border-[var(--border-gilt)]'
              }`}
            >
              <span className="inline-flex items-center gap-1.5 font-storybook text-xs font-bold text-[var(--text-primary)] sm:text-sm">
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    active
                      ? 'text-[var(--accent-royal-strong)]'
                      : 'text-[var(--accent-prism-strong)]'
                  }`}
                  aria-hidden="true"
                />
                <span>{opt.label}</span>
              </span>
              <span className="text-[11px] font-semibold text-[var(--text-secondary)]">
                {opt.tagline}
              </span>
              <span className="text-[11px] leading-snug text-[var(--text-muted)]">
                {opt.description}
              </span>
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === 'rail') {
    return (
      <div role="group" aria-label={ariaLabel} className="grid grid-cols-3 gap-1">
        {PLAYSTYLE_OPTIONS.map((opt) => {
          const active = value === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              title={opt.label}
              onClick={() => onChange(opt.id)}
              className={`woff-touch rounded-lg border px-1.5 py-1.5 text-center font-storybook text-[11px] font-bold leading-tight transition-colors ${
                active ? 'woff-btn-active' : 'woff-btn-ghost text-[var(--text-secondary)]'
              }`}
            >
              {opt.id === 'story' ? 'Story' : opt.id === 'platinum' ? 'Platinum' : '100%'}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border-2 border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1"
    >
      {PLAYSTYLE_OPTIONS.map((opt) => {
        const active = value === opt.id;
        const Icon = MODE_ICON[opt.id];
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            title={opt.description}
            onClick={() => onChange(opt.id)}
            className={`woff-touch inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-storybook text-xs font-bold transition-colors ${
              active
                ? 'woff-btn-active'
                : 'border-2 border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-folio)] hover:text-[var(--text-primary)]'
            }`}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">{opt.shortLabel}</span>
            <span className="hidden sm:inline">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
