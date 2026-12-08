import { defineConfig } from '@playwright/test';

const containerDemo = process.env.SMOKE_DOCKER_DEMO === '1';

export default defineConfig({
  testDir: './tests/smoke',
  workers: 1,
  reporter: 'list',
  use: {
    baseURL: containerDemo ? 'http://127.0.0.1:47117' : 'http://127.0.0.1:47116',
    browserName: 'chromium',
    headless: true,
    launchOptions: { executablePath: process.env.SMOKE_CHROMIUM_PATH },
  },
  webServer: containerDemo ? undefined : [
    {
      command: 'dotnet apps/backend/bin/Release/net10.0/backend.dll --urls http://127.0.0.1:47115',
      url: 'http://127.0.0.1:47115/swagger/v1/swagger.json',
      reuseExistingServer: false,
      timeout: 60_000,
    },
    {
      command: 'node apps/web/node_modules/next/dist/bin/next start apps/web --hostname 127.0.0.1 --port 47116',
      url: 'http://127.0.0.1:47116',
      reuseExistingServer: false,
      timeout: 60_000,
    },
  ],
});
