// Login flow tests for https://bstackdemo.com
// baseURL: https://bstackdemo.com (set in playwright.config or via BASE_URL env var)
// Run: npx playwright test generated/bstack.spec.ts
// Browsers: chromium (default); others optional.
// Not executed when authored.
import { test, expect, Page } from '@playwright/test';

const BASE = process.env.BASE_URL ?? 'https://bstackdemo.com';
const PASSWORD = process.env.BSTACK_PASSWORD ?? 'testingisfun99'; // public demo password

async function pick(page: Page, placeholder: string, value: string) {
  // react-select: ids change between loads, so locate via placeholder text.
  if (value === '') return;
  await page.getByText(placeholder, { exact: true }).click();
  await page.keyboard.type(value);
  await page.keyboard.press('Enter');
}

async function login(page: Page, user: string, password = PASSWORD) {
  await page.goto(`${BASE}/signin`);
  await pick(page, 'Select Username', user);
  await pick(page, 'Select Password', password);
  await page.getByRole('button', { name: 'Log In' }).click();
}

test.describe('Login flow', () => {
  test('TC-01 valid login', async ({ page }) => {
    await login(page, 'demouser');
    await expect(page).toHaveURL(/\/\?signin=true/);
    await expect(page.getByText('demouser')).toBeVisible();
    await expect(page.getByText('Logout')).toBeVisible();
    // UNVERIFIED selector: product card class; counted via "Add to cart" buttons
    await expect(page.getByText('Add to cart')).toHaveCount(25);
  });

  test('TC-02 invalid credentials', async ({ page }) => {
    await login(page, 'notauser');
    await expect(page.getByText('Invalid Username')).toBeVisible();
    await expect(page).toHaveURL(/\/signin/);

    await login(page, 'demouser', 'wrongpass');
    await expect(page.getByText('Invalid Password')).toBeVisible();
    await expect(page).toHaveURL(/\/signin/);
  });

  test('TC-03 empty fields', async ({ page }) => {
    await page.goto(`${BASE}/signin`);
    await page.getByRole('button', { name: 'Log In' }).click();
    await expect(page.getByText('Invalid Username')).toBeVisible();
  });

  test('TC-04 locked user', async ({ page }) => {
    await login(page, 'locked_user');
    await expect(page.getByText('Your account has been locked.')).toBeVisible();
  });

  test('TC-05 logout', async ({ page }) => {
    await login(page, 'demouser');
    await page.getByText('Logout').click();
    await expect(page).toHaveURL(`${BASE}/`);
    await expect(page.getByText('Sign In')).toBeVisible();
    const storage = await page.evaluate(() => sessionStorage.length);
    expect(storage).toBe(0);
  });

  test('TC-06 session persists on reload', async ({ page }) => {
    await login(page, 'demouser');
    await expect(page.getByText('Logout')).toBeVisible();
    await page.reload();
    await expect(page.getByText('demouser')).toBeVisible();
    await expect(page.getByText('Logout')).toBeVisible();
    // UNVERIFIED: exact sessionStorage key name ("username") assumed
    expect(await page.evaluate(() => sessionStorage.getItem('username'))).toBeTruthy();
  });

  test('TC-07 protected routes redirect when logged out', async ({ page }) => {
    for (const route of ['checkout', 'orders', 'favourites']) {
      await page.goto(`${BASE}/${route}`);
      await expect(page).toHaveURL(new RegExp(`/signin\\?${route}=true`));
    }
  });

  test('TC-08 back after logout shows no logged-in content', async ({ page }) => {
    await login(page, 'demouser');
    await page.getByText('Logout').click();
    await expect(page.getByText('Sign In')).toBeVisible();
    await page.goBack();
    await expect(page.getByText('Logout')).toHaveCount(0);
    await expect(page.getByText('demouser')).toHaveCount(0);
  });

  for (const user of ['image_not_loading_user', 'existing_orders_user', 'fav_user']) {
    test(`TC-09 special user logs in: ${user}`, async ({ page }) => {
      await login(page, user);
      await expect(page.getByText(user)).toBeVisible();
      await expect(page.getByText('Logout')).toBeVisible();
    });
  }

  test('TC-09 sign-in fits 375px viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(`${BASE}/signin`);
    await expect(page.getByRole('button', { name: 'Log In' })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});
