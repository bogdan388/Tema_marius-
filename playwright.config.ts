// ============================================================
// PLAYWRIGHT CONFIGURATION FILE
// This is the main config file that Playwright reads when you run tests.
// It tells Playwright WHERE to find tests, HOW to run them, and WHAT settings to use.
// ============================================================

// 'import' is how we bring in code from other files or packages (like #include in C or import in Python).
// '{ defineConfig }' uses "destructuring" — we only grab the defineConfig function from the package,
// not everything the package exports. It's like saying "I only want this one thing from the box."
// defineConfig() is a helper function that gives us autocomplete and type checking in our IDE.
import { defineConfig } from '@playwright/test';

// 'dotenv' is a package that reads a file called .env and loads its contents
// into process.env (a global object in Node.js that holds environment variables).
// 'import dotenv from' is the "default import" syntax — dotenv exports one main thing, and we grab it.
import dotenv from 'dotenv';

// Call dotenv.config() to actually load the .env file.
// After this line, process.env.BASE_URL will contain whatever value is in the .env file.
// Without this line, the .env file would be ignored.
dotenv.config();

// 'const' declares a variable that can never be reassigned (unlike 'let' which CAN be reassigned).
// process.env.BASE_URL reads the BASE_URL environment variable.
// The '||' operator means "OR" — if process.env.BASE_URL is undefined/empty, use the fallback URL.
// This is called a "fallback pattern" — use the env var if available, otherwise use a default.
const baseURL = process.env.BASE_URL || 'https://www.saucedemo.com';

// 'export default' means this is the main thing this file exports.
// When Playwright reads this file, it gets whatever we export here.
// defineConfig() wraps our configuration object and adds type safety.
export default defineConfig({
  // testDir: tells Playwright which folder contains the test files.
  // './' means "relative to this config file" (the project root).
  testDir: './tests',

  // timeout: maximum time (in milliseconds) a SINGLE TEST can run before Playwright kills it.
  // 60_000 = 60,000 milliseconds = 60 seconds. The underscores are just for readability (like 60,000).
  timeout: 60_000,

  // expect: settings for expect() assertions (the checks we do in tests).
  expect: {
    // timeout: how long expect() will keep retrying before it gives up and fails.
    // Playwright auto-retries assertions — if an element isn't visible yet, it keeps checking
    // every few milliseconds until this timeout is reached.
    // 10_000 = 10 seconds.
    timeout: 10_000,
  },

  // fullyParallel: when true, ALL tests run at the same time (in parallel).
  // When false, tests within a file run one after another (serially).
  // Parallel = faster but uses more CPU/memory.
  fullyParallel: true,

  // retries: how many times to re-run a failed test before marking it as failed.
  // process.env.CI is set automatically by GitHub Actions (and most CI systems).
  // The '?' is a "ternary operator" — a shorthand for if/else:
  //   condition ? valueIfTrue : valueIfFalse
  // So: in CI -> retry once, locally -> don't retry.
  // We retry in CI because CI environments can be flaky (slow network, shared resources).
  retries: process.env.CI ? 1 : 0,

  // workers: number of parallel processes running tests.
  // More workers = faster execution but more resource usage.
  // In CI: 2 workers. Locally: undefined (Playwright auto-detects based on your CPU cores).
  workers: process.env.CI ? 2 : undefined,

  // reporter: how Playwright shows test results.
  // This is an array of arrays — each inner array is [reporterName, options].
  // 'html': generates an interactive HTML report you can open in a browser.
  //   open: 'never' means don't auto-open it after tests finish.
  // 'list': prints results as a text list in the terminal as tests run.
  reporter: [['html', { open: 'never' }], ['list']],

  // projects: an array of different test configurations.
  // Each project is like a separate test suite with its own settings.
  // This lets us run API tests, E2E tests, a11y tests, and visual tests
  // with different configurations from the same codebase.
  projects: [
    {
      // PROJECT: API Tests
      // These tests make HTTP requests (no browser needed).
      name: 'api',
      // This project only looks for tests in ./tests/api/
      testDir: './tests/api',
      use: {
        // baseURL for the 'request' fixture. When a test does request.get('/products'),
        // Playwright prepends this URL: https://api.practicesoftwaretesting.com/products
        baseURL: 'https://api.practicesoftwaretesting.com',
      },
    },
    {
      // PROJECT: E2E (End-to-End) Tests
      // These tests open a real browser and interact with the web UI.
      name: 'e2e',
      testDir: './tests/e2e',
      use: {
        // Uses the baseURL variable defined at the top (from env or default).
        // This is shorthand for { baseURL: baseURL } — when key and variable have
        // the same name, JavaScript lets you write just the name.
        baseURL,
        // Which browser engine to use. Options: 'chromium', 'firefox', 'webkit' (Safari).
        browserName: 'chromium',
        // screenshot: 'only-on-failure' means Playwright takes a screenshot
        // ONLY when a test fails. Helps with debugging without slowing down passing tests.
        screenshot: 'only-on-failure',
        // trace: 'retain-on-failure' records a step-by-step trace (like a video + network log)
        // but only keeps it if the test fails. You can open traces at trace.playwright.dev
        // to replay exactly what happened during the test.
        trace: 'retain-on-failure',
      },
    },
    {
      // PROJECT: Accessibility (a11y) Tests
      // "a11y" is short for "accessibility" (a + 11 letters + y).
      // These tests check if pages follow accessibility standards (WCAG).
      name: 'a11y',
      testDir: './tests/a11y',
      use: {
        baseURL,
        browserName: 'chromium',
      },
    },
    {
      // PROJECT: Visual Regression Tests
      // These tests take screenshots and compare them against saved baselines
      // to detect unintended visual changes.
      name: 'visual',
      testDir: './tests/visual',
      use: {
        baseURL,
        browserName: 'chromium',
      },
    },
  ],
});
