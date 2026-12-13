import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // The eSpeak NG WebAssembly package (used by /resources/pronunciation) locates its .wasm
  // relative to itself, which dependency pre-bundling would break.
  optimizeDeps: { exclude: ['espeak-ng'] },
  worker: { format: 'es' },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/setupTests.js',
  },
});
