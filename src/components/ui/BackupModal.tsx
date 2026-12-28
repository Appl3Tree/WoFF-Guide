import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  Download,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { MAX_IMPORT_BYTES } from '../../lib/storage';
import { ModalShell } from './ModalShell';

interface BackupModalProps {
  open: boolean;
  onClose: () => void;
}

function toFriendlyImportError(err: unknown): string {
  const raw = err instanceof Error ? err.message : '';
  const lower = raw.toLowerCase();

  if (lower.includes('sign-in changed')) {
    return 'Your account changed while this window was open. Reopen Backup & Restore and try again.';
  }
  if (lower.includes('empty')) {
    return 'No backup data was found. Choose a saved backup file or paste your backup text first.';
  }
  if (lower.includes('1 mb') || lower.includes('maximum allowed size')) {
    return 'That backup exceeds the 1 MB size limit. Please choose a valid backup exported from this guide.';
  }
  if (lower.includes('different guide')) {
    return 'That backup belongs to a different guide and cannot be restored here.';
  }
  if (lower.includes('unsupported') || lower.includes('version') || lower.includes('format')) {
    return 'This backup file is not recognized or uses an unsupported format.';
  }
  if (
    lower.includes('checklist') ||
    lower.includes('notes') ||
    lower.includes('disallowed') ||
    lower.includes('invalid') ||
    lower.includes('maximum of')
  ) {
    return 'This backup contains damaged or invalid entries and could not be restored.';
  }
  return 'Could not restore that backup. Please use an unmodified backup exported from this guide.';
}

export function BackupModal({ open, onClose }: BackupModalProps) {
  const { exportBackup, importBackup, resetProgress, getAuthGeneration } = useGuideProgress();

  const [pasteText, setPasteText] = useState('');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [busy, setBusy] = useState(false);

  const openedAuthGenRef = useRef<number>(0);
  const sessionRef = useRef<number>(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    sessionRef.current += 1;
    if (open) {
      openedAuthGenRef.current = getAuthGeneration();
    }
    setPasteText('');
    setStatusMessage(null);
    setErrorMessage(null);
    setConfirmReset(false);
    setBusy(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, [open, getAuthGeneration]);

  const handleDownload = () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload = exportBackup();
      const blob = new Blob([payload], { type: 'application/octet-stream' });
      const url = URL.createObjectURL(blob);
      const stamp = new Date().toISOString().slice(0, 10);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = `woff-storybook-backup-${stamp}.json`;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      URL.revokeObjectURL(url);
      setStatusMessage('Backup file downloaded.');
    } catch {
      setErrorMessage(
        'Could not create a backup file right now. Try copying backup text instead.',
      );
    }
  };

  const handleCopy = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const payload = exportBackup();
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(payload);
      setStatusMessage('Backup text copied to your clipboard.');
    } catch {
      setErrorMessage('Could not copy automatically. Download a backup file instead.');
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setErrorMessage(null);
    setStatusMessage(null);
    const activeSession = sessionRef.current;
    const authGen = openedAuthGenRef.current;

    if (file.size > MAX_IMPORT_BYTES) {
      setErrorMessage(
        'That backup exceeds the 1 MB size limit. Please choose a valid backup exported from this guide.',
      );
      return;
    }

    setBusy(true);
    try {
      const text = await file.text();
      if (sessionRef.current !== activeSession) return;
      const summary = importBackup(text, authGen);
      setStatusMessage(
        `Restored ${summary.checkedCount} completed items and ${summary.notesCount} saved notes.`,
      );
    } catch (err) {
      if (sessionRef.current !== activeSession) return;
      setErrorMessage(toFriendlyImportError(err));
    } finally {
      if (sessionRef.current === activeSession) {
        setBusy(false);
      }
    }
  };

  const handlePasteRestore = () => {
    if (busy) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const summary = importBackup(pasteText, openedAuthGenRef.current);
      setPasteText('');
      setStatusMessage(
        `Restored ${summary.checkedCount} completed items and ${summary.notesCount} saved notes.`,
      );
    } catch (err) {
      setErrorMessage(toFriendlyImportError(err));
    }
  };

  const handleConfirmReset = () => {
    if (busy) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      resetProgress(openedAuthGenRef.current);
      setConfirmReset(false);
      setStatusMessage(
        'All checklist progress, bookmarks, reviewed watchpoints, and notes have been cleared.',
      );
    } catch (err) {
      setConfirmReset(false);
      setErrorMessage(toFriendlyImportError(err));
    }
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      closeDisabled={busy}
      title="Backup & Restore Progress"
      subtitle="Export a portable copy of your Grymoire Storybook Codex or restore from an earlier backup."
      maxWidthClass="max-w-xl"
    >
      <div className="space-y-5">
        {errorMessage && (
          <div role="alert" className="woff-callout-rose flex items-start gap-2.5 p-3 text-sm">
            <AlertTriangle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{errorMessage}</p>
          </div>
        )}

        {statusMessage && (
          <div role="status" className="woff-callout-emerald flex items-start gap-2.5 p-3 text-sm">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{statusMessage}</p>
          </div>
        )}

        <section className="space-y-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <h3 className="font-storybook text-sm font-bold text-[var(--accent-royal-strong)]">
            Export Current Progress
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            Saves all completed walkthrough steps, Interventions, Miniventures, chest areas,
            Murkrifts, Secret Areas, Champions, achievements, marginal notes, platform choice, and
            reviewed watchpoints.
          </p>
          <div className="flex flex-wrap gap-2.5 pt-1">
            <button
              type="button"
              disabled={busy}
              onClick={handleDownload}
              className="woff-btn-primary woff-touch inline-flex items-center gap-2 px-4 py-2 text-xs disabled:opacity-60"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Backup File</span>
            </button>
            <button
              type="button"
              disabled={busy}
              onClick={() => void handleCopy()}
              className="woff-btn-ghost woff-touch inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium disabled:opacity-60"
            >
              <ClipboardCopy className="h-4 w-4" aria-hidden="true" />
              <span>Copy Backup Text</span>
            </button>
          </div>
        </section>

        <section className="space-y-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4">
          <h3 className="font-storybook text-sm font-bold text-[var(--accent-prism-strong)]">
            Restore From Backup
          </h3>
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,text/plain"
              disabled={busy}
              onChange={(e) => void handleFileChange(e)}
              className="peer sr-only"
              id="woff-backup-file-upload"
            />
            <label
              htmlFor="woff-backup-file-upload"
              className={`woff-btn-ghost woff-touch inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-royal)] ${
                busy ? 'pointer-events-none opacity-60' : 'cursor-pointer'
              }`}
            >
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Choose Backup File</span>
            </label>
          </div>

          <div className="space-y-2 pt-1">
            <label
              htmlFor="woff-backup-paste-input"
              className="block text-xs font-medium text-[var(--text-secondary)]"
            >
              Or paste previously copied backup text:
            </label>
            <textarea
              id="woff-backup-paste-input"
              rows={3}
              disabled={busy}
              maxLength={MAX_IMPORT_BYTES}
              value={pasteText}
              onChange={(e) => setPasteText(e.target.value)}
              placeholder="Paste exported backup text here…"
              className="woff-control w-full resize-y px-3 py-2 text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] disabled:opacity-60"
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handlePasteRestore}
                disabled={busy || pasteText.trim().length === 0}
                className="woff-btn-active woff-touch px-3.5 py-2 text-xs font-semibold disabled:opacity-50"
              >
                Restore Pasted Backup
              </button>
              {pasteText.length > 0 && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => setPasteText('')}
                  className="woff-btn-ghost woff-touch px-3 py-2 text-xs font-medium disabled:opacity-60"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </section>

        <section className="woff-callout-rose p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-storybook text-sm font-bold text-[var(--accent-rose-strong)]">
                Reset All Progress
              </h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                Clears every checked item, note, route bookmark, and reviewed watchpoint in this
                codex.
              </p>
            </div>
            {!confirmReset && (
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmReset(true)}
                className="woff-btn-ghost woff-touch inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[var(--accent-rose-strong)] disabled:opacity-60"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset All Progress</span>
              </button>
            )}
          </div>

          {confirmReset && (
            <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[var(--accent-rose)] pt-3">
              <p className="w-full text-xs font-semibold text-[var(--text-primary)]">
                Are you sure? Export a backup first if you might want this playthrough back.
              </p>
              <button
                type="button"
                disabled={busy}
                onClick={handleConfirmReset}
                className="woff-btn-primary woff-touch px-3.5 py-2 text-xs font-bold disabled:opacity-60"
              >
                Confirm Full Reset
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => setConfirmReset(false)}
                className="woff-btn-ghost woff-touch px-3.5 py-2 text-xs font-medium disabled:opacity-60"
              >
                Cancel
              </button>
            </div>
          )}
        </section>
      </div>
    </ModalShell>
  );
}

export default BackupModal;
