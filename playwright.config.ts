import { defineConfig } from '@playwright/test';
import { existsSync } from 'node:fs';

const baseURL = 'http://127.0.0.1:3100';
const localChrome = existsSync(`${process.env.ProgramFiles}/Google/Chrome/Application/chrome.exe`);

export default defineConfig({
  testDir: './tests/e2e',
  reporter: 'list',
  use: {
    baseURL,
    channel: process.env.PLAYWRIGHT_CHANNEL ?? (localChrome ? 'chrome' : undefined),
    acceptDownloads: false,
  },
  webServer: {
    command: 'node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3100',
    url: baseURL + '/en',
  },
});
