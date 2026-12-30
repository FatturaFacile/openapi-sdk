import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['tests/**/*.spec.ts', 'tests/**/*.test.ts'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      exclude: ['node_modules/**', 'dist/**', 'sdk/**', 'coverage/**', '**/*.d.ts'],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 90,
        statements: 90,
      }
    }
  },
  resolve: {
    alias: {
      '@generators': resolve(__dirname, './generators'),
      '@scripts': resolve(__dirname, './scripts'),
      '@tests': resolve(__dirname, './tests')
    }
  }
});
