import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';

const src = (p) => path.resolve(import.meta.dirname, 'src', p);

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, import.meta.dirname, '');
  const apiTarget = env.API_URL || 'http://localhost:4000';

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: [
        { find: '@', replacement: src('') },
        // shadcn components import { cn } from "cn". Point that at src/lib/utils.js,
        // whose cn() is configured with the theme's custom scales.
        { find: /^cn$/, replacement: src('lib/utils.js') },
      ],
    },
    server: {
      // Proxy /api in local dev so the browser calls same-origin without extra CORS setup.
      proxy: { '/api': apiTarget },
    },
  };
});
