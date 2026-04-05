// This is the main Playwright configuration file.
// It tells Playwright WHERE to find tests, HOW to run them, and WHAT settings to use.

// defineConfig is a helper from Playwright that gives us autocomplete and type checking
import { defineConfig } from '@playwright/test';

// dotenv loads environment variables from the .env file into process.env
// This lets us store config values (like URLs) outside the code
import dotenv from 'dotenv';

// Load the .env file so we can use variables like BASE_URL
dotenv.config();

// If BASE_URL is set in the environment (via cross-env or .env), use it.
// Otherwise, fall back to the default SauceDemo URL.
// This makes it easy to point tests at different environments (staging, prod, etc.)
const baseURL = process.env.BASE_URL || 'https://www.saucedemo.com';

export default defineConfig({
  // Where Playwright looks for test files
  testDir: './tests',

  // Maximum time a single test can run before Playwright kills it (60 seconds)
  timeout: 60_000,

  // Maximum time an expect() assertion will wait before failing (10 seconds)
  // Playwright auto-retries assertions until this timeout
  expect: {
    timeout: 10_000,
  },

  // Run tests in parallel (multiple tests at the same time) for speed
  fullyParallel: true,

  // In CI (GitHub Actions), retry failed tests once. Locally, don't retry.
  // This helps with flaky tests in CI where the environment is less stable.
  retries: process.env.CI ? 1 : 0,

  // In CI, use 2 workers (parallel processes). Locally, let Playwright decide.
  // More workers = faster, but uses more CPU/memory.
  workers: process.env.CI ? 2 : undefined,

  // Generate both an HTML report (for visual inspection) and a list output (for terminal)
  // 'never' means don't auto-open the HTML report in a browser after tests finish
  reporter: [['html', { open: 'never' }], ['list']],

  // Projects let us run different types of tests with different settings.
  // Each project is like a separate test suite with its own configuration.
  projects: [
    {
      // API tests — no browser needed, just HTTP requests
      name: 'api',
      testDir: './tests/api',
      use: {
        // The base URL for API requests. When a test does request.get('/products'),
        // Playwright prepends this URL to make: https://api.practicesoftwaretesting.com/products
        baseURL: 'https://api.practicesoftwaretesting.com',
      },
    },
    {
      // E2E tests — full browser tests on the SauceDemo website
      name: 'e2e',
      testDir: './tests/e2e',
      use: {
        // Uses the baseURL variable from above (from env or default)
        baseURL,
        // Which browser to use
        browserName: 'chromium',
        // Take a screenshot only when a test fails (helps with debugging)
        screenshot: 'only-on-failure',
        // Record a trace (step-by-step replay) only when a test fails
        // You can open traces at trace.playwright.dev to see exactly what happened
        trace: 'retain-on-failure',
      },
    },
    {
      // Accessibility tests — checks if pages follow a11y standards (WCAG)
      name: 'a11y',
      testDir: './tests/a11y',
      use: {
        baseURL,
        browserName: 'chromium',
      },
    },
    {
      // Visual tests — takes screenshots and compares them against saved baselines
      name: 'visual',
      testDir: './tests/visual',
      use: {
        baseURL,
        browserName: 'chromium',
      },
    },
  ],
});
