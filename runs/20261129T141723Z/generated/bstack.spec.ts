import { test, expect, Page } from '@playwright/test';

const BASE = 'https://bstackdemo.com';

async function login(page: Page) {
  await page.goto(`${BASE}/signin`);
  await page.getByText('Select Username').click();
  await page.keyboard.type('demouser');
  await page.keyboard.press('Enter');
  await page.getByText('Select Password').click();
  await page.keyboard.type('testingisfun99');
  await page.keyboard.press('Enter');
  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(page.getByText('Logout')).toBeVisible();
}

const heart = (page: Page, id: number) => page.locator(`[id="${id}"] .shelf-stopper button`);

async function clickHeart(page: Page, id: number) {
  const h = heart(page, id);
  await expect(h).toBeVisible();
  await h.evaluate((el: HTMLElement) => el.click());
}

test.describe('Favourites flow', () => {
  test('TC-01 anonymous heart click redirects to /signin', async ({ page }) => {
    await page.goto(BASE);
    await clickHeart(page, 1);
    await expect(page).toHaveURL(/\/signin/);
  });

  test('TC-02 signed-in like adds class clicked', async ({ page }) => {
    await login(page);
    await clickHeart(page, 1);
    await expect(heart(page, 1)).toHaveClass(/clicked/);
  });

  test('TC-03 un-like removes clicked and /favourites shows 0', async ({ page }) => {
    await login(page);
    await clickHeart(page, 1);
    await expect(heart(page, 1)).toHaveClass(/clicked/);
    await clickHeart(page, 1);
    await expect(heart(page, 1)).not.toHaveClass(/clicked/);
    await page.locator('a[href="/favourites"]').click();
    await expect(page.locator('h3')).toHaveText(/0 Product\(s\) found\./);
  });

  test('TC-04 like 1,2,3 then Favourites shows 3', async ({ page }) => {
    await login(page);
    for (const id of [1, 2, 3]) await clickHeart(page, id);
    await page.locator('a[href="/favourites"]').click();
    await expect(page.locator('h3')).toHaveText(/3 Product\(s\) found\./);
    await expect(page.locator('.shelf-item__title')).toHaveCount(3);
  });

  test('TC-05 like persists after reload', async ({ page }) => {
    test.fail(true, 'Known defect: likes are lost after page reload');
    await login(page);
    await clickHeart(page, 1);
    await expect(heart(page, 1)).toHaveClass(/clicked/);
    await page.reload();
    await expect(heart(page, 1)).toHaveClass(/clicked/);
  });

  test('TC-06 like persists after logout/login', async ({ page }) => {
    test.fail(true, 'Known defect: likes are lost after logout/login');
    await login(page);
    await clickHeart(page, 1);
    await expect(heart(page, 1)).toHaveClass(/clicked/);
    await page.getByText('Logout').click();
    await login(page);
    await expect(heart(page, 1)).toHaveClass(/clicked/);
  });

  test('TC-07 un-like last favourite in Favourites view', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', e => errors.push(e.message));
    await login(page);
    await clickHeart(page, 1);
    await page.locator('a[href="/favourites"]').click();
    await expect(page.locator('h3')).toHaveText(/1 Product\(s\) found\./);
    await clickHeart(page, 1);
    await expect(page.locator('h3')).toHaveText(/0 Product\(s\) found\./);
    expect(errors).toEqual([]);
  });

  test('TC-08 like survives Apple vendor filter', async ({ page }) => {
    test.fail(true, 'Known defect: like state lost when vendor filter applied');
    await login(page);
    await clickHeart(page, 1);
    await expect(heart(page, 1)).toHaveClass(/clicked/);
    // Apple is the first vendor checkbox (guessed ordering; label text click is equivalent)
    await page.getByText('Apple', { exact: true }).first().click();
    await expect(heart(page, 1)).toHaveClass(/clicked/);
  });
});
