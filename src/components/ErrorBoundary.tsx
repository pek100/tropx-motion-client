import { Component, ErrorInfo, ReactNode, CSSProperties } from 'react';
import { ERROR_THEME, SIZES, FONT_WEIGHTS } from '../constants';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // TODO: Send error to reporting service (e.g., Sentry, LogRocket, or custom service)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={styles.container}>
          <div style={styles.card}>
            <h1 style={styles.title}>Application Error</h1>
            <p style={styles.message}>
              {this.state.error?.message || 'An unexpected error occurred'}
            </p>
            <button
              onClick={() => window.location.reload()}
              style={styles.button}
              aria-label="Reload application to recover from error"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const styles: Record<string, CSSProperties> = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: `${SIZES.PADDING_LG}px`,
    backgroundColor: ERROR_THEME.BG_PRIMARY,
    color: ERROR_THEME.TEXT_PRIMARY,
  },
  card: {
    maxWidth: `${SIZES.MAX_WIDTH_CONTENT}px`,
    padding: `${SIZES.PADDING_XXL}px`,
    backgroundColor: ERROR_THEME.BG_CARD,
    borderRadius: `${SIZES.GAP_SM}px`,
    textAlign: 'center',
  },
  title: {
    fontSize: `${SIZES.FONT_XL}px`,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    marginBottom: `${SIZES.FONT_MD}px`,
    margin: `0 0 ${SIZES.FONT_MD}px 0`,
  },
  message: {
    marginBottom: `${SIZES.PADDING_LG}px`,
    color: ERROR_THEME.TEXT_MUTED,
    margin: `0 0 ${SIZES.PADDING_LG}px 0`,
  },
  button: {
    padding: `${SIZES.PADDING_MD}px ${SIZES.PADDING_LG}px`,
    backgroundColor: ERROR_THEME.BUTTON_BG,
    color: ERROR_THEME.TEXT_PRIMARY,
    border: 'none',
    borderRadius: `${SIZES.BORDER_RADIUS_SM}px`,
    cursor: 'pointer',
    fontSize: `${SIZES.FONT_MD}px`,
    fontWeight: FONT_WEIGHTS.NORMAL,
  },
};
