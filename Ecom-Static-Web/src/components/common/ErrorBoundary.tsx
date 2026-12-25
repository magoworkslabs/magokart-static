import { Component, type ReactNode } from 'react';
import { SECURITY_CONFIG } from '../../constants/security.constants';

interface ErrorBoundaryProps {
  readonly children: ReactNode;
  readonly fallbackTitle?: string;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public override state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public override componentDidCatch(): void {
    // Error captured cleanly without exposing internal stack traces to end users.
  }

  private handleReset = (): void => {
    this.setState({ hasError: false });
  };

  public override render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="container" style={{ paddingBlock: '3rem' }}>
          <div className="error-fallback" role="alert">
            <h3>{this.props.fallbackTitle ?? 'Section temporarily unavailable'}</h3>
            <p>{SECURITY_CONFIG.errorMessages.genericError}</p>
            <button type="button" className="btn btn-secondary btn-sm" onClick={this.handleReset}>
              Try Again
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
