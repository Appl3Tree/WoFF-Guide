import { useState } from 'react';
import { AlertTriangle, Cloud, GitMerge, Laptop, LogOut } from 'lucide-react';
import { getProgressLabel } from '../../data/progressLabels';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { ModalShell } from './ModalShell';

export function SyncConflictModal() {
  const { conflict, resolveConflict, signOut, state } = useGuideProgress();
  const [busyChoice, setBusyChoice] = useState<'local' | 'cloud' | 'merge' | 'signout' | null>(
    null,
  );
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!conflict) return null;

  const spoilerSafe = state.preferences.spoilerSafe;
  const localTotal = Object.keys(conflict.localState.checked).length;
  const cloudTotal = Object.keys(conflict.cloudState.checked).length;

  const handleResolve = async (choice: 'local' | 'cloud' | 'merge') => {
    if (busyChoice !== null) return;
    setErrorMessage(null);
    setBusyChoice(choice);
    try {
      await resolveConflict(choice);
    } catch {
      setErrorMessage('Could not finish syncing right now. Please try again in a moment.');
    } finally {
      setBusyChoice(null);
    }
  };

  const handleSignOut = async () => {
    if (busyChoice !== null) return;
    setErrorMessage(null);
    setBusyChoice('signout');
    try {
      await signOut();
    } catch {
      setErrorMessage('Could not sign out right now. Please try again in a moment.');
    } finally {
      setBusyChoice(null);
    }
  };

  return (
    <ModalShell
      open={true}
      onClose={() => {}}
      closeDisabled={true}
      title="Choose How to Combine Your Progress"
      subtitle="This device and your account have different guide progress. Keep one copy or combine both."
      maxWidthClass="max-w-2xl"
    >
      <div className="space-y-4">
        {errorMessage && (
          <div role="alert" className="woff-callout-rose flex items-start gap-2.5 p-3 text-sm">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{errorMessage}</p>
          </div>
        )}

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg border border-[var(--border-control)] bg-[var(--bg-elevated)] p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-prism-strong)]">
              <Laptop className="h-4 w-4" aria-hidden="true" />
              <span>This Device</span>
            </div>
            <p className="mt-1 font-storybook text-lg font-bold tabular-nums text-[var(--text-primary)]">
              {localTotal} completed {localTotal === 1 ? 'item' : 'items'}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              {conflict.addedLocalIds.length}{' '}
              {conflict.addedLocalIds.length === 1 ? 'item' : 'items'} only checked here
            </p>
            {conflict.addedLocalIds.length > 0 && (
              <ul className="mt-2 space-y-1 border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-secondary)]">
                {conflict.addedLocalIds.slice(0, 5).map((id) => (
                  <li key={id} className="truncate">
                    • {getProgressLabel(id, spoilerSafe)}
                  </li>
                ))}
                {conflict.addedLocalIds.length > 5 && (
                  <li className="text-[var(--text-muted)]">
                    + {conflict.addedLocalIds.length - 5} more
                  </li>
                )}
              </ul>
            )}
          </div>

          <div className="rounded-lg border border-[var(--border-control)] bg-[var(--bg-elevated)] p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-royal-strong)]">
              <Cloud className="h-4 w-4" aria-hidden="true" />
              <span>Account Save</span>
            </div>
            <p className="mt-1 font-storybook text-lg font-bold tabular-nums text-[var(--text-primary)]">
              {cloudTotal} completed {cloudTotal === 1 ? 'item' : 'items'}
            </p>
            <p className="text-xs text-[var(--text-secondary)]">
              {conflict.addedCloudIds.length}{' '}
              {conflict.addedCloudIds.length === 1 ? 'item' : 'items'} only checked in your account
            </p>
            {conflict.addedCloudIds.length > 0 && (
              <ul className="mt-2 space-y-1 border-t border-[var(--border-subtle)] pt-2 text-xs text-[var(--text-secondary)]">
                {conflict.addedCloudIds.slice(0, 5).map((id) => (
                  <li key={id} className="truncate">
                    • {getProgressLabel(id, spoilerSafe)}
                  </li>
                ))}
                {conflict.addedCloudIds.length > 5 && (
                  <li className="text-[var(--text-muted)]">
                    + {conflict.addedCloudIds.length - 5} more
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>

        {(conflict.differingNoteKeys.length > 0 || conflict.differingWatchpointIds.length > 0) && (
          <div className="woff-callout-prism space-y-1 p-3 text-xs text-[var(--text-primary)]">
            {conflict.differingNoteKeys.length > 0 && (
              <p>
                • {conflict.differingNoteKeys.length}{' '}
                {conflict.differingNoteKeys.length === 1 ? 'note differs' : 'notes differ'}. Each
                note box holds up to 4,000 characters, so combining two long notes trims them to
                fit. Sign out first and copy any long notes you want in full.
              </p>
            )}
            {conflict.differingWatchpointIds.length > 0 && (
              <p>
                • {conflict.differingWatchpointIds.length}{' '}
                {conflict.differingWatchpointIds.length === 1
                  ? 'warning was marked reviewed in only one save'
                  : 'warnings were marked reviewed in only one save'}.
              </p>
            )}
          </div>
        )}

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <button
            type="button"
            disabled={busyChoice !== null}
            onClick={() => void handleResolve('merge')}
            className="woff-btn-primary woff-touch inline-flex flex-1 items-center justify-center gap-2 px-4 py-2.5 text-sm disabled:opacity-60"
          >
            <GitMerge className="h-4 w-4" aria-hidden="true" />
            <span>{busyChoice === 'merge' ? 'Combining…' : 'Combine Both (Recommended)'}</span>
          </button>
          <button
            type="button"
            disabled={busyChoice !== null}
            onClick={() => void handleResolve('local')}
            className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            <Laptop className="h-4 w-4" aria-hidden="true" />
            <span>{busyChoice === 'local' ? 'Keeping…' : 'Keep This Device’s Save'}</span>
          </button>
          <button
            type="button"
            disabled={busyChoice !== null}
            onClick={() => void handleResolve('cloud')}
            className="woff-btn-ghost woff-touch inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-sm font-semibold disabled:opacity-60"
          >
            <Cloud className="h-4 w-4" aria-hidden="true" />
            <span>{busyChoice === 'cloud' ? 'Loading…' : 'Keep Account Save'}</span>
          </button>
        </div>

        <div className="border-t border-[var(--border-subtle)] pt-3">
          <button
            type="button"
            disabled={busyChoice !== null}
            onClick={() => void handleSignOut()}
            className="woff-btn-ghost woff-touch inline-flex w-full items-center justify-center gap-2 px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] disabled:opacity-60 sm:w-auto"
          >
            <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {busyChoice === 'signout'
                ? 'Signing Out…'
                : 'Sign Out Without Combining Saves'}
            </span>
          </button>
        </div>
      </div>
    </ModalShell>
  );
}

export default SyncConflictModal;
