import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/i18n/**/*.ts', 'src/pages/**/*.ts', 'src/site.config.ts'],
    },
  },
});
