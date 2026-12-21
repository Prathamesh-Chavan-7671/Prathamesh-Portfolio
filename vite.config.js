import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  css: { postcss: { plugins: [] } },
  build: { outDir: 'dist', emptyOutDir: true,
    rollupOptions: {
      input: { home: 'index.html', universe: 'universe/index.html' },
      output: { entryFileNames: 'assets/[name]-[hash].js' }
    } }
});
