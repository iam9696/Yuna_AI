# Technology: Playwright review

A Playwright test is defective when:
- it locates an element with `page.locator` and a CSS or XPath selector instead of a `getBy` locator;
- it asserts a value read with `isVisible`, `textContent` or `innerText` instead of using a web-first matcher on the locator;
- it calls `page.waitForTimeout`;
- a Playwright action or assertion is not awaited;
- it fails when run alone, or depends on state that another test left;
- a request to a third-party service leaves the test without being fulfilled by `page.route`.
