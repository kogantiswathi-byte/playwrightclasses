import { test, expect } from '@playwright/test';

test.describe('Complete Checkout Process', () => {
  test('Validate required checkout information fields', async ({ page }) => {
    const continueButton = page.locator('[data-test="continue"]');
    const informationHeading = page.getByText('Checkout: Your Information', { exact: true });

    // 1. Log in as `standard_user`, add any product, open the cart, and select Checkout.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.locator('[data-test="checkout"]').click();
    await expect(informationHeading).toBeVisible();

    // 2. Leave First Name, Last Name, and Zip/Postal Code empty, then select Continue.
    await continueButton.click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(informationHeading).toBeVisible();
    await expect(page.getByText('Error: First Name is required', { exact: true })).toBeVisible();

    // 3. Enter a first name only and select Continue.
    await page.locator('[data-test="firstName"]').fill('Ada');
    await continueButton.click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(informationHeading).toBeVisible();
    await expect(page.getByText('Error: Last Name is required', { exact: true })).toBeVisible();

    // 4. Enter a last name while leaving Zip/Postal Code empty and select Continue.
    await page.locator('[data-test="lastName"]').fill('Lovelace');
    await continueButton.click();
    await expect(page).toHaveURL(/checkout-step-one\.html/);
    await expect(informationHeading).toBeVisible();
    await expect(page.getByText('Error: Postal Code is required', { exact: true })).toBeVisible();

    // 5. Enter valid values in all fields and select Continue.
    await page.locator('[data-test="postalCode"]').fill('12345');
    await continueButton.click();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(page.getByText('Checkout: Overview', { exact: true })).toBeVisible();
    await expect(page.getByText('Error: First Name is required', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Error: Last Name is required', { exact: true })).toHaveCount(0);
    await expect(page.getByText('Error: Postal Code is required', { exact: true })).toHaveCount(0);
  });
});
