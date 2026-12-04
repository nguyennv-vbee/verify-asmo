import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

const src = (p) => path.resolve(import.meta.dirname, 'src', p);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      { find: '@', replacement: src('') },
      // shadcn components import { cn } from "cn". Point that at src/lib/utils.js,
      // whose cn() is configured with the theme's custom scales.
      { find: /^cn$/, replacement: src('lib/utils.js') },
    ],
  },
});
