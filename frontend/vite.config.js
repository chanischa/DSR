import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base '/DSR/' for GitHub Pages (repo name), '/' for local dev.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/DSR/' : '/',
  plugins: [react()],
  server: {
    port: 5173,
  },
}));
