const { test, expect } = require('@playwright/test');

test('game loads without runtime errors and all local assets resolve', async ({ page }) => {
  const pageErrors = [];
  const failedRequests = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('requestfailed', request => failedRequests.push(request.url() + ' :: ' + request.failure()?.errorText));
  const response = await page.goto('/', { waitUntil: 'networkidle' });
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('#dr-world-select')).toBeVisible();
  await expect(page.locator('#dr-canvas')).toBeAttached();
  const brokenImages = await page.locator('img').evaluateAll(images =>
    images.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.getAttribute('src'))
  );
  expect(brokenImages).toEqual([]);
  expect(failedRequests).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('world selection opens pilot selection', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('#dr-world-select [data-world]').first().click();
  await expect(page.locator('#dr-world-select')).toBeHidden();
  await expect(page.locator('#dr-pilot-select')).toBeVisible();
});
