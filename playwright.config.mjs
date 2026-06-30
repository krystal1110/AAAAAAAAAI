import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',
  reporter: [['list']],
  use: {
    baseURL: 'http://127.0.0.1:5173/'
  },
  webServer: {
    command: 'npm run docs:dev -- --host 127.0.0.1',
    url: 'http://127.0.0.1:5173/',
    reuseExistingServer: !process.env.CI,
    timeout: 120_000
  },
  projects: [
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 980 }
      }
    },
    {
      name: 'mobile',
      use: {
        ...devices['iPhone 15'],
        browserName: 'chromium',
        viewport: { width: 393, height: 852 }
      }
    }
  ]
})
