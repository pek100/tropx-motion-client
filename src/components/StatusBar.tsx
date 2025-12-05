import React, { CSSProperties, useMemo } from 'react';
import { COLORS, SIZES, FONT_WEIGHTS, SHADOWS, TRANSITIONS, BORDER_WIDTHS } from '../constants';

interface StatusBarProps {
  isConnected: boolean;
  connectionStatus: string;
  messageCount?: number;
}

export const StatusBar = React.memo(function StatusBar({
  isConnected,
  connectionStatus,
  messageCount = 0
}: StatusBarProps) {
  const barStyle = useMemo(() => ({
    ...styles.bar,
    backgroundColor: isConnected ? COLORS.SUCCESS_BG : COLORS.WARNING_BG,
    borderBottomColor: isConnected ? COLORS.SUCCESS : COLORS.WARNING,
  }), [isConnected]);

  const dotStyle = useMemo(() => ({
    ...styles.dot,
    backgroundColor: isConnected ? COLORS.SUCCESS : COLORS.WARNING,
  }), [isConnected]);

  const ariaLabel = useMemo(
    () => `Connection status: ${connectionStatus}. ${isConnected ? `${messageCount} messages received.` : ''}`,
    [connectionStatus, isConnected, messageCount]
  );

  return (
    <header
      style={barStyle}
      role="status"
      aria-live="polite"
      aria-label={ariaLabel}
    >
      <div style={styles.content}>
        <span style={dotStyle} />
        <span style={styles.status}>{connectionStatus}</span>
        {isConnected && (
          <span style={styles.count}>Messages: {messageCount}</span>
        )}
      </div>
    </header>
  );
});

const styles: Record<string, CSSProperties> = {
  bar: {
    padding: `${SIZES.PADDING_STATUS_BAR}px ${SIZES.PADDING_LG}px`,
    borderBottom: `${BORDER_WIDTHS.THIN}px solid`,
    boxShadow: SHADOWS.STATUS_BAR,
    transition: TRANSITIONS.ALL,
  },
  content: {
    display: 'flex',
    alignItems: 'center',
    gap: `${SIZES.GAP_MD}px`,
    maxWidth: `${SIZES.MAX_WIDTH_STATUS}px`,
    margin: '0 auto',
  },
  dot: {
    width: `${SIZES.STATUS_DOT}px`,
    height: `${SIZES.STATUS_DOT}px`,
    borderRadius: SIZES.BORDER_RADIUS_CIRCLE,
  },
  status: {
    fontSize: `${SIZES.FONT_MD}px`,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    color: COLORS.TEXT_PRIMARY,
  },
  count: {
    marginLeft: 'auto',
    fontSize: `${SIZES.FONT_SM}px`,
    color: COLORS.TEXT_SECONDARY,
    fontWeight: FONT_WEIGHTS.NORMAL,
    padding: `${SIZES.PADDING_SM}px ${SIZES.PADDING_MD}px`,
    backgroundColor: COLORS.CHIP_BG,
    borderRadius: `${SIZES.PADDING_MD}px`,
  },
};
