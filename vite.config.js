
import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ command }) => ({
  plugins: [
    react(),
    {
      name: 'github-pages-spa-fallback',
      async closeBundle() {
        await copyFile('dist/index.html', 'dist/404.html');
      },
    },
  ],
  // GitHub Pages serves this project from /My_Portfolio/.
  base: command === 'build' ? '/My_Portfolio/' : '/',
  server: { port: 5173 },
}));
