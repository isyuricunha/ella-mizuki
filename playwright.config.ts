import { defineConfig } from '@playwright/test'

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  timeout: 30_000,
  use: {
    browserName: 'firefox',
    baseURL: process.env.E2E_BASE_URL ?? 'https://ella.test',
    reducedMotion: 'reduce',
    viewport: { width: 1280, height: 820 },
    screenshot: 'only-on-failure',
  },
})
