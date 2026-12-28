import { Filter, RotateCcw } from 'lucide-react';
import { ALL_SCOPES } from '../../lib/storage';
import type { ScopeTag } from '../../types/guide';
import { SCOPE_OPTIONS } from './scopeUtils';

interface ScopeFilterBarProps {
  activeScopes: readonly ScopeTag[];
  onToggleScope: (scope: ScopeTag) => void;
  onResetScopes: () => void;
  compact?: boolean;
  caption?: string;
}

export function ScopeFilterBar({
  activeScopes,
  onToggleScope,
  onResetScopes,
  compact = false,
  caption,
}: ScopeFilterBarProps) {
  const isNarrowed = activeScopes.length < ALL_SCOPES.length;

  return (
    <div
      role="group"
      aria-label="Scope filters"
      className={compact ? 'space-y-1.5' : 'space-y-2'}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-prism-strong)]">
          <Filter className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Scope Filter</span>
          {isNarrowed && (
            <span className="font-medium normal-case tracking-normal text-[var(--text-muted)]">
              ({activeScopes.length}/{ALL_SCOPES.length} active)
            </span>
          )}
        </span>
        {isNarrowed && (
          <button
            type="button"
            onClick={onResetScopes}
            className="woff-btn-ghost woff-touch inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>All Scopes</span>
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-1.5">
        {SCOPE_OPTIONS.map((opt) => {
          const active = activeScopes.includes(opt.id);
          const isOnlyActive = active && activeScopes.length === 1;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              disabled={isOnlyActive}
              title={
                isOnlyActive
                  ? 'At least one scope must remain active'
                  : `Toggle ${opt.label} scope`
              }
              onClick={() => onToggleScope(opt.id)}
              className={`woff-touch inline-flex items-center rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors disabled:opacity-80 ${
                active
                  ? 'woff-badge-prism'
                  : 'border-[var(--border-control)] bg-[var(--bg-inset)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              {compact ? opt.shortLabel : opt.label}
            </button>
          );
        })}
      </div>

      {caption && <p className="text-xs text-[var(--text-muted)]">{caption}</p>}
    </div>
  );
}
