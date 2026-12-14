import React from "react";

/**
 * Reusable Error Boundary.
 * Props:
 *  - name:     label shown in fallback + logs (which part of the tree failed)
 *  - fallback: optional (error, reset) => node for a custom fallback UI
 *  - onError:  optional (error, info) callback (e.g. send to a logging service)
 */
export default class ErrorBoundary extends React.Component {
  state = { hasError: false, error: null };

  // Render phase: pick the next state so the NEXT render shows the fallback.
  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  // Commit phase: side effects such as logging.
  componentDidCatch(error, info) {
    console.error(`[ErrorBoundary:${this.props.name || "unnamed"}]`, error, info.componentStack);
    if (this.props.onError) this.props.onError(error, info);
  }

  reset = () => this.setState({ hasError: false, error: null });

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback) return this.props.fallback(this.state.error, this.reset);
    return (
      <div className="fallback" role="alert">
        <strong>{this.props.name || "This section"} failed to load.</strong>
        <p>{this.state.error?.message}</p>
        <button onClick={this.reset}>Try again</button>
      </div>
    );
  }
}

// Reusable mechanism #2: wrap any component with a boundary.
export const withErrorBoundary = (Wrapped, name) => {
  const WithBoundary = (props) => (
    <ErrorBoundary name={name || Wrapped.displayName || Wrapped.name}>
      <Wrapped {...props} />
    </ErrorBoundary>
  );
  WithBoundary.displayName = `withErrorBoundary(${Wrapped.displayName || Wrapped.name})`;
  return WithBoundary;
};
