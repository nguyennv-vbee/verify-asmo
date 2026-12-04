// Generates src/styles/theme.css from src/styles/theme.js.
// Runs automatically before `npm run dev` and `npm run build`.
import { writeFile } from 'node:fs/promises';
import { loadStyleModule } from './load-styles.mjs';

const OUT = 'src/styles/theme.css';
const { default: theme, toCssVariables } = await loadStyleModule('theme');
await writeFile(OUT, toCssVariables(theme));
console.log(`theme: wrote ${OUT}`);
