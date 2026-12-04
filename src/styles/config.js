import { COLOR } from './color';

// ---------- Layout ----------

const SIDEBAR_WIDTH = 260;

const SIDEBAR_WIDTH_COLLAPSED = 62;

const HEADER_HEIGHT = 64;

const BREAKPOINTS = {
  XS: 0,
  SM: 600,
  MD: 768,
  LG: 1200,
  XL: 1536,
};

const MOBILE_BREAKPOINT = '768px';
const MEDIUM_BREAKPOINT = '1150px';
const DESKTOP_BREAKPOINT = '1500px';

// ---------- Container & grid ----------

const CONTAINER_MAX_WIDTH = 1200;

const CONTAINER_PADDING = { MOBILE: 16, TABLET: 24, DESKTOP: 32 };

const GRID = { COLUMNS: 12, GUTTER: 24, MOBILE_COLUMNS: 4, MOBILE_GUTTER: 16 };

// ---------- Spacing (key = multiple of SPACING_UNIT: SPACING[4] = 16px = Tailwind p-4) ----------

const SPACING_UNIT = 4;

const SPACING = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
  24: 96,
};

const SECTION_SPACING = { MOBILE: 48, TABLET: 64, DESKTOP: 96 };

// ---------- Typography (density: Comfortable, base 16px) ----------

const FONT_FAMILY = {
  BASE: '"Geist Variable", "Geist", ui-sans-serif, system-ui, sans-serif',
  HEADING: '"Geist Variable", "Geist", ui-sans-serif, system-ui, sans-serif',
  MONO: '"Geist Mono Variable", "Geist Mono", ui-monospace, SFMono-Regular, Menlo, monospace',
};

const FONT_WEIGHT = { REGULAR: 400, MEDIUM: 500, SEMIBOLD: 600, BOLD: 700 };

const FONT_SIZE_BASE = 16;

const TYPOGRAPHY = {
  H1: { fontSize: 40, lineHeight: 1.2, fontWeight: FONT_WEIGHT.BOLD, letterSpacing: '-0.02em' },
  H2: { fontSize: 32, lineHeight: 1.25, fontWeight: FONT_WEIGHT.BOLD, letterSpacing: '-0.01em' },
  H3: { fontSize: 28, lineHeight: 1.3, fontWeight: FONT_WEIGHT.SEMIBOLD, letterSpacing: '0' },
  H4: { fontSize: 24, lineHeight: 1.35, fontWeight: FONT_WEIGHT.SEMIBOLD, letterSpacing: '0' },
  H5: { fontSize: 20, lineHeight: 1.4, fontWeight: FONT_WEIGHT.SEMIBOLD, letterSpacing: '0' },
  H6: { fontSize: 18, lineHeight: 1.4, fontWeight: FONT_WEIGHT.SEMIBOLD, letterSpacing: '0' },
  SUBTITLE1: { fontSize: 16, lineHeight: 1.5, fontWeight: FONT_WEIGHT.SEMIBOLD, letterSpacing: '0' },
  SUBTITLE2: { fontSize: 14, lineHeight: 1.5, fontWeight: FONT_WEIGHT.SEMIBOLD, letterSpacing: '0' },
  BODY1: { fontSize: 16, lineHeight: 1.5, fontWeight: FONT_WEIGHT.REGULAR, letterSpacing: '0' },
  BODY2: { fontSize: 14, lineHeight: 1.5, fontWeight: FONT_WEIGHT.REGULAR, letterSpacing: '0' },
  CAPTION: { fontSize: 12, lineHeight: 1.4, fontWeight: FONT_WEIGHT.REGULAR, letterSpacing: '0' },
  OVERLINE: {
    fontSize: 12,
    lineHeight: 1.4,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  LABEL: { fontSize: 14, lineHeight: 1.4, fontWeight: FONT_WEIGHT.MEDIUM, letterSpacing: '0' },
  BUTTON: {
    fontSize: 14,
    lineHeight: 1.25,
    fontWeight: FONT_WEIGHT.SEMIBOLD,
    letterSpacing: '0',
    textTransform: 'none',
  },
};

// ---------- Border & radius (style: Medium) ----------

const RADIUS = { NONE: 0, XS: 2, SM: 4, MD: 8, LG: 12, XL: 16, FULL: 9999 };

const BORDER_RADIUS = `${RADIUS.MD}px`;

const BUTTON_RADIUS = RADIUS.MD;

const INPUT_RADIUS = RADIUS.MD;

const CARD_RADIUS = RADIUS.LG;

const BORDER_WIDTH = { NONE: 0, THIN: 1, MEDIUM: 2, THICK: 4 };

const BORDER = {
  DEFAULT: `${BORDER_WIDTH.THIN}px solid ${COLOR.border}`,
  STRONG: `${BORDER_WIDTH.THIN}px solid ${COLOR.borderStrong}`,
  DIVIDER: `${BORDER_WIDTH.THIN}px solid ${COLOR.divider}`,
  FOCUS: `${BORDER_WIDTH.MEDIUM}px solid ${COLOR.focusRing}`,
  ERROR: `${BORDER_WIDTH.THIN}px solid ${COLOR.error}`,
  DISABLED: `${BORDER_WIDTH.THIN}px solid ${COLOR.borderDisabled}`,
};

const FOCUS_RING_OFFSET = 2;

// ---------- Shadow ----------

const BOX_SHADOW = '0px 4px 24px rgba(0, 0, 0, 0.06)';

const SIDEBAR_BOX_SHADOW = '0px 4px 16px 0px rgba(0, 0, 0, 0.16)';

const TOOLTIP_BOX_SHADOW = '0px 4px 15px 0px rgba(44, 63, 88, 0.35)';

const TEXT_SHADOW = '0px 2px 8px rgba(0, 0, 0, 0.16)';

const ELEVATION = {
  NONE: 'none',
  SM: '0px 1px 2px rgba(0, 0, 0, 0.06), 0px 1px 3px rgba(0, 0, 0, 0.1)',
  MD: '0px 4px 12px rgba(0, 0, 0, 0.08)',
  LG: '0px 12px 32px rgba(0, 0, 0, 0.12)',
};

// ---------- Button ----------

const BUTTON_SIZE = {
  SMALL: { height: 32, paddingX: 12, gap: 6, fontSize: 14, iconSize: 16 },
  MEDIUM: { height: 40, paddingX: 16, gap: 8, fontSize: 14, iconSize: 20 },
  LARGE: { height: 48, paddingX: 24, gap: 8, fontSize: 16, iconSize: 20 },
};

const ICON_BUTTON_SIZE = { SMALL: 32, MEDIUM: 40, LARGE: 48 };

// ---------- Input (height = button height of the same size) ----------

const INPUT_SIZE = {
  SMALL: { height: 32, paddingX: 10, fontSize: 14 },
  MEDIUM: { height: 40, paddingX: 12, fontSize: 16 },
  LARGE: { height: 48, paddingX: 16, fontSize: 16 },
};

// ---------- Icon, z-index, motion ----------

const ICON_SIZE = { XS: 12, SM: 16, MD: 20, LG: 24, XL: 32 };

const Z_INDEX = {
  BASE: 0,
  DROPDOWN: 1000,
  STICKY: 1100,
  HEADER: 1200,
  DRAWER: 1250,
  OVERLAY: 1300,
  MODAL: 1400,
  POPOVER: 1500,
  TOAST: 1600,
  TOOLTIP: 1700,
};

const MOTION_DURATION = { FAST: 150, BASE: 250, SLOW: 400 }; // ms

const MOTION_EASING = {
  STANDARD: 'cubic-bezier(0.2, 0, 0, 1)',
  ENTER: 'cubic-bezier(0, 0, 0, 1)',
  EXIT: 'cubic-bezier(0.3, 0, 1, 1)',
};

export {
  SIDEBAR_WIDTH,
  SIDEBAR_WIDTH_COLLAPSED,
  HEADER_HEIGHT,
  BREAKPOINTS,
  MOBILE_BREAKPOINT,
  MEDIUM_BREAKPOINT,
  DESKTOP_BREAKPOINT,
  CONTAINER_MAX_WIDTH,
  CONTAINER_PADDING,
  GRID,
  SPACING_UNIT,
  SPACING,
  SECTION_SPACING,
  FONT_FAMILY,
  FONT_WEIGHT,
  FONT_SIZE_BASE,
  TYPOGRAPHY,
  RADIUS,
  BORDER_RADIUS,
  BUTTON_RADIUS,
  INPUT_RADIUS,
  CARD_RADIUS,
  BORDER_WIDTH,
  BORDER,
  FOCUS_RING_OFFSET,
  BOX_SHADOW,
  SIDEBAR_BOX_SHADOW,
  TOOLTIP_BOX_SHADOW,
  TEXT_SHADOW,
  ELEVATION,
  BUTTON_SIZE,
  ICON_BUTTON_SIZE,
  INPUT_SIZE,
  ICON_SIZE,
  Z_INDEX,
  MOTION_DURATION,
  MOTION_EASING,
};
