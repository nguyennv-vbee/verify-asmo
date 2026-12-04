import { createCn } from 'cn/config';
import theme from '@/styles/theme';

// Class merging that knows the custom scales from theme.js, so that
// cn('text-h6', 'text-secondary') keeps the font size instead of dropping it.
export const cn = createCn({
  extend: {
    classGroups: {
      'font-size': [{ text: Object.keys(theme.fontSize) }],
      rounded: [{ rounded: Object.keys(theme.borderRadius) }],
      shadow: [{ shadow: Object.keys(theme.boxShadow) }],
      ease: [{ ease: Object.keys(theme.transitionTimingFunction).filter((k) => k !== 'DEFAULT') }],
    },
  },
});
