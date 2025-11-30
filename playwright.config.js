// Root Playwright configuration for the course repo (ESM)
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "tests/",
  timeout: 30_000,
  workers: 1,

  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,

  use: {
    baseURL: "http://training.skillo-bg.com:4300",
    headless: false,
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  reporter: [["html"]],
  // Enable additional browsers later if desired
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],
});
