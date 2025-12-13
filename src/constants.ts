/** WebSocket server connection URL */
export const WS_URL = 'ws://localhost:9080' as const;

/** Decimal precision for angle calculations */
export const ANGLE_PRECISION = 1 as const;

/** Fallback display value for invalid angles */
export const FALLBACK_ANGLE_DISPLAY = '--.-' as const;

/** Application color palette */
export const COLORS = {
  PRIMARY: '#3498db',
  SUCCESS: '#4caf50',
  SUCCESS_BG: '#e8f5e9',
  WARNING: '#ff9800',
  WARNING_BG: '#fff3e0',
  BG_PRIMARY: '#f5f7fa',
  BG_CARD: '#ffffff',
  BORDER: '#e1e8ed',
  TEXT_PRIMARY: '#333',
  TEXT_SECONDARY: '#666',
  TEXT_TERTIARY: '#7f8c8d',
  TEXT_MUTED: '#999',
  TEXT_HEADING: '#2c3e50',
  CHIP_BG: '#f0f0f0',
} as const;

/** Layout and typography sizing constants */
export const SIZES = {
  STATUS_DOT: 12,
  SPINNER_SM: 16,
  ICON_LARGE: 80,
  BORDER_RADIUS_SM: 4,
  BORDER_RADIUS_MD: 12,
  BORDER_RADIUS_LG: 16,
  BORDER_RADIUS_CIRCLE: '50%',
  PADDING_SM: 4,
  PADDING_MD: 12,
  PADDING_STATUS_BAR: 16,
  PADDING_LG: 24,
  PADDING_XL: 32,
  PADDING_XXL: 40,
  GAP_SM: 8,
  GAP_MD: 12,
  GAP_LG: 24,
  FONT_SM: 13,
  FONT_MD: 15,
  FONT_LG: 18,
  FONT_XL: 20,
  FONT_XXL: 28,
  FONT_DISPLAY: 64,
  MAX_WIDTH_CONTENT: 900,
  MAX_WIDTH_STATUS: 1200,
  GRID_MIN_WIDTH: 300,
} as const;

/** Typography font weight definitions */
export const FONT_WEIGHTS = {
  NORMAL: 400,
  SEMIBOLD: 600,
  BOLD: 700,
} as const;

/** Box shadow definitions */
export const SHADOWS = {
  CARD: '0 4px 20px rgba(0, 0, 0, 0.1)',
  CARD_INNER: '0 2px 8px rgba(0, 0, 0, 0.08)',
  STATUS_BAR: '0 1px 3px rgba(0, 0, 0, 0.05)',
} as const;

/** Font family definitions */
export const FONTS = {
  SYSTEM: 'system-ui, -apple-system, sans-serif',
  MONOSPACE: 'monospace',
} as const;

/** CSS animation definitions */
export const ANIMATIONS = {
  SPIN: 'spin 1s linear infinite',
} as const;

/** CSS transition definitions */
export const TRANSITIONS = {
  ALL: 'all 0.3s ease',
} as const;

/** Border width definitions */
export const BORDER_WIDTHS = {
  THIN: 1,
  NORMAL: 2,
  THICK: 3,
} as const;

/** Line height definitions */
export const LINE_HEIGHTS = {
  TIGHT: 1,
  NORMAL: 1.5,
  RELAXED: 1.8,
} as const;

/** Typography styling constants */
export const TYPOGRAPHY = {
  LETTER_SPACING_WIDE: '1px',
} as const;

/** Error boundary theme colors */
export const ERROR_THEME = {
  BG_PRIMARY: '#1a1a1a',
  BG_CARD: '#2a2a2a',
  TEXT_PRIMARY: '#fff',
  TEXT_MUTED: '#999',
  BUTTON_BG: '#007bff',
} as const;

export type ColorKey = keyof typeof COLORS;
export type SizeKey = keyof typeof SIZES;
export type FontWeightKey = keyof typeof FONT_WEIGHTS;
export type ShadowKey = keyof typeof SHADOWS;
export type FontKey = keyof typeof FONTS;
export type AnimationKey = keyof typeof ANIMATIONS;
export type TransitionKey = keyof typeof TRANSITIONS;
export type BorderWidthKey = keyof typeof BORDER_WIDTHS;
export type LineHeightKey = keyof typeof LINE_HEIGHTS;
export type TypographyKey = keyof typeof TYPOGRAPHY;
export type ErrorThemeKey = keyof typeof ERROR_THEME;
