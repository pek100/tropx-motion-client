import { CSSProperties, useMemo } from 'react';
import { COLORS, SIZES, FONT_WEIGHTS, BORDER_WIDTHS, ANIMATIONS } from '../constants';

interface WaitingStateProps {
  isConnected: boolean;
}

export function WaitingState({ isConnected }: WaitingStateProps) {
  const subtitle = useMemo(() => isConnected
    ? 'Connected - Start streaming from main app'
    : 'Connecting to server...', [isConnected]);

  const ariaLabel = useMemo(() => isConnected
    ? 'Connected to server, waiting for motion data'
    : 'Connecting to server', [isConnected]);

  return (
    <div
      style={styles.container}
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
    >
      <h2 style={styles.title}>Waiting for motion data...</h2>
      <div style={styles.subtitleContainer}>
        {!isConnected && <div style={styles.spinner} aria-hidden="true" role="presentation" />}
        <p style={styles.subtitle}>{subtitle}</p>
      </div>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  container: {
    textAlign: 'center',
    color: COLORS.TEXT_PRIMARY,
  },
  title: {
    fontSize: `${SIZES.FONT_XXL}px`,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    color: COLORS.TEXT_HEADING,
    margin: `0 0 ${SIZES.GAP_MD}px 0`,
  },
  subtitleContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: `${SIZES.GAP_SM}px`,
  },
  subtitle: {
    fontSize: `${SIZES.FONT_MD}px`,
    color: COLORS.TEXT_TERTIARY,
    margin: 0,
  },
  spinner: {
    width: `${SIZES.SPINNER_SM}px`,
    height: `${SIZES.SPINNER_SM}px`,
    border: `${BORDER_WIDTHS.NORMAL}px solid ${COLORS.BORDER}`,
    borderTop: `${BORDER_WIDTHS.NORMAL}px solid ${COLORS.PRIMARY}`,
    borderRadius: '50%',
    animation: ANIMATIONS.SPIN,
  },
};
