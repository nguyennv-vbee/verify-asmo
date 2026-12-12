const COLOR = {
  // Brand
  primary: '#213F9A',
  primaryHover: '#1E398B',
  primary40: 'rgba(33, 63, 154, 0.4)',
  secondary: '#00387A',

  // Brand blue ramp, lightest (highlight) to darkest (bottom-right edge)
  blueLightest: '#B8E2F9',
  blueBright: '#00A3D9',
  blueMedium: '#0090CF',
  blueMid: '#006EAD',
  blueDark: '#004A89',
  blueDarkest: '#00387A',

  // Surfaces
  white: '#FFFFFF',
  background: '#F8F8F8',
  backgroundDefault: '#F4F5F7',

  // Text
  text: '#242424',
  subText: '#6E6B7B',
  lightText: '#71707A',

  // Borders
  border: '#8A8799',
  borderStrong: '#5F5C6E',
  divider: '#E9ECEF',

  // Functional
  success: '#34C759',
  error: '#D70015',
  warning: '#FF9500',
  info: '#0066D6',
  dark: '#4B4B4B',
  light: '#BABFC7',

  // Disabled & focus
  backgroundDisabled: 'rgba(0, 0, 0, 0.08)',
  textDisabled: 'rgba(0, 0, 0, 0.48)',
  borderDisabled: 'rgba(0, 0, 0, 0.16)',
  focusRing: '#213F9A',

  // Status text: AA on its own background and on 0.2 tints (also the ink of outlined/text buttons)
  textPending: '#005ABC',
  textApproved: '#1F7535',
  textRejected: '#B50012',
  textWarning: '#945600',
  backgroundPending: 'rgba(0, 102, 214, 0.08)',
  backgroundApproved: 'rgba(52, 199, 89, 0.08)',
  backgroundRejected: 'rgba(215, 0, 21, 0.08)',
  backgroundWarning: 'rgba(255, 149, 0, 0.08)',

  // Opacity scales: key = opacity in percent
  blue: {
    default: '#213F9A',
    4: 'rgba(33, 63, 154, 0.04)',
    8: 'rgba(33, 63, 154, 0.08)',
    12: 'rgba(33, 63, 154, 0.12)',
    16: 'rgba(33, 63, 154, 0.16)',
    24: 'rgba(33, 63, 154, 0.24)',
    32: 'rgba(33, 63, 154, 0.32)',
    48: 'rgba(33, 63, 154, 0.48)',
    64: 'rgba(33, 63, 154, 0.64)',
    80: 'rgba(33, 63, 154, 0.8)',
    100: 'rgba(33, 63, 154, 1)',
  },

  navy: {
    default: '#00387A',
    4: 'rgba(0, 56, 122, 0.04)',
    8: 'rgba(0, 56, 122, 0.08)',
    12: 'rgba(0, 56, 122, 0.12)',
    16: 'rgba(0, 56, 122, 0.16)',
    24: 'rgba(0, 56, 122, 0.24)',
    32: 'rgba(0, 56, 122, 0.32)',
    48: 'rgba(0, 56, 122, 0.48)',
    64: 'rgba(0, 56, 122, 0.64)',
    80: 'rgba(0, 56, 122, 0.8)',
    100: 'rgba(0, 56, 122, 1)',
  },

  black: {
    default: '#000000',
    4: 'rgba(0, 0, 0, 0.04)',
    8: 'rgba(0, 0, 0, 0.08)',
    12: 'rgba(0, 0, 0, 0.12)',
    16: 'rgba(0, 0, 0, 0.16)',
    24: 'rgba(0, 0, 0, 0.24)',
    32: 'rgba(0, 0, 0, 0.32)',
    48: 'rgba(0, 0, 0, 0.48)',
    64: 'rgba(0, 0, 0, 0.64)',
    80: 'rgba(0, 0, 0, 0.8)',
    100: 'rgba(0, 0, 0, 1)',
  },

  whiteAlpha: {
    default: '#FFFFFF',
    4: 'rgba(255, 255, 255, 0.04)',
    8: 'rgba(255, 255, 255, 0.08)',
    12: 'rgba(255, 255, 255, 0.12)',
    16: 'rgba(255, 255, 255, 0.16)',
    24: 'rgba(255, 255, 255, 0.24)',
    32: 'rgba(255, 255, 255, 0.32)',
    48: 'rgba(255, 255, 255, 0.48)',
    64: 'rgba(255, 255, 255, 0.64)',
    80: 'rgba(255, 255, 255, 0.8)',
    100: 'rgba(255, 255, 255, 1)',
  },

  label: {
    default: '#3C3C43',
    4: 'rgba(60, 60, 67, 0.04)',
    8: 'rgba(60, 60, 67, 0.08)',
    12: 'rgba(60, 60, 67, 0.12)',
    16: 'rgba(60, 60, 67, 0.16)',
    24: 'rgba(60, 60, 67, 0.24)',
    32: 'rgba(60, 60, 67, 0.32)',
    48: 'rgba(60, 60, 67, 0.48)',
    64: 'rgba(60, 60, 67, 0.64)',
    80: 'rgba(60, 60, 67, 0.8)',
    100: 'rgba(60, 60, 67, 1)',
  },

  functionalGreen: {
    default: '#34C759',
    4: 'rgba(52, 199, 89, 0.04)',
    8: 'rgba(52, 199, 89, 0.08)',
    12: 'rgba(52, 199, 89, 0.12)',
    16: 'rgba(52, 199, 89, 0.16)',
    24: 'rgba(52, 199, 89, 0.24)',
    32: 'rgba(52, 199, 89, 0.32)',
    48: 'rgba(52, 199, 89, 0.48)',
    64: 'rgba(52, 199, 89, 0.64)',
    80: 'rgba(52, 199, 89, 0.8)',
    100: 'rgba(52, 199, 89, 1)',
  },

  functionalRed: {
    default: '#D70015',
    4: 'rgba(215, 0, 21, 0.04)',
    8: 'rgba(215, 0, 21, 0.08)',
    12: 'rgba(215, 0, 21, 0.12)',
    16: 'rgba(215, 0, 21, 0.16)',
    24: 'rgba(215, 0, 21, 0.24)',
    32: 'rgba(215, 0, 21, 0.32)',
    48: 'rgba(215, 0, 21, 0.48)',
    64: 'rgba(215, 0, 21, 0.64)',
    80: 'rgba(215, 0, 21, 0.8)',
    100: 'rgba(215, 0, 21, 1)',
  },

  functionalOrange: {
    default: '#FF9500',
    4: 'rgba(255, 149, 0, 0.04)',
    8: 'rgba(255, 149, 0, 0.08)',
    12: 'rgba(255, 149, 0, 0.12)',
    16: 'rgba(255, 149, 0, 0.16)',
    24: 'rgba(255, 149, 0, 0.24)',
    32: 'rgba(255, 149, 0, 0.32)',
    48: 'rgba(255, 149, 0, 0.48)',
    64: 'rgba(255, 149, 0, 0.64)',
    80: 'rgba(255, 149, 0, 0.8)',
    100: 'rgba(255, 149, 0, 1)',
  },

  functionalBlue: {
    default: '#0066D6',
    4: 'rgba(0, 102, 214, 0.04)',
    8: 'rgba(0, 102, 214, 0.08)',
    12: 'rgba(0, 102, 214, 0.12)',
    16: 'rgba(0, 102, 214, 0.16)',
    24: 'rgba(0, 102, 214, 0.24)',
    32: 'rgba(0, 102, 214, 0.32)',
    48: 'rgba(0, 102, 214, 0.48)',
    64: 'rgba(0, 102, 214, 0.64)',
    80: 'rgba(0, 102, 214, 0.8)',
    100: 'rgba(0, 102, 214, 1)',
  },
};

const TRANSPARENT_COLOR = {
  primary: 'rgba(33, 63, 154, 0.16)',
  secondary: 'rgba(0, 56, 122, 0.08)',
  success: 'rgba(52, 199, 89, 0.12)',
  error: 'rgba(215, 0, 21, 0.12)',
  warning: 'rgba(255, 149, 0, 0.12)',
  info: 'rgba(0, 102, 214, 0.12)',
  dark: 'rgba(75, 75, 75, 0.08)',
  light: 'rgba(186, 191, 199, 0.16)',
};

const GRADIENT_COLOR = {
  primary: 'linear-gradient(135deg, #213F9A 0%, #1A327B 100%)',
  secondary: 'linear-gradient(135deg, #29588F 0%, #00387A 100%)',
  success: 'linear-gradient(135deg, #54D074 0%, #34C759 100%)',
  error: 'linear-gradient(135deg, #D70015 0%, #AC0011 100%)',
  warning: 'linear-gradient(135deg, #FFA629 0%, #FF9500 100%)',
  info: 'linear-gradient(135deg, #0066D6 0%, #0052AB 100%)',
  dark: 'linear-gradient(135deg, #686868 0%, #4B4B4B 100%)',
};

const LINEAR_COLOR = {
  info: {
    text: '#005ABC',
    background: 'rgba(0, 102, 214, 0.08)',
    linear: 'rgba(0, 102, 214, 0.16)',
  },
  success: {
    text: '#1F7535',
    background: 'rgba(52, 199, 89, 0.08)',
    linear: 'rgba(52, 199, 89, 0.16)',
  },
  error: {
    text: '#B50012',
    background: 'rgba(215, 0, 21, 0.08)',
    linear: 'rgba(215, 0, 21, 0.16)',
  },
  warning: {
    text: '#945600',
    background: 'rgba(255, 149, 0, 0.08)',
    linear: 'rgba(255, 149, 0, 0.16)',
  },
};

const CONTAINED_BUTTON_COLOR = {
  primary: {
    hover: '#1E398B',
    active: '#1C3581',
    focus: '#1C3581',
  },
  secondary: {
    hover: '#1F508A',
    active: '#003069',
    focus: '#003069',
  },
  success: {
    hover: '#4CCE6D',
    active: '#2DAB4D',
    focus: '#2DAB4D',
  },
  error: {
    hover: '#C20013',
    active: '#B50012',
    focus: '#B50012',
  },
  warning: {
    hover: '#FFA21F',
    active: '#DB8000',
    focus: '#DB8000',
  },
  info: {
    hover: '#005CC1',
    active: '#0056B4',
    focus: '#0056B4',
  },
  dark: {
    hover: '#616161',
    active: '#414141',
    focus: '#414141',
  },
};

const OUTLINED_BUTTON_COLOR = {
  primary: {
    hover: 'rgba(33, 63, 154, 0.08)',
    active: 'rgba(33, 63, 154, 0.2)',
    focus: 'rgba(33, 63, 154, 0.2)',
  },
  secondary: {
    hover: 'rgba(0, 56, 122, 0.08)',
    active: 'rgba(0, 56, 122, 0.2)',
    focus: 'rgba(0, 56, 122, 0.2)',
  },
  success: {
    hover: 'rgba(52, 199, 89, 0.08)',
    active: 'rgba(52, 199, 89, 0.2)',
    focus: 'rgba(52, 199, 89, 0.2)',
  },
  error: {
    hover: 'rgba(215, 0, 21, 0.08)',
    active: 'rgba(215, 0, 21, 0.2)',
    focus: 'rgba(215, 0, 21, 0.2)',
  },
  warning: {
    hover: 'rgba(255, 149, 0, 0.08)',
    active: 'rgba(255, 149, 0, 0.2)',
    focus: 'rgba(255, 149, 0, 0.2)',
  },
  info: {
    hover: 'rgba(0, 102, 214, 0.08)',
    active: 'rgba(0, 102, 214, 0.2)',
    focus: 'rgba(0, 102, 214, 0.2)',
  },
  dark: {
    hover: 'rgba(75, 75, 75, 0.08)',
    active: 'rgba(75, 75, 75, 0.2)',
    focus: 'rgba(75, 75, 75, 0.2)',
  },
};

const TEXT_BUTTON_COLOR = {
  primary: {
    hover: 'rgba(33, 63, 154, 0.12)',
    active: 'rgba(33, 63, 154, 0.2)',
    focus: 'rgba(33, 63, 154, 0.2)',
  },
  secondary: {
    hover: 'rgba(0, 56, 122, 0.12)',
    active: 'rgba(0, 56, 122, 0.2)',
    focus: 'rgba(0, 56, 122, 0.2)',
  },
  success: {
    hover: 'rgba(52, 199, 89, 0.12)',
    active: 'rgba(52, 199, 89, 0.2)',
    focus: 'rgba(52, 199, 89, 0.2)',
  },
  error: {
    hover: 'rgba(215, 0, 21, 0.12)',
    active: 'rgba(215, 0, 21, 0.2)',
    focus: 'rgba(215, 0, 21, 0.2)',
  },
  warning: {
    hover: 'rgba(255, 149, 0, 0.12)',
    active: 'rgba(255, 149, 0, 0.2)',
    focus: 'rgba(255, 149, 0, 0.2)',
  },
  info: {
    hover: 'rgba(0, 102, 214, 0.12)',
    active: 'rgba(0, 102, 214, 0.2)',
    focus: 'rgba(0, 102, 214, 0.2)',
  },
  dark: {
    hover: 'rgba(75, 75, 75, 0.12)',
    active: 'rgba(75, 75, 75, 0.2)',
    focus: 'rgba(75, 75, 75, 0.2)',
  },
};

const GRADIENT_BUTTON_COLOR = {
  primary: {
    hover: 'linear-gradient(135deg, #1E398B 0%, #172D6F 100%)',
    active: 'linear-gradient(135deg, #1C3581 0%, #162A67 100%)',
    focus: 'linear-gradient(135deg, #1C3581 0%, #162A67 100%)',
  },
  secondary: {
    hover: 'linear-gradient(135deg, #436C9C 0%, #0F4482 100%)',
    active: 'linear-gradient(135deg, #234C7B 0%, #003069 100%)',
    focus: 'linear-gradient(135deg, #234C7B 0%, #003069 100%)',
  },
  success: {
    hover: 'linear-gradient(135deg, #69D685 0%, #4CCE6D 100%)',
    active: 'linear-gradient(135deg, #48B364 0%, #2DAB4D 100%)',
    focus: 'linear-gradient(135deg, #48B364 0%, #2DAB4D 100%)',
  },
  error: {
    hover: 'linear-gradient(135deg, #C20013 0%, #9B000F 100%)',
    active: 'linear-gradient(135deg, #B50012 0%, #90000E 100%)',
    focus: 'linear-gradient(135deg, #B50012 0%, #90000E 100%)',
  },
  warning: {
    hover: 'linear-gradient(135deg, #FFB143 0%, #FFA21F 100%)',
    active: 'linear-gradient(135deg, #DB8F23 0%, #DB8000 100%)',
    focus: 'linear-gradient(135deg, #DB8F23 0%, #DB8000 100%)',
  },
  info: {
    hover: 'linear-gradient(135deg, #005CC1 0%, #004A9A 100%)',
    active: 'linear-gradient(135deg, #0056B4 0%, #004590 100%)',
    focus: 'linear-gradient(135deg, #0056B4 0%, #004590 100%)',
  },
  dark: {
    hover: 'linear-gradient(135deg, #717171 0%, #565656 100%)',
    active: 'linear-gradient(135deg, #595959 0%, #414141 100%)',
    focus: 'linear-gradient(135deg, #595959 0%, #414141 100%)',
  },
};

export {
  COLOR,
  TRANSPARENT_COLOR,
  GRADIENT_COLOR,
  CONTAINED_BUTTON_COLOR,
  OUTLINED_BUTTON_COLOR,
  TEXT_BUTTON_COLOR,
  GRADIENT_BUTTON_COLOR,
  LINEAR_COLOR,
};
