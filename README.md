# Playwright Boilerplate TAI

A test automation framework built from scratch using Playwright. It covers four types of testing: API, End-to-End (E2E), Accessibility (a11y), and Visual Regression.

## What does this project test?

- **API Tests** — test the backend API at `practicesoftwaretesting.com` (register users, login, fetch products)
- **E2E Tests** — test the web UI at `saucedemo.com` (login, logout, add to cart, place orders)
- **Accessibility Tests** — check if the login page follows accessibility standards (screen readers, keyboard navigation, etc.)
- **Visual Tests** — take a screenshot of the product list page and compare it against a saved baseline to detect unexpected UI changes

## Project Structure

```
├── pages/                    # Page Object classes (one per page)
│   ├── LoginPage.ts          # login page interactions + verifications
│   ├── ProductsPage.ts       # product list interactions + verifications
│   ├── CartPage.ts           # cart interactions + verifications
│   └── CheckoutPage.ts       # checkout flow interactions + verifications
│
├── fixtures/                 # Shared test setup and helpers
│   ├── base.ts               # custom Playwright fixtures (auto-creates page objects)
│   ├── api-data.ts           # request payloads for API tests
│   ├── api-verifiers.ts      # reusable assertion methods for API responses
│   └── a11y-verifiers.ts     # reusable assertion methods for accessibility
│
├── tests/                    # All test files
│   ├── api/                  # API tests (5 spec files)
│   │   ├── get-products.spec.ts
│   │   ├── get-product-by-id.spec.ts
│   │   ├── get-users.spec.ts
│   │   ├── post-login.spec.ts
│   │   └── post-register.spec.ts
│   ├── e2e/                  # E2E browser tests (3 spec files)
│   │   ├── user-auth.spec.ts
│   │   ├── checkout.spec.ts
│   │   └── place-order.spec.ts
│   ├── a11y/                 # Accessibility tests (1 spec file)
│   │   └── login-a11y.spec.ts
│   └── visual/               # Visual regression tests (1 spec file)
│       └── product-list.spec.ts
│
├── playwright.config.ts      # Playwright configuration (projects, timeouts, base URLs)
├── .github/workflows/ci.yml  # GitHub Actions CI pipeline
├── .prettierrc               # code formatting rules
├── .env                      # environment variables (base URLs)
└── package.json              # dependencies and npm scripts
```

## How it works

### Page Object Model (POM)

Instead of writing selectors and clicks directly in test files, we create a class for each page. Each class knows how to interact with that page and how to verify things on it.

For example, `LoginPage` has:
- `login()` — fills in username and password, clicks the login button
- `verifyErrorMessage()` — checks that an error message appeared

This way, if the UI changes, we update one file (the page object) instead of every test.

### Custom Fixtures (`base.ts`)

Playwright fixtures automatically create page objects for you. Instead of manually writing `const loginPage = new LoginPage(page)` in every test, you just ask for it:

```ts
test('should login', async ({ loginPage, productsPage }) => {
  await loginPage.goto();
  await loginPage.login();
  await productsPage.verifyPageLoaded();
});
```

Playwright creates `loginPage` and `productsPage` automatically before the test runs.

### Data and Verifiers (API Tests)

- **`api-data.ts`** — contains all the request bodies (user registration data, login data). Tests import the data instead of hardcoding it.
- **`api-verifiers.ts`** — contains all the assertion logic (`verifyStatusCode`, `verifyProductSchema`, `verifyLoginResponse`). Tests call these methods instead of writing raw `expect()` statements.

This keeps spec files short and readable.

### Visual Testing

The visual test logs in, navigates to the product list, and takes a full-page screenshot. Playwright compares this screenshot against a saved baseline image (`product-list-visual-linux.png` in the snapshots folder). If anything changed visually (a button moved, a font changed, an image broke), the test fails and shows you the diff.

The baseline image must be committed to the repo so everyone compares against the same reference.

### Accessibility Testing

The a11y test uses `@axe-core/playwright` to audit the login page against WCAG standards. It checks things like:
- Does the page have proper headings?
- Are form inputs labeled?
- Is there enough color contrast?

Known violations are logged but set as expected so the test passes while still documenting the issues.

## How to run

### Install dependencies

```bash
npm install
npx playwright install chromium
```

### Run tests

```bash
npm run test:api       # run API tests
npm run test:e2e       # run E2E browser tests
npm run test:a11y      # run accessibility tests
npm run test:visual    # run visual regression tests
npm run test:all       # run everything
```

### Format code

```bash
npm run format
```

## Configuration

### Environment variables

The E2E/a11y/visual tests get their base URL from the `BASE_URL` environment variable, passed via `cross-env` in the npm scripts. This means you can point them at different environments without changing code:

```bash
cross-env BASE_URL=https://staging.saucedemo.com npx playwright test --project=e2e
```

API tests get their base URL from `playwright.config.ts` (set to `https://api.practicesoftwaretesting.com`).

### Playwright config (`playwright.config.ts`)

The config defines four projects:
- **api** — runs tests in `tests/api/`, uses the API base URL, no browser needed
- **e2e** — runs tests in `tests/e2e/`, uses the web base URL, launches Chromium
- **a11y** — runs tests in `tests/a11y/`, uses the web base URL, launches Chromium
- **visual** — runs tests in `tests/visual/`, uses the web base URL, launches Chromium

Each project is independent. You can run them separately or all together.

## CI/CD (GitHub Actions)

The pipeline (`.github/workflows/ci.yml`) runs automatically on every push and pull request to `main`. It has four jobs:

1. **api_tests** — runs all API tests
2. **e2e** — runs all E2E tests with 4 parallel workers
3. **a11y_test** — runs the accessibility audit
4. **visual_tests** — runs the visual regression test

All four jobs run in parallel. Each job uploads its Playwright HTML report as an artifact so you can download and inspect it if something fails.

## Tech Stack

| Tool | Purpose |
|------|---------|
| Playwright | test runner, browser automation, API testing |
| TypeScript | type safety |
| Prettier | code formatting |
| dotenv | load environment variables from `.env` |
| cross-env | pass environment variables cross-platform in npm scripts |
| @axe-core/playwright | accessibility auditing |
| @faker-js/faker | generate random test data (names, addresses) |
