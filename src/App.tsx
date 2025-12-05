import { CSSProperties } from 'react';
import { useWebSocketClient } from './hooks/useWebSocketClient';
import { StatusBar } from './components/StatusBar';
import { KneeCard } from './components/KneeCard';
import { WaitingState } from './components/WaitingState';
import { WS_URL, COLORS, SIZES, FONT_WEIGHTS, SHADOWS, FONTS } from './constants';

export function App() {
  const { isConnected, connectionStatus, motionData, messageCount } = useWebSocketClient(WS_URL);

  return (
    <div style={styles.app}>
      <StatusBar isConnected={isConnected} connectionStatus={connectionStatus} messageCount={messageCount} />
      <main style={styles.container}>
        {!motionData ? (
          <WaitingState isConnected={isConnected} />
        ) : (
          <section style={styles.content} aria-live="polite" aria-label="Motion data display">
            <header style={styles.header}>
              <h3 style={styles.title}>Device: {motionData.deviceName || 'Unknown'}</h3>
            </header>
            <div style={styles.grid} aria-label="Knee angle measurements">
              {motionData.data.left?.current !== undefined && <KneeCard side="Left" angle={motionData.data.left.current} />}
              {motionData.data.right?.current !== undefined && <KneeCard side="Right" angle={motionData.data.right.current} />}
            </div>
            <div style={styles.timestamp} aria-label="Last update timestamp">
              <span style={styles.timestampLabel}>Last Update:</span>
              <span style={styles.timestampValue}>
                {new Date(motionData.data.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  app: {
    minHeight: '100vh',
    width: '100vw',
    background: COLORS.BG_PRIMARY,
    fontFamily: FONTS.SYSTEM,
    display: 'flex',
    flexDirection: 'column',
  },
  container: {
    flex: 1,
    padding: `${SIZES.PADDING_XXL}px ${SIZES.PADDING_LG}px`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    width: '100%',
    maxWidth: `${SIZES.MAX_WIDTH_CONTENT}px`,
    backgroundColor: COLORS.BG_CARD,
    borderRadius: `${SIZES.BORDER_RADIUS_LG}px`,
    padding: `${SIZES.PADDING_XXL}px`,
    boxShadow: SHADOWS.CARD,
    border: `1px solid ${COLORS.BORDER}`,
  },
  header: {
    marginBottom: `${SIZES.PADDING_XL}px`,
    textAlign: 'center',
  },
  title: {
    fontSize: `${SIZES.FONT_XL}px`,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    color: COLORS.TEXT_SECONDARY,
    margin: 0,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: `repeat(auto-fit, minmax(${SIZES.GRID_MIN_WIDTH}px, 1fr))`,
    gap: `${SIZES.GAP_LG}px`,
    marginBottom: `${SIZES.PADDING_XL}px`,
  },
  timestamp: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: `${SIZES.GAP_SM}px`,
    paddingTop: `${SIZES.PADDING_LG}px`,
    borderTop: `1px solid ${COLORS.BORDER}`,
  },
  timestampLabel: {
    fontSize: `${SIZES.FONT_SM}px`,
    color: COLORS.TEXT_MUTED,
    fontWeight: FONT_WEIGHTS.NORMAL,
  },
  timestampValue: {
    fontSize: `${SIZES.FONT_SM}px`,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    fontFamily: FONTS.MONOSPACE,
  },
};
