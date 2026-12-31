import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";
import { ENV } from "./src/config/ConfigManager";

const testDir = defineBddConfig({
  features: "features/**/*.feature",
  steps: ["src/step-definitions/**/*.ts"],
  outputDir: ".features-gen",
});

export default defineConfig({
  // Look for test files in the "tests" directory, relative to this configuration file.
  testDir,

  // Run all tests in parallel
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code.
  forbidOnly: !!process.env.CI,

  // Retry on CI only.
  retries: process.env.CI ? 2 : 2,

   // Opt out of parallel tests on CI.
  workers: process.env.CI ? 1 : undefined,

  // Reporter to use
  reporter: "html",
  use: {
    baseURL: ENV.baseUrl,
    headless: false,
    
    // Populates context with given storage state.
    //storageState: 'state.json',

    // Capture screenshot after each test failure.
    screenshot: 'only-on-failure',

    // Collect trace when retrying the failed test
    trace: "on-first-retry",

    // Record video only when retrying a test for the first time.
    video: 'on-first-retry'
  },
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
