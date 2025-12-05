import React, { CSSProperties } from 'react';
import { COLORS, SIZES, FONT_WEIGHTS, ANGLE_PRECISION, SHADOWS, LINE_HEIGHTS, TYPOGRAPHY, FALLBACK_ANGLE_DISPLAY } from '../constants';

interface KneeCardProps {
  side: 'Left' | 'Right';
  angle: number;
}

// Formats angle value with validation, returns fallback for invalid values
function formatAngle(angle: number): string {
  if (!Number.isFinite(angle) || isNaN(angle)) return FALLBACK_ANGLE_DISPLAY;
  return angle.toFixed(ANGLE_PRECISION);
}

export const KneeCard = React.memo(({ side, angle }: KneeCardProps) => {
  const formattedAngle = formatAngle(angle);
  const ariaLabel = `${side} knee angle: ${formattedAngle === FALLBACK_ANGLE_DISPLAY ? 'unavailable' : `${formattedAngle} degrees`}`;

  return (
    <article style={styles.card} aria-label={ariaLabel}>
      <h4 style={styles.title}>{side} Knee</h4>
      <div style={styles.display}>
        <div style={styles.value}>{formattedAngle}°</div>
        <div style={styles.label}>Current Angle</div>
      </div>
    </article>
  );
});

KneeCard.displayName = 'KneeCard';

const styles: Record<string, CSSProperties> = {
  card: {
    background: COLORS.BG_CARD,
    border: `2px solid ${COLORS.BORDER}`,
    borderRadius: `${SIZES.BORDER_RADIUS_MD}px`,
    padding: `${SIZES.PADDING_XL}px`,
    textAlign: 'center',
    boxShadow: SHADOWS.CARD_INNER,
  },
  title: {
    fontSize: `${SIZES.FONT_LG}px`,
    fontWeight: FONT_WEIGHTS.SEMIBOLD,
    color: COLORS.TEXT_HEADING,
    margin: `0 0 ${SIZES.PADDING_LG}px 0`,
  },
  display: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: `${SIZES.GAP_SM}px`,
  },
  value: {
    fontSize: `${SIZES.FONT_DISPLAY}px`,
    fontWeight: FONT_WEIGHTS.BOLD,
    color: COLORS.PRIMARY,
    lineHeight: LINE_HEIGHTS.TIGHT,
  },
  label: {
    fontSize: `${SIZES.FONT_SM}px`,
    fontWeight: FONT_WEIGHTS.NORMAL,
    color: COLORS.TEXT_TERTIARY,
    textTransform: 'uppercase',
    letterSpacing: TYPOGRAPHY.LETTER_SPACING_WIDE,
  },
};
