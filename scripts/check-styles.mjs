// Checks src/styles (color.js, config.js, theme.js) against the /uiux-init rules.
// Usage: npm run styles:check   (exit code 1 when a check fails)
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { loadStyleModule } from './load-styles.mjs';

const DIR = 'src/styles';
const results = [];
const check = (group, name, ok, detail = '') => results.push({ group, name, ok: Boolean(ok), detail });

// ---------- helpers ----------
const HEX = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const RGBA = /^rgba\(\s*(\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3}),\s*(0|1|0?\.\d+)\s*\)$/;
const hexToRgb = (h) => {
  let s = h.slice(1);
  if (s.length <= 4) s = [...s].map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(s.slice(i, i + 2), 16));
};
const parseColor = (c) => {
  if (HEX.test(c)) return { rgb: hexToRgb(c), a: 1 };
  const m = c.match(RGBA);
  return m ? { rgb: m.slice(1, 4).map(Number), a: Number(m[4]) } : null;
};
const over = (fg, bg) => {
  const f = parseColor(fg);
  const b = typeof bg === 'string' ? parseColor(bg).rgb : bg;
  return f.rgb.map((v, i) => v * f.a + b[i] * (1 - f.a));
};
const lum = (rgb) => {
  const ch = (c) => ((c /= 255) <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * ch(rgb[0]) + 0.7152 * ch(rgb[1]) + 0.0722 * ch(rgb[2]);
};
// contrast of fg on bg; both may be translucent (bg is first composited on white)
const contrast = (fg, bg, base = '#FFFFFF') => {
  const bgRgb = over(bg, base);
  const fgRgb = over(fg, bgRgb);
  const [hi, lo] = [lum(fgRgb), lum(bgRgb)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
};
const gradientStops = (g) => g.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]*\)/gi) ?? [];
const walkStrings = (obj, pathPrefix, out = []) => {
  for (const [k, v] of Object.entries(obj)) {
    const p = `${pathPrefix}.${k}`;
    if (typeof v === 'string') out.push([p, v]);
    else if (v && typeof v === 'object') walkStrings(v, p, out);
  }
  return out;
};
const exportNames = (file) => {
  const src = readFileSync(file, 'utf8');
  const m = src.match(/export\s*\{([^}]*)\}\s*;?\s*(?:export default [^;]+;\s*)?$/);
  return m ? m[1].split(',').map((s) => s.trim()).filter(Boolean) : [];
};

// ---------- syntax & exports ----------
for (const f of ['color.js', 'config.js', 'theme.js']) {
  let ok = true;
  let detail = '';
  try {
    execFileSync(process.execPath, ['--check', path.join(DIR, f)], { stdio: 'pipe' });
  } catch (e) {
    ok = false;
    detail = String(e.stderr).split('\n').slice(0, 3).join(' ');
  }
  check('Syntax & exports', `node --check ${f}`, ok, detail);
}

let color, config, themeMod;
try {
  [color, config, themeMod] = await Promise.all(['color', 'config', 'theme'].map(loadStyleModule));
  check('Syntax & exports', 'import theme.js', themeMod.default && typeof themeMod.toCssVariables === 'function');
} catch (e) {
  check('Syntax & exports', 'import theme.js', false, e.message);
  report();
}
const theme = themeMod.default;

const COLOR_EXPORTS = [
  'COLOR', 'TRANSPARENT_COLOR', 'GRADIENT_COLOR', 'CONTAINED_BUTTON_COLOR',
  'OUTLINED_BUTTON_COLOR', 'TEXT_BUTTON_COLOR', 'GRADIENT_BUTTON_COLOR', 'LINEAR_COLOR',
];
const colorExports = exportNames(path.join(DIR, 'color.js'));
check('Syntax & exports', 'color.js exports 8 names in order', JSON.stringify(colorExports) === JSON.stringify(COLOR_EXPORTS), colorExports.join(', '));

const CONFIG_EXPORTS = [
  'SIDEBAR_WIDTH', 'SIDEBAR_WIDTH_COLLAPSED', 'HEADER_HEIGHT', 'MOBILE_BREAKPOINT', 'MEDIUM_BREAKPOINT',
  'DESKTOP_BREAKPOINT', 'BREAKPOINTS', 'CONTAINER_MAX_WIDTH', 'CONTAINER_PADDING', 'GRID', 'SPACING_UNIT',
  'SPACING', 'SECTION_SPACING', 'FONT_FAMILY', 'FONT_WEIGHT', 'FONT_SIZE_BASE', 'TYPOGRAPHY', 'RADIUS',
  'BORDER_RADIUS', 'BUTTON_RADIUS', 'INPUT_RADIUS', 'CARD_RADIUS', 'BORDER_WIDTH', 'BORDER',
  'FOCUS_RING_OFFSET', 'BOX_SHADOW', 'TOOLTIP_BOX_SHADOW', 'TEXT_SHADOW', 'ELEVATION', 'BUTTON_SIZE',
  'ICON_BUTTON_SIZE', 'INPUT_SIZE', 'ICON_SIZE', 'Z_INDEX', 'MOTION_DURATION', 'MOTION_EASING',
];
const configSrc = readFileSync(path.join(DIR, 'config.js'), 'utf8');
const configExports = exportNames(path.join(DIR, 'config.js'));
const missingConfig = CONFIG_EXPORTS.filter((n) => !configExports.includes(n) || config[n] === undefined);
check('Syntax & exports', 'config.js exports every required group', missingConfig.length === 0, missingConfig.join(', '));
const declared = [...configSrc.matchAll(/^const ([A-Z][A-Z0-9_]*)\s*=/gm)].map((m) => m[1]);
const unexported = declared.filter((n) => !configExports.includes(n));
check('Syntax & exports', 'config.js exports every constant it declares', unexported.length === 0, unexported.join(', '));
check('Syntax & exports', "config.js starts with import { COLOR } from './color'", configSrc.startsWith("import { COLOR } from './color';"));

// ---------- colours ----------
const { COLOR } = color;
const VARIANTS = ['primary', 'secondary', 'success', 'error', 'warning', 'info', 'dark'];
const STATES = ['hover', 'active', 'focus'];
for (const name of ['CONTAINED_BUTTON_COLOR', 'OUTLINED_BUTTON_COLOR', 'TEXT_BUTTON_COLOR', 'GRADIENT_BUTTON_COLOR']) {
  const missing = VARIANTS.flatMap((v) => STATES.filter((s) => !color[name]?.[v]?.[s]).map((s) => `${v}.${s}`));
  check('Colours', `${name}: 7 variants × hover/active/focus`, missing.length === 0, missing.join(', '));
}
const REQUIRED_COLOR_KEYS = ['backgroundDisabled', 'textDisabled', 'borderDisabled', 'focusRing', 'border', 'borderStrong', 'divider'];
const missingKeys = REQUIRED_COLOR_KEYS.filter((k) => !COLOR[k]);
check('Colours', 'COLOR has disabled / focus / border keys', missingKeys.length === 0, missingKeys.join(', '));

const allColorStrings = COLOR_EXPORTS.flatMap((n) => walkStrings(color[n], n));
const invalid = allColorStrings.filter(([, v]) =>
  v.startsWith('linear-gradient(')
    ? v.includes(';') || !v.endsWith(')') || gradientStops(v).some((s) => !parseColor(s))
    : !parseColor(v));
check('Colours', `every colour string is valid (${allColorStrings.length} values)`, invalid.length === 0, invalid.map(([p, v]) => `${p}=${v}`).join('; '));

const scaleErrors = [];
for (const [name, scale] of Object.entries(COLOR)) {
  if (!scale || typeof scale !== 'object') continue;
  const base = scale.default && hexToRgb(scale.default);
  for (const [k, v] of Object.entries(scale)) {
    if (k === 'default') continue;
    const c = parseColor(v);
    if (!c || Math.abs(c.a - Number(k) / 100) > 1e-9) scaleErrors.push(`${name}[${k}]=${v}`);
    else if (base && c.rgb.some((x, i) => x !== base[i])) scaleErrors.push(`${name}[${k}] rgb≠default`);
  }
  if (!scale.default) scaleErrors.push(`${name} has no default`);
}
check('Colours', 'opacity scale keys match their alpha', scaleErrors.length === 0, scaleErrors.join(', '));

const values = Object.entries(COLOR).filter(([, v]) => typeof v === 'string');
const seen = new Map();
const dupes = [];
for (const [k, v] of values) {
  const key = v.toUpperCase();
  if (seen.has(key)) dupes.push(`${seen.get(key)}=${k}`);
  else seen.set(key, k);
}
check('Colours', 'flat COLOR keys: shared values (informational)', true, dupes.join(', ') || 'none');

const palette = theme.button.palette;
const AA = 4.5;
const contrastChecks = [
  ['text / background', COLOR.text, COLOR.background, AA],
  ['subText / background', COLOR.subText, COLOR.background, AA],
  ['lightText / background', COLOR.lightText, COLOR.background, AA],
  ['primary button text / primary', palette.primary.onMain, COLOR.primary, AA],
  ['white / error button', COLOR.white, COLOR.error, AA],
  ['focusRing / background', COLOR.focusRing, COLOR.background, 3],
  ['input border / background', COLOR.border, COLOR.background, 3],
  ['input border / input (white)', COLOR.border, COLOR.white, 3],
];
for (const v of VARIANTS) {
  const p = palette[v];
  const bgs = [p.main, ...STATES.map((s) => color.CONTAINED_BUTTON_COLOR[v][s])];
  contrastChecks.push([`contained ${v}: text on main/hover/active/focus`, p.onMain, bgs, AA]);
  const stops = [color.GRADIENT_COLOR[v], ...STATES.map((s) => color.GRADIENT_BUTTON_COLOR[v][s])].flatMap(gradientStops);
  contrastChecks.push([`gradient ${v}: text on every stop`, p.onMain, stops, AA]);
  const tints = STATES.flatMap((s) => [color.OUTLINED_BUTTON_COLOR[v][s], color.TEXT_BUTTON_COLOR[v][s]]);
  contrastChecks.push([`outlined/text ${v}: ink on white + tints`, p.ink, [COLOR.white, ...tints], AA]);
}
for (const s of ['Pending', 'Approved', 'Rejected', 'Warning']) {
  contrastChecks.push([`text${s} / background${s}`, COLOR[`text${s}`], [COLOR[`background${s}`]], AA]);
}
for (const [name, fg, bg, min] of contrastChecks) {
  const bgs = Array.isArray(bg) ? bg : [bg];
  const worst = Math.min(...bgs.map((b) => contrast(fg, b)));
  check('Contrast (WCAG AA)', `${name} ≥ ${min}:1`, worst >= min, `${worst.toFixed(2)}:1`);
}

// ---------- sizes ----------
const { TYPOGRAPHY, BUTTON_SIZE, INPUT_SIZE, RADIUS, BORDER_RADIUS, BUTTON_RADIUS, INPUT_RADIUS, CARD_RADIUS, SPACING, SPACING_UNIT } = config;
const LEVELS = ['H1', 'H2', 'H3', 'H4', 'H5', 'H6', 'SUBTITLE1', 'SUBTITLE2', 'BODY1', 'BODY2', 'CAPTION', 'OVERLINE', 'LABEL', 'BUTTON'];
const typoErrors = LEVELS.flatMap((l) =>
  !TYPOGRAPHY[l] ? [`${l} missing`]
    : ['fontSize', 'lineHeight', 'fontWeight', 'letterSpacing'].filter((k) => TYPOGRAPHY[l][k] === undefined).map((k) => `${l}.${k}`));
check('Sizes', 'TYPOGRAPHY: 14 levels × 4 keys', typoErrors.length === 0, typoErrors.join(', '));
check('Sizes', 'OVERLINE uppercase, BUTTON textTransform set', TYPOGRAPHY.OVERLINE.textTransform === 'uppercase' && TYPOGRAPHY.BUTTON.textTransform);
check('Sizes', 'BODY1 ≥ 14px, body line-height ≥ 1.5',
  TYPOGRAPHY.BODY1.fontSize >= 14 && TYPOGRAPHY.BODY1.lineHeight >= 1.5 && TYPOGRAPHY.BODY2.lineHeight >= 1.5,
  `BODY1 ${TYPOGRAPHY.BODY1.fontSize}/${TYPOGRAPHY.BODY1.lineHeight}, BODY2 lh ${TYPOGRAPHY.BODY2.lineHeight}`);
const SIZES = ['SMALL', 'MEDIUM', 'LARGE'];
check('Sizes', 'BUTTON_SIZE and INPUT_SIZE have SMALL/MEDIUM/LARGE', SIZES.every((s) => BUTTON_SIZE[s] && INPUT_SIZE[s]));
const misaligned = SIZES.filter((s) => BUTTON_SIZE[s].height !== INPUT_SIZE[s].height);
check('Sizes', 'input height = button height per size', misaligned.length === 0, SIZES.map((s) => `${s} ${BUTTON_SIZE[s].height}/${INPUT_SIZE[s].height}`).join(', '));
check('Sizes', 'SMALL ≥ 24px target', BUTTON_SIZE.SMALL.height >= 24 && INPUT_SIZE.SMALL.height >= 24 && config.ICON_BUTTON_SIZE.SMALL >= 24);
check('Sizes', 'MEDIUM/LARGE input font ≥ 16px (iOS zoom)', INPUT_SIZE.MEDIUM.fontSize >= 16 && INPUT_SIZE.LARGE.fontSize >= 16);
check('Sizes', "radius style 'Medium': BORDER_RADIUS '8px', button/input MD, card LG",
  BORDER_RADIUS === '8px' && BUTTON_RADIUS === RADIUS.MD && INPUT_RADIUS === RADIUS.MD && CARD_RADIUS === RADIUS.LG,
  `${BORDER_RADIUS} / ${BUTTON_RADIUS} / ${INPUT_RADIUS} / ${CARD_RADIUS}`);
const radiusPx = new Set(Object.values(RADIUS).map((v) => `${v}px`));
const strayRadius = Object.entries(theme.borderRadius).filter(([, v]) => !radiusPx.has(v));
check('Sizes', 'theme radii all come from RADIUS (no stray values)',
  strayRadius.length === 0 && theme.cssVariables.radius === `${BUTTON_RADIUS}px`, strayRadius.map(([k, v]) => `${k}=${v}`).join(', '));
const badSpacing = Object.entries(SPACING).filter(([k, v]) => v % SPACING_UNIT !== 0 || v !== Number(k) * SPACING_UNIT);
check('Sizes', 'SPACING values = key × SPACING_UNIT', badSpacing.length === 0, badSpacing.map(([k, v]) => `${k}:${v}`).join(', '));

// ---------- theme ----------
const themeSrc = readFileSync(path.join(DIR, 'theme.js'), 'utf8');
const literalHits = [...themeSrc.matchAll(/#[0-9a-f]{3,8}\b|rgba?\(|\b\d+(?:px|ms|rem)\b/gi)].map((m) => m[0]);
check('Theme', 'theme.js has no hard-coded colour / px / ms', literalHits.length === 0, literalHits.join(', '));
check('Theme', 'theme.js has export default theme', /export default theme;\s*$/.test(themeSrc));
const expectedScreens = Object.fromEntries(Object.entries(config.BREAKPOINTS).filter(([, v]) => v > 0).map(([k, v]) => [k.toLowerCase(), `${v}px`]));
check('Theme', 'screens match BREAKPOINTS', JSON.stringify(theme.screens) === JSON.stringify(expectedScreens), JSON.stringify(theme.screens));
check('Theme', 'button: 3 sizes, disabled, focus',
  ['sm', 'md', 'lg'].every((s) => theme.button.size[s]) && theme.button.disabled.background && theme.button.disabled.text && theme.button.disabled.border && theme.focus.color && theme.focus.offset !== undefined);
check('Theme', 'input: 3 sizes + border/hover/focus/error/disabled',
  ['sm', 'md', 'lg'].every((s) => theme.input.size[s]) && ['border', 'hover', 'focus', 'error', 'disabled'].every((k) => theme.input.color[k]));
check('Theme', 'menu z-index = Z_INDEX.DROPDOWN', theme.menu.zIndex === config.Z_INDEX.DROPDOWN);
const cssOnDisk = readFileSync(path.join(DIR, 'theme.css'), 'utf8');
check('Theme', 'theme.css is up to date with theme.js', cssOnDisk === themeMod.toCssVariables(theme), 'run npm run theme:css');

// ---------- components ----------
const btnSrc = readFileSync('src/components/ui/button.jsx', 'utf8');
const inputSrc = readFileSync('src/components/ui/input.jsx', 'utf8');
check('Components', 'button.jsx: 3 sizes + disabled + focus-visible + rounded-button',
  ['sm', 'md', 'lg'].every((s) => btnSrc.includes(`--button-${s}-height`)) && btnSrc.includes('disabled:bg-disabled-bg') && btnSrc.includes('focus-visible:outline-ring') && btnSrc.includes('rounded-button'));
check('Components', 'input.jsx: 3 sizes + hover/focus/error/disabled borders + rounded-input',
  ['sm', 'md', 'lg'].every((s) => inputSrc.includes(`--input-${s}-height`)) && ['hover:border-border-strong', 'focus-visible:border-ring', 'aria-invalid:border-destructive', 'disabled:border-disabled-border', 'rounded-input'].every((c) => inputSrc.includes(c)));
const listJsx = (d) => readdirSync(d).flatMap((f) => {
  const p = path.join(d, f);
  return statSync(p).isDirectory() ? listJsx(p) : /\.(jsx?|css)$/.test(f) ? [p] : [];
});
const hardCoded = listJsx('src')
  .filter((f) => !f.startsWith(path.normalize(DIR)))
  .flatMap((f) => [...readFileSync(f, 'utf8').matchAll(/#[0-9a-f]{3,8}\b(?![-\w])|rgba?\(|\[\d+px\]|\b\d+px\b/gi)].map((m) => `${f}: ${m[0]}`));
check('Components', 'no hard-coded colour/px outside src/styles', hardCoded.length === 0, hardCoded.join('; '));

report();

function report() {
  let group = '';
  for (const r of results) {
    if (r.group !== group) console.log(`\n${(group = r.group)}`);
    console.log(`  ${r.ok ? '✓' : '✗'} ${r.name}${r.detail ? `  — ${r.detail}` : ''}`);
  }
  const failed = results.filter((r) => !r.ok).length;
  console.log(`\n${results.length - failed}/${results.length} checks passed${failed ? `, ${failed} failed` : ''}.`);
  process.exit(failed ? 1 : 0);
}
