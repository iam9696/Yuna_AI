# Technology: Playwright

Constraints for end-to-end tests that Playwright Test executes:
- Locate elements through `getByRole`, `getByLabel`, `getByText` and the rest of the `getBy` locators; never through `page.locator` with a CSS or XPath selector.
- Page assertions are web-first matchers applied to a locator (`await expect(locator).toBeVisible()`, `toHaveText`); never assert a value taken with `isVisible`, `textContent` or `innerText`.
- Tests never sleep for a set time: no `page.waitForTimeout`.
- `await` precedes every Playwright action and every assertion.
- Every test passes on its own, with its own page and browser context; common setup lives in `beforeEach` or in fixtures, and no test relies on another one having run.
- Only the application under test is reached; any request to a third-party service is answered with `page.route`.
