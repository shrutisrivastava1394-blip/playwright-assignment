const { defineConfig, devices } = require('@playwright/test');
const settings = require('./config/settings.json');

const isHeadless = settings.execution.browserMode !== 'headed';
const isParallel = settings.execution.mode === 'parallel';

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: isParallel,
  workers: isParallel ? undefined : 1,
  retries: 0,
  reporter: [['html', { open: 'never' }], ['list']],

  projects: [
    {
      name: 'UI Tests',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: settings.saucedemo.baseUrl,
        headless: isHeadless,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
      },
    },
    {
      name: 'API Tests',
      testDir: './tests/api',
      use: {
        baseURL: settings.convertApi.baseUrl,
      },
    },
  ],
});
