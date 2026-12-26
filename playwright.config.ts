import { defineConfig, devices } from "@playwright/test";

// A dedicated port and no server reuse: the suite always tests this checkout.
const port = Number(process.env.E2E_PORT ?? 3187);
const origin = `http://127.0.0.1:${port}`;

// Optional: path to an already downloaded WebKit build.
const webkitPath = process.env.E2E_WEBKIT_PATH;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  retries: process.env.CI ? 2 : 0,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: origin,
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "chromium-desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "chromium-mobile", use: { ...devices["Pixel 7"] } },
    ...(webkitPath
      ? [
          {
            name: "webkit-desktop",
            use: {
              ...devices["Desktop Safari"],
              launchOptions: { executablePath: webkitPath },
            },
          },
          {
            name: "webkit-mobile",
            use: {
              ...devices["iPhone 14"],
              launchOptions: { executablePath: webkitPath },
            },
          },
        ]
      : []),
  ],
  webServer: {
    command: `npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: origin,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
