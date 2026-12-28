const { test, expect } = require('@playwright/test');

test('game loads without runtime errors and all local assets resolve', async ({ page }) => {
  const pageErrors = [];
  const failedLocalRequests = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  page.on('requestfailed', request => {
    if (request.url().startsWith('http://127.0.0.1:4173/')) {
      failedLocalRequests.push(request.url() + ' :: ' + request.failure()?.errorText);
    }
  });
  const response = await page.goto('/', { waitUntil: 'networkidle' });
  expect(response?.ok()).toBeTruthy();
  await expect(page.locator('#dr-world-select')).toBeVisible();
  await expect(page.locator('#dr-canvas')).toBeAttached();
  const brokenImages = await page.locator('img').evaluateAll(images =>
    images.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.getAttribute('src'))
  );
  expect(brokenImages).toEqual([]);
  expect(failedLocalRequests).toEqual([]);
  expect(pageErrors).toEqual([]);
});

test('world selection opens pilot selection', async ({ page }) => {
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('#dr-world-select [data-world]').first().click();
  await expect(page.locator('#dr-world-select')).toBeHidden();
  await expect(page.locator('#dr-pilot-select')).toBeVisible();
  await expect(page.locator('#dr-pilot-launch')).toBeVisible();
});

test('player can reach gameplay and pause the mission', async ({ page }) => {
  const pageErrors = [];
  page.on('pageerror', error => pageErrors.push(error.message));
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.locator('#dr-world-select [data-world]').first().click();
  await page.locator('#dr-pilot-launch').click();
  await expect(page.locator('#dr-select')).toBeVisible();
  // The ship-selection panel is taller than the headless viewport; invoke the
  // same bound DOM click handler without relying on scroll position.
  await page.locator('#dr-launch').evaluate(element => element.click());
  await expect(page.locator('#dr-game')).toBeVisible();
  await expect(page.locator('#dr-canvas')).toBeVisible();
  await expect.poll(() => page.locator('#dr-pause').isVisible()).toBeTruthy();
  await page.locator('#dr-pause').evaluate(element => element.click());
  await expect(page.locator('#dr-resume')).toBeVisible();
  expect(pageErrors).toEqual([]);
});
