# Technology: Playwright

Constraints for end-to-end tests run with Playwright Test:
- Elements are located with `getByRole`, `getByLabel`, `getByText` and the other `getBy` locators; `page.locator` with a CSS or XPath selector is not used.
- Assertions on the page use web-first matchers on a locator (`await expect(locator).toBeVisible()`, `toHaveText`); a value read with `isVisible`, `textContent` or `innerText` is not asserted directly.
- No test waits a fixed time: `page.waitForTimeout` is not used.
- Every Playwright action and assertion is awaited.
- Each test runs alone on its own page and browser context; shared setup goes in `beforeEach` or fixtures, and no test depends on another having run.
- Tests reach only the application under test; requests to third-party services are fulfilled with `page.route`.
