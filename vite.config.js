
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages serves this project from /My_Portfolio/.
  base: '/My_Portfolio/',
  server: { port: 5173 },
});
