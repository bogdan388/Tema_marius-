# Playwright Boilerplate TAI - Custom Instructions

## Project Overview
Playwright test automation framework covering API, E2E, Accessibility, and Visual testing.

## Architecture Principles
1. **Page Object Model (POM)** — All UI interactions go through page object classes in `/pages/`. Tests never contain raw locators.
2. **Locator Factory Pattern** — Locators are arrow functions, NOT constructor-assigned properties. This avoids stale element references.
3. **Custom Fixtures** — `fixtures/base.ts` centralizes page instantiation. Import `test` and `expect` from there for E2E/visual tests.
4. **API tests use constants** — API base URL is hardcoded in API test files. E2E tests use `cross-env BASE_URL` from CLI.

## Test Organization
- `tests/api/` — API tests against practicesoftwaretesting.com
- `tests/e2e/` — E2E tests against saucedemo.com
- `tests/a11y/` — Accessibility tests using @axe-core/playwright
- `tests/visual/` — Visual regression tests using Playwright screenshots

## Conventions
- Use Prettier for formatting (`npm run format`)
- Commit messages: clear, present tense
- No inline locators in spec files
- No explicit timeouts — rely on Playwright auto-waiting
- Login method has default parameters: `login(username = 'standard_user', password = 'secret_sauce')`

## Running Tests
- `npm run test:api` — API tests
- `npm run test:e2e` — E2E tests
- `npm run test:a11y` — Accessibility tests
- `npm run test:visual` — Visual tests
- `npm run format` — Format code with Prettier
