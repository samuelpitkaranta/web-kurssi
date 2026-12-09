import { defineConfig } from 'vite';

export default defineConfig({
  // Vitest reads its settings from here too. Only tests/ is for Vitest;
  // e2e/ is for Playwright.
  test: { include: ['tests/**/*.test.js'] },
});
