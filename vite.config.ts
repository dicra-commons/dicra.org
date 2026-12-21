import path from 'path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5177,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // Pre-bundle deps that are only imported by lazy route chunks so the dev
  // server doesn't re-optimize (and 504) when those routes are first visited.
  optimizeDeps: {
    include: ['axios', 'react-helmet-async', 'swiper', 'swiper/react'],
  },
});
