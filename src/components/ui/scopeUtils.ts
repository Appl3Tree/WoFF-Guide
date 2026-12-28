import { ALL_SCOPES } from '../../lib/storage';
import type { ScopeTag } from '../../types/guide';

export interface ScopeOption {
  id: ScopeTag;
  label: string;
  shortLabel: string;
}

export const SCOPE_OPTIONS: readonly ScopeOption[] = [
  { id: 'base', label: 'Base Game', shortLabel: 'Base' },
  { id: 'maxima', label: 'Maxima Content', shortLabel: 'Maxima' },
  { id: 'dlc', label: 'Pre-Maxima DLC', shortLabel: 'DLC' },
  { id: 'postgame', label: 'Postgame & EX', shortLabel: 'Postgame' },
  { id: 'watchpoint', label: 'Watchpoints', shortLabel: 'Watchpoints' },
  { id: 'platform-specific', label: 'Platform Notes', shortLabel: 'Platform' },
];

export function matchesScope(
  tags: readonly ScopeTag[],
  activeScopes: readonly ScopeTag[],
): boolean {
  if (activeScopes.length >= ALL_SCOPES.length) return true;
  if (tags.length === 0) return true;
  return tags.some((tag) => activeScopes.includes(tag));
}
