import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'An unexpected application error occurred.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--gc-bg)] text-[var(--gc-text)]">
          <div className="max-w-lg w-full p-6 rounded-xl border border-[var(--gc-border)] bg-[var(--gc-surface)]">
            <h2 className="text-xl font-serif font-semibold mb-2">
              Something went wrong
            </h2>
            <p className="text-sm text-[var(--gc-text-secondary)] mb-4 break-words">
              {this.state.errorMessage}
            </p>
            <button
              type="button"
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-lg text-xs font-medium bg-[var(--gc-accent)] text-[var(--gc-accent-fg)] cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
