import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Cloud, LogOut, RefreshCw, ShieldAlert } from 'lucide-react';
import { useGuideProgress } from '../../hooks/useGuideProgress';
import { ModalShell } from './ModalShell';
import { handleTabListKeyDown } from './tabListNav';

interface AuthSyncModalProps {
  open: boolean;
  onClose: () => void;
}

type AuthTab = 'signin' | 'signup' | 'reset';

const AUTH_TABS: readonly { id: AuthTab; label: string }[] = [
  { id: 'signin', label: 'Sign In' },
  { id: 'signup', label: 'Create Account' },
  { id: 'reset', label: 'Reset Password' },
];
const AUTH_TAB_IDS: readonly AuthTab[] = ['signin', 'signup', 'reset'];

function getFriendlySyncLabel(status: string): string {
  switch (status) {
    case 'saved':
      return 'Synced to Cloud';
    case 'saving':
      return 'Saving Changes…';
    case 'loading-cloud':
      return 'Checking Cloud Save…';
    case 'conflict':
      return 'Action Needed';
    case 'error':
      return 'Sync Paused';
    default:
      return 'Saved on This Device';
  }
}

export function AuthSyncModal({ open, onClose }: AuthSyncModalProps) {
  const {
    user,
    firebaseEnabled,
    syncStatus,
    syncError,
    ensureAuthReady,
    signInEmail,
    signUpEmail,
    resetPassword,
    signInGoogle,
    signOut,
    retrySync,
    clearSyncError,
  } = useGuideProgress();

  const [activeTab, setActiveTab] = useState<AuthTab>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      void ensureAuthReady();
    } else {
      setPassword('');
      setLocalError(null);
      setNotice(null);
      setBusy(false);
    }
  }, [open, ensureAuthReady]);

  const handleClose = () => {
    setPassword('');
    setLocalError(null);
    setNotice(null);
    onClose();
  };

  const handleTabChange = (next: AuthTab) => {
    if (busy) return;
    setActiveTab(next);
    setPassword('');
    setLocalError(null);
    setNotice(null);
    clearSyncError();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setLocalError(null);
    setNotice(null);
    clearSyncError();

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setLocalError('Please enter your email address.');
      return;
    }

    if (activeTab === 'signup' && (password.length < 10 || password.trim().length === 0)) {
      setLocalError(
        'Please choose a password of at least 10 characters (cannot be spaces only).',
      );
      return;
    }

    if (activeTab === 'signin' && (password.length < 6 || password.trim().length === 0)) {
      setLocalError('Please enter your password (at least 6 characters).');
      return;
    }

    setBusy(true);
    try {
      if (activeTab === 'signin') {
        await signInEmail(trimmedEmail, password);
        setPassword('');
        handleClose();
      } else if (activeTab === 'signup') {
        await signUpEmail(trimmedEmail, password);
        setPassword('');
        handleClose();
      } else {
        await resetPassword(trimmedEmail);
        setNotice(
          'If an account exists for that email, a password reset link is on its way. Check your inbox and spam folder.',
        );
      }
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Unable to complete that request right now.';
      setLocalError(msg);
    } finally {
      setBusy(false);
    }
  };

  const handleGoogleSignIn = async () => {
    if (busy) return;
    setPassword('');
    setLocalError(null);
    setNotice(null);
    clearSyncError();
    setBusy(true);
    try {
      await signInGoogle();
      handleClose();
    } catch (err) {
      const msg =
        err instanceof Error ? err.message : 'Google sign-in could not be completed.';
      setLocalError(msg);
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    if (busy) return;
    setLocalError(null);
    setNotice(null);
    setBusy(true);
    try {
      await signOut();
      setEmail('');
      setPassword('');
      setNotice('You have signed out. Your progress remains safely saved on this device.');
    } catch {
      setLocalError('Could not sign out right now. Please try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleRetrySync = async () => {
    if (busy) return;
    setLocalError(null);
    setBusy(true);
    try {
      await retrySync();
      setNotice('Sync check completed.');
    } catch {
      setLocalError(
        'Could not reach cloud sync right now. Your progress stays saved on this device.',
      );
    } finally {
      setBusy(false);
    }
  };

  const displayError = localError ?? syncError;

  return (
    <ModalShell
      open={open}
      onClose={handleClose}
      closeDisabled={busy}
      title="Save & Cloud Sync"
      subtitle="Your checklist, marginal notes, bookmarks, and settings save automatically on this device. Sign in to sync across devices."
      maxWidthClass="max-w-lg"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5">
          <div className="flex items-center gap-2 text-sm font-medium text-[var(--text-primary)]">
            <Cloud className="h-4 w-4 text-[var(--accent-royal-strong)]" aria-hidden="true" />
            <span>Status: {getFriendlySyncLabel(syncStatus)}</span>
          </div>
          {user && (
            <span className="woff-badge-emerald rounded-md px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider">
              Signed In
            </span>
          )}
        </div>

        {displayError && (
          <div role="alert" className="woff-callout-rose flex items-start gap-2.5 p-3 text-sm">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{displayError}</p>
          </div>
        )}

        {notice && (
          <div role="status" className="woff-callout-emerald flex items-start gap-2.5 p-3 text-sm">
            <CheckCircle2
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-emerald-strong)]"
              aria-hidden="true"
            />
            <p className="text-[var(--text-primary)]">{notice}</p>
          </div>
        )}

        {!firebaseEnabled ? (
          <div className="woff-callout-prism space-y-2 p-4 text-sm text-[var(--text-primary)]">
            <p className="font-semibold">Automatic Device Saving Is Active</p>
            <p className="text-[var(--text-secondary)]">
              Cloud sync is not configured for this copy of the guide. Every completed step, chest
              area, quest, note, platform choice, and bookmark saves automatically in this browser,
              and you can move your progress between devices anytime using Backup &amp; Restore.
            </p>
          </div>
        ) : user ? (
          <div className="space-y-4">
            <div className="woff-inset p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Signed-In Account
              </p>
              <p className="mt-1 break-all text-sm font-semibold text-[var(--text-primary)]">
                {user.email ?? user.displayName ?? 'Cloud Sync Account'}
              </p>
              <p className="mt-2 text-xs text-[var(--text-secondary)]">
                Updates sync automatically while online. Signing out flushes pending changes before
                switching back to guest progress on this device.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleRetrySync()}
                className="woff-btn-ghost woff-touch inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium disabled:opacity-60"
              >
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                <span>Sync Now</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => void handleSignOut()}
                className="woff-btn-ghost woff-touch inline-flex items-center gap-2 px-3.5 py-2 text-sm font-medium text-[var(--accent-rose-strong)] disabled:opacity-60"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div
              role="tablist"
              aria-label="Account options"
              onKeyDown={(e) =>
                handleTabListKeyDown(e, AUTH_TAB_IDS, activeTab, handleTabChange, 'auth')
              }
              className="grid grid-cols-3 gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-inset)] p-1"
            >
              {AUTH_TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`auth-tab-${tab.id}`}
                    type="button"
                    role="tab"
                    disabled={busy}
                    aria-selected={selected}
                    aria-controls={`auth-panel-${tab.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => handleTabChange(tab.id)}
                    className={`woff-touch rounded-md px-2.5 py-2 text-xs font-bold transition-colors ${
                      selected
                        ? 'woff-btn-active'
                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div
              id={`auth-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`auth-tab-${activeTab}`}
            >
              <form onSubmit={(e) => void handleSubmit(e)} className="space-y-3.5">
                <div>
                  <label
                    htmlFor="auth-email-input"
                    className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="auth-email-input"
                    type="email"
                    required
                    disabled={busy}
                    autoComplete="email"
                    maxLength={254}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="woff-control w-full px-3 py-2 text-sm disabled:opacity-60"
                  />
                </div>

                {activeTab !== 'reset' && (
                  <div>
                    <label
                      htmlFor="auth-password-input"
                      className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]"
                    >
                      Password
                    </label>
                    <input
                      id="auth-password-input"
                      type="password"
                      required
                      disabled={busy}
                      autoComplete={
                        activeTab === 'signup' ? 'new-password' : 'current-password'
                      }
                      minLength={activeTab === 'signup' ? 10 : 6}
                      maxLength={128}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={
                        activeTab === 'signup'
                          ? 'At least 10 characters'
                          : 'Enter your password'
                      }
                      className="woff-control w-full px-3 py-2 text-sm disabled:opacity-60"
                    />
                    {activeTab === 'signup' && (
                      <p className="mt-1 text-xs text-[var(--text-muted)]">
                        Use at least 10 characters to protect your synced codex.
                      </p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="woff-btn-primary woff-touch w-full px-4 py-2.5 text-sm disabled:opacity-60"
                >
                  {busy
                    ? 'Working…'
                    : activeTab === 'signin'
                      ? 'Sign In & Sync'
                      : activeTab === 'signup'
                        ? 'Create Account & Sync'
                        : 'Send Reset Link'}
                </button>
              </form>
            </div>

            {activeTab !== 'reset' && (
              <>
                <div className="flex items-center gap-3 text-xs text-[var(--text-muted)]">
                  <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                  <span>or</span>
                  <span className="h-px flex-1 bg-[var(--border-subtle)]" />
                </div>

                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void handleGoogleSignIn()}
                  className="woff-btn-ghost woff-touch flex w-full items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold disabled:opacity-60"
                >
                  <span>Continue with Google</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </ModalShell>
  );
}

export default AuthSyncModal;
