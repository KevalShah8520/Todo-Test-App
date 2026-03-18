// ============================================================
//  Test Suite : Logout & Auth Guard Functionality
//  Test Cases : TC-LOGOUT-001 to TC-LOGOUT-002
//  Source     : Todo App Test Cases (Google Sheet)
// ============================================================

const { test, expect } = require('@playwright/test');
const { DASH_URL, loginAsDemoUser, clearSession } = require('./helpers');

test.describe('Logout & Auth Guard Functionality', () => {

  test('TC-LOGOUT-001 | Logout button redirects to login page', async ({ page }) => {
    await clearSession(page);
    await loginAsDemoUser(page);
    await expect(page).toHaveURL(/index\.html/);
    await page.locator('button:has-text("Logout")').click();
    await page.waitForTimeout(700);
    await expect(page).toHaveURL(/login\.html/);
    await expect(page.getByRole('heading', { name: 'Todo List' })).not.toBeVisible();
  });

  test('TC-LOGOUT-002 | Accessing dashboard without login redirects to login', async ({ page }) => {
    await clearSession(page);
    await page.goto(DASH_URL);
    await page.waitForTimeout(700);
    await expect(page).toHaveURL(/login\.html/);
  });

});
