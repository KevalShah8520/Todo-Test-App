// ============================================================
//  Playwright Configuration
//  Project : Todo App Automation Suite
//  URL     : https://keval-todo-list.netlify.app/login.html
//  Sheet   : https://docs.google.com/spreadsheets/d/1eMrLEnUlbPhS7D7-cayoFTD3txCaTv44CzWkN5yMZSk
// ============================================================

const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html-report', open: 'never' }],
  ],

  use: {
    baseURL: 'https://keval-todo-list.netlify.app',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  projects: [
    { name: 'Chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'Firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'WebKit',   use: { ...devices['Desktop Safari'] } },
  ],
});
