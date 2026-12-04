import {
  COLOR,
  TRANSPARENT_COLOR,
  GRADIENT_COLOR,
  LINEAR_COLOR,
  CONTAINED_BUTTON_COLOR,
  OUTLINED_BUTTON_COLOR,
  TEXT_BUTTON_COLOR,
  GRADIENT_BUTTON_COLOR,
} from './color';
import {
  SIDEBAR_WIDTH,
  SIDEBAR_WIDTH_COLLAPSED,
  HEADER_HEIGHT,
  BREAKPOINTS,
  CONTAINER_MAX_WIDTH,
  CONTAINER_PADDING,
  GRID,
  SPACING_UNIT,
  SPACING,
  SECTION_SPACING,
  FONT_FAMILY,
  FONT_WEIGHT,
  TYPOGRAPHY,
  RADIUS,
  BUTTON_RADIUS,
  INPUT_RADIUS,
  CARD_RADIUS,
  BORDER_WIDTH,
  BORDER,
  FOCUS_RING_OFFSET,
  BOX_SHADOW,
  SIDEBAR_BOX_SHADOW,
  TOOLTIP_BOX_SHADOW,
  ELEVATION,
  BUTTON_SIZE,
  ICON_BUTTON_SIZE,
  INPUT_SIZE,
  ICON_SIZE,
  Z_INDEX,
  MOTION_DURATION,
  MOTION_EASING,
} from './config';

// shadcn/ui has no theme API: this object is the source, and toCssVariables() turns it
// into src/styles/theme.css (CSS variables + Tailwind v4 @theme). Run `npm run theme:css`.

const px = (n) => `${n}px`;
const ms = (n) => `${n}ms`;
const lowerKeys = (obj, fn = (v) => v) =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [k.toLowerCase(), fn(v)]));

const SIZE_KEY = { SMALL: 'sm', MEDIUM: 'md', LARGE: 'lg' };
const bySize = (obj, fn = (v) => v) =>
  Object.fromEntries(Object.entries(obj).map(([k, v]) => [SIZE_KEY[k], fn(v)]));

const toTypography = (t) => ({
  fontSize: px(t.fontSize),
  lineHeight: t.lineHeight,
  fontWeight: t.fontWeight,
  letterSpacing: t.letterSpacing,
  ...(t.textTransform && { textTransform: t.textTransform }),
});

const BUTTON_COLORS = ['primary', 'secondary', 'success', 'error', 'warning', 'info', 'dark'];

// main = contained background, onMain = text on it, ink = text/border of outlined & text buttons
// (status text colours: they keep AA on the hover/active tints).
const BUTTON_PALETTE = {
  primary: { main: COLOR.primary, onMain: COLOR.secondary, ink: COLOR.secondary },
  secondary: { main: COLOR.secondary, onMain: COLOR.white, ink: COLOR.secondary },
  success: { main: COLOR.success, onMain: COLOR.secondary, ink: COLOR.textApproved },
  error: { main: COLOR.error, onMain: COLOR.white, ink: COLOR.textRejected },
  warning: { main: COLOR.warning, onMain: COLOR.secondary, ink: COLOR.textWarning },
  info: { main: COLOR.info, onMain: COLOR.white, ink: COLOR.textPending },
  dark: { main: COLOR.dark, onMain: COLOR.white, ink: COLOR.dark },
};

const theme = {
  cssVariables: {
    light: {
      background: COLOR.background,
      foreground: COLOR.text,
      card: COLOR.white,
      'card-foreground': COLOR.text,
      popover: COLOR.white,
      'popover-foreground': COLOR.text,
      primary: COLOR.primary,
      'primary-foreground': COLOR.secondary,
      'primary-hover': COLOR.primaryHover,
      // shadcn "secondary" = subtle surface; the brand dark colour is "brand-dark".
      secondary: COLOR.indigo[8],
      'secondary-foreground': COLOR.secondary,
      'brand-dark': COLOR.secondary,
      'brand-dark-foreground': COLOR.white,
      muted: COLOR.backgroundDefault,
      'muted-foreground': COLOR.subText,
      'light-text': COLOR.lightText,
      accent: COLOR.indigo[8],
      'accent-foreground': COLOR.secondary,
      destructive: COLOR.error,
      'destructive-foreground': COLOR.white,
      success: COLOR.success,
      'success-foreground': COLOR.secondary,
      warning: COLOR.warning,
      'warning-foreground': COLOR.secondary,
      info: COLOR.info,
      'info-foreground': COLOR.white,
      border: COLOR.border,
      'border-strong': COLOR.borderStrong,
      divider: COLOR.divider,
      input: COLOR.border,
      ring: COLOR.focusRing,
      'disabled-bg': COLOR.backgroundDisabled,
      'disabled-fg': COLOR.textDisabled,
      'disabled-border': COLOR.borderDisabled,
      ...Object.fromEntries(
        Object.entries(LINEAR_COLOR).flatMap(([k, v]) => [
          [`${k}-text`, v.text],
          [`${k}-subtle`, v.background],
          [`${k}-border`, v.linear],
        ]),
      ),
      'menu-item-hover': TRANSPARENT_COLOR.dark,
      'menu-item-selected': COLOR.primary40,
      'menu-item-selected-foreground': COLOR.secondary,
    },
    radius: px(BUTTON_RADIUS),
  },

  screens: Object.fromEntries(
    Object.entries(BREAKPOINTS)
      .filter(([, v]) => v > BREAKPOINTS.XS)
      .map(([k, v]) => [k.toLowerCase(), px(v)]),
  ),

  fontFamily: { sans: FONT_FAMILY.BASE, heading: FONT_FAMILY.HEADING, mono: FONT_FAMILY.MONO },

  fontSize: lowerKeys(TYPOGRAPHY, (t) => [
    px(t.fontSize),
    {
      lineHeight: String(t.lineHeight),
      fontWeight: String(t.fontWeight),
      letterSpacing: t.letterSpacing,
    },
  ]),

  typography: lowerKeys(TYPOGRAPHY, toTypography),

  spacingUnit: SPACING_UNIT,
  spacing: SPACING,

  borderRadius: {
    ...lowerKeys(RADIUS, px),
    button: px(BUTTON_RADIUS),
    input: px(INPUT_RADIUS),
    card: px(CARD_RADIUS),
  },

  boxShadow: {
    sm: ELEVATION.SM,
    md: ELEVATION.MD,
    lg: ELEVATION.LG,
    card: BOX_SHADOW,
    tooltip: TOOLTIP_BOX_SHADOW,
    sidebar: SIDEBAR_BOX_SHADOW,
  },

  zIndex: lowerKeys(Z_INDEX, String),

  transitionDuration: {
    fast: ms(MOTION_DURATION.FAST),
    DEFAULT: ms(MOTION_DURATION.BASE),
    slow: ms(MOTION_DURATION.SLOW),
  },
  transitionTimingFunction: {
    DEFAULT: MOTION_EASING.STANDARD,
    standard: MOTION_EASING.STANDARD,
    enter: MOTION_EASING.ENTER,
    exit: MOTION_EASING.EXIT,
  },

  layout: {
    headerHeight: HEADER_HEIGHT,
    sidebarWidth: SIDEBAR_WIDTH,
    sidebarWidthCollapsed: SIDEBAR_WIDTH_COLLAPSED,
    containerMaxWidth: CONTAINER_MAX_WIDTH,
    containerPadding: lowerKeys(CONTAINER_PADDING),
    sectionSpacing: lowerKeys(SECTION_SPACING),
    grid: GRID,
  },

  iconSize: lowerKeys(ICON_SIZE),

  focus: {
    color: COLOR.focusRing,
    width: BORDER_WIDTH.MEDIUM,
    offset: FOCUS_RING_OFFSET,
    border: BORDER.FOCUS,
  },

  button: {
    colors: BUTTON_COLORS,
    palette: BUTTON_PALETTE,
    color: {
      contained: CONTAINED_BUTTON_COLOR,
      outlined: OUTLINED_BUTTON_COLOR,
      text: TEXT_BUTTON_COLOR,
      gradient: GRADIENT_BUTTON_COLOR,
    },
    gradient: GRADIENT_COLOR,
    size: bySize(BUTTON_SIZE),
    iconSize: bySize(ICON_BUTTON_SIZE),
    radius: BUTTON_RADIUS,
    typography: toTypography(TYPOGRAPHY.BUTTON),
    disabled: {
      background: COLOR.backgroundDisabled,
      text: COLOR.textDisabled,
      border: COLOR.borderDisabled,
    },
  },

  input: {
    size: bySize(INPUT_SIZE),
    radius: INPUT_RADIUS,
    border: BORDER,
    color: {
      border: COLOR.border,
      hover: COLOR.borderStrong,
      focus: COLOR.focusRing,
      error: COLOR.error,
      disabled: COLOR.borderDisabled,
      placeholder: COLOR.lightText,
    },
  },

  menu: {
    zIndex: Z_INDEX.DROPDOWN,
    itemHoverBackground: TRANSPARENT_COLOR.dark,
    itemSelectedBackground: COLOR.primary40,
    itemSelectedText: COLOR.secondary,
    itemSelectedFontWeight: FONT_WEIGHT.SEMIBOLD,
  },
};

const decl = (name, value) => `  --${name}: ${value};`;
const block = (selector, lines) => `${selector} {\n${lines.join('\n')}\n}`;

const toCssVariables = (t = theme) => {
  const root = [
    ...Object.entries(t.cssVariables.light).map(([k, v]) => decl(k, v)),
    decl('radius', t.cssVariables.radius),

    decl('header-height', px(t.layout.headerHeight)),
    decl('sidebar-width', px(t.layout.sidebarWidth)),
    decl('sidebar-width-collapsed', px(t.layout.sidebarWidthCollapsed)),
    decl('container-max-width', px(t.layout.containerMaxWidth)),
    ...Object.entries(t.layout.containerPadding).map(([k, v]) => decl(`container-padding-${k}`, px(v))),
    ...Object.entries(t.layout.sectionSpacing).map(([k, v]) => decl(`section-spacing-${k}`, px(v))),
    decl('grid-columns', t.layout.grid.COLUMNS),
    decl('grid-gutter', px(t.layout.grid.GUTTER)),
    decl('grid-mobile-columns', t.layout.grid.MOBILE_COLUMNS),
    decl('grid-mobile-gutter', px(t.layout.grid.MOBILE_GUTTER)),

    ...Object.entries(t.button.size).flatMap(([k, s]) => [
      decl(`button-${k}-height`, px(s.height)),
      decl(`button-${k}-padding-x`, px(s.paddingX)),
      decl(`button-${k}-gap`, px(s.gap)),
      decl(`button-${k}-font-size`, px(s.fontSize)),
      decl(`button-${k}-icon-size`, px(s.iconSize)),
    ]),
    ...Object.entries(t.button.iconSize).map(([k, v]) => decl(`button-icon-${k}`, px(v))),
    decl('button-font-weight', t.button.typography.fontWeight),
    decl('button-line-height', t.button.typography.lineHeight),
    decl('button-letter-spacing', t.button.typography.letterSpacing),
    decl('button-text-transform', t.button.typography.textTransform),

    ...Object.entries(t.input.size).flatMap(([k, s]) => [
      decl(`input-${k}-height`, px(s.height)),
      decl(`input-${k}-padding-x`, px(s.paddingX)),
      decl(`input-${k}-font-size`, px(s.fontSize)),
    ]),

    decl('focus-ring-width', px(t.focus.width)),
    decl('focus-ring-offset', px(t.focus.offset)),

    ...Object.entries(t.iconSize).map(([k, v]) => decl(`icon-${k}`, px(v))),
    ...Object.entries(t.zIndex).map(([k, v]) => decl(`z-${k}`, v)),
    decl('menu-item-selected-font-weight', t.menu.itemSelectedFontWeight),
    decl('duration-fast', t.transitionDuration.fast),
    decl('duration-base', t.transitionDuration.DEFAULT),
    decl('duration-slow', t.transitionDuration.slow),
  ];

  const themeInline = [
    ...Object.keys(t.cssVariables.light).map((k) => decl(`color-${k}`, `var(--${k})`)),
    decl('breakpoint-*', 'initial'),
    ...Object.entries(t.screens).map(([k, v]) => decl(`breakpoint-${k}`, v)),
    ...Object.entries(t.fontFamily).map(([k, v]) => decl(`font-${k}`, v)),
    ...Object.entries(t.fontSize).flatMap(([k, [size, meta]]) => [
      decl(`text-${k}`, size),
      decl(`text-${k}--line-height`, meta.lineHeight),
      decl(`text-${k}--font-weight`, meta.fontWeight),
      decl(`text-${k}--letter-spacing`, meta.letterSpacing),
    ]),
    decl('spacing', px(t.spacingUnit)),
    ...Object.entries(t.borderRadius).map(([k, v]) => decl(`radius-${k}`, v)),
    ...Object.entries(t.boxShadow).map(([k, v]) => decl(`shadow-${k}`, v)),
    decl('ease-standard', t.transitionTimingFunction.standard),
    decl('ease-enter', t.transitionTimingFunction.enter),
    decl('ease-exit', t.transitionTimingFunction.exit),
    decl('default-transition-duration', t.transitionDuration.DEFAULT),
    decl('default-transition-timing-function', t.transitionTimingFunction.DEFAULT),
    decl('container-page', px(t.layout.containerMaxWidth)),
  ];

  const buttonColors = t.button.colors.map((c) => {
    const p = t.button.palette[c];
    const lines = [
      decl('btn-main', p.main),
      decl('btn-on-main', p.onMain),
      decl('btn-ink', p.ink),
      decl('btn-gradient', t.button.gradient[c]),
    ];
    for (const [variant, states] of Object.entries(t.button.color)) {
      for (const [state, value] of Object.entries(states[c])) {
        lines.push(decl(`btn-${variant}-${state}`, value));
      }
    }
    return block(`  .btn-color-${c}`, lines.map((l) => `  ${l}`)).replace(/\n}$/, '\n  }');
  });

  return [
    '/* AUTO-GENERATED from src/styles/theme.js by scripts/build-theme-css.mjs. Do not edit by hand. */',
    block(':root', root),
    block('@theme inline', themeInline),
    `/* Button colour sets, consumed by src/components/ui/button.jsx */\n@layer components {\n${buttonColors.join('\n\n')}\n}`,
  ].join('\n\n') + '\n';
};

export { toCssVariables, BUTTON_COLORS };
export default theme;
