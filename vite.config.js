import { defineConfig } from 'vite';
import path from 'path';

export default defineConfig({
  build: {
    outDir: path.resolve(__dirname, 'assets'),
    emptyOutDir: false,
    rollupOptions: {
      input: path.resolve(__dirname, 'src/tailwind.css'),
      output: {
        assetFileNames: 'tailwind.css',
        entryFileNames: 'tailwind.js',
      },
    },
  },
});