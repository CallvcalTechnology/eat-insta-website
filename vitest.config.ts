import { defineConfig } from 'vitest/config';
import { fileURLToPath } from 'node:url';

// Node environment: the tests check pure functions and the legal text, never the DOM.
export default defineConfig({
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'node',
    include: ['test/**/*.test.ts'],
  },
});
