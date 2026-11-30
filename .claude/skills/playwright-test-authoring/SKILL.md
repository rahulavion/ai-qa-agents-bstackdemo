---
name: playwright-test-authoring
description: Best practices for writing stable, maintainable Playwright Test (TypeScript) scripts from observed browser sessions. Use when generating automation.
---

# Writing Playwright Test scripts

- **Structure:** one `test.describe` per feature; one `test()` per case, titled with the case id and name (`TC-02 like a product`). Use `test.beforeEach` for shared login; extract helpers (e.g. `login(page, user)`) or fixtures instead of copy-pasting.
- **Locators, in order of preference:** `getByRole(name)`, `getByLabel`, `getByPlaceholder`, `getByText`, `getByTestId`; CSS/XPath only when nothing else works and with a comment. Never use positional or generated class names.
- **Assertions:** web-first (`await expect(locator).toBeVisible()`, `toHaveText`, `toHaveCount`, `toHaveURL`); no manual `waitForTimeout`; assert the outcome the case expects, not just that no error occurred.
- **Independence:** each test sets up its own state; no dependence on test order; use `test.use({ storageState })` for reusable login.
- **Data:** keep credentials/test data in constants at the top (demo credentials only; never real secrets, use env vars).
- **Known defects:** failed cases become `test.fail()` (expected to fail until fixed) or `test.fixme()` with a comment linking the defect id; never delete or weaken the assertion.
- **Guessed selectors:** mark with `// UNVERIFIED selector` so the reader knows to check them.
- **Config hints in header comment:** baseURL, how to run (`npx playwright test`), required browsers.
- **Cross-browser/mobile:** optionally add a project matrix note; use `page.setViewportSize` for responsive cases.
- Report honestly that the script was not executed if it wasn't.
