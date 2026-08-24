import { expect, test } from '@playwright/test';

test('SCRUM-7: Verify that a user can add Samsung Galaxy S6 to the shopping cart', async ({ page }) => {
  await page.goto('https://demoblaze.com/index.html');

  await page.getByRole('link', { name: 'Samsung galaxy s6', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Samsung galaxy s6', exact: true })).toBeVisible();

  const dialogPromise = page.waitForEvent('dialog');
  await page.getByRole('link', { name: 'Add to cart', exact: true }).click();
  const dialog = await dialogPromise;
  expect(dialog.message()).toBe('Product added');
  await dialog.accept();

  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await expect(page).toHaveURL(/cart\.html/);
  await expect(page.locator('#tbodyid')).toContainText('google pixel');
});
