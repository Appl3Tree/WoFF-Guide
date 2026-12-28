import { Component, type ReactNode } from 'react';
import { AlertTriangle, LogOut, RotateCcw } from 'lucide-react';
import { ModalShell } from './ModalShell';

interface ViewBoundaryProps {
  sectionName: string;
  children: ReactNode;
}

interface ViewBoundaryState {
  hasError: boolean;
}

export class ViewBoundary extends Component<ViewBoundaryProps, ViewBoundaryState> {
  state: ViewBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ViewBoundaryState {
    return { hasError: true };
  }

  handleRetry = (): void => {
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <section className="woff-folio woff-gilt-rule p-6 text-center">
          <div className="mx-auto flex max-w-md flex-col items-center gap-3">
            <AlertTriangle
              className="h-8 w-8 text-[var(--accent-rose-strong)]"
              aria-hidden="true"
            />
            <h2 className="font-storybook text-2xl font-bold text-[var(--text-primary)]">
              Unable to display {this.props.sectionName}
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Something interrupted loading this storybook page. Your checklist progress and notes
              remain safely saved.
            </p>
            <button
              type="button"
              onClick={this.handleRetry}
              className="woff-btn-primary woff-touch mt-1 inline-flex items-center gap-2 px-4 py-2.5 text-sm"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Try Again</span>
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

interface ModalErrorBoundaryProps {
  title: string;
  onClose: () => void;
  closeDisabled?: boolean;
  onEmergencySignOut?: () => void;
  children: ReactNode;
}

interface ModalErrorBoundaryState {
  hasError: boolean;
}

export class ModalErrorBoundary extends Component<
  ModalErrorBoundaryProps,
  ModalErrorBoundaryState
> {
  state: ModalErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ModalErrorBoundaryState {
    return { hasError: true };
  }

  handleRetry = (): void => {
    this.setState({ hasError: false });
  };

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <ModalShell
          open={true}
          onClose={this.props.onClose}
          closeDisabled={this.props.closeDisabled}
          title={this.props.title}
          subtitle="This window could not finish loading."
          maxWidthClass="max-w-md"
        >
          <div className="space-y-4">
            <div role="alert" className="woff-callout-rose flex items-start gap-2.5 p-3 text-sm">
              <AlertTriangle
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-rose-strong)]"
                aria-hidden="true"
              />
              <p className="text-[var(--text-primary)]">
                We could not load this dialog right now. Check your connection and try again, or
                close to return to your reading position.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={this.handleRetry}
                className="woff-btn-primary woff-touch inline-flex items-center gap-2 px-4 py-2 text-sm"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Try Again</span>
              </button>
              {!this.props.closeDisabled && (
                <button
                  type="button"
                  onClick={this.props.onClose}
                  className="woff-btn-ghost woff-touch px-4 py-2 text-sm font-medium"
                >
                  Close
                </button>
              )}
              {this.props.closeDisabled && this.props.onEmergencySignOut && (
                <button
                  type="button"
                  onClick={this.props.onEmergencySignOut}
                  className="woff-btn-ghost woff-touch inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign Out Instead</span>
                </button>
              )}
            </div>
          </div>
        </ModalShell>
      );
    }

    return this.props.children;
  }
}
