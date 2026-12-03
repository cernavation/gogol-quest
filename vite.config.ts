import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('katex')) {
              return 'katex';
            }
            return 'vendor';
          }
          if (id.includes('/src/data/variants.ts') || id.includes('/src/data/guides.ts')) {
            return 'data-core';
          }
          if (id.includes('/src/data/task1') || id.includes('/src/data/task2') || id.includes('/src/data/task3')) {
            return 'data-part1';
          }
          if (id.includes('/src/data/')) {
            return 'data-part2';
          }
        },
      },
    },
  },
});
