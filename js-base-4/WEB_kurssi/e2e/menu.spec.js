// An end-to-end test with Playwright:  npm run test:e2e
//
// A real browser opens the page. The API is faked with page.route(), so the
// test decides exactly what the server "answers": data, an empty list, a 500.
// The E4 checker tests your site the same way.

import { test, expect } from '@playwright/test';

const cafe = {
  company: 'Kahvila Kaarna',
  special: 'Test special',
  hours: [{ days: 'Mon–Fri', open: '07:30', close: '17:00' }],
  address: 'Rantakatu 12',
};

const menu = {
  kind: 'menu',
  total: 2,
  next: null,
  items: [
    { id: 'bun', name: 'Cinnamon bun', price: 3.5, diets: [], image: null },
    { id: 'soup', name: 'Soup of the day', price: null, diets: ['vegan'], image: null },
  ],
};

/** Answer the page's API requests with our own data. */
async function fakeApi(page, items) {
  await page.route('**/api/v1/customer?**', (route) => route.fulfill({ json: cafe }));
  await page.route('**/api/v1/items?**', items);
}

test('shows the menu from the API', async ({ page }) => {
  await fakeApi(page, (route) => route.fulfill({ json: menu }));
  await page.goto('/');
  await expect(page.locator('#menu-list > li')).toHaveCount(2);
  await expect(page.getByText('Cinnamon bun')).toBeVisible();
  await expect(page.getByText('Ask at the counter')).toBeVisible();
  await expect(page.locator('#menu-status')).toHaveText('Showing 2 of 2.');
});

test('says so when the server fails', async ({ page }) => {
  await fakeApi(page, (route) => route.fulfill({ status: 500, json: { error: 'Boom' } }));
  await page.goto('/');
  await expect(page.locator('#menu-status')).toHaveText(/could not be loaded/);
});

// STEP 6: add a test for an empty menu: total 0, items [].
// What should #menu-status say?
