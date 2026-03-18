// ============================================================
//  Test Suite : General UI Functionality
//  Test Cases : TC-UI-001 to TC-UI-006
//  Source     : Todo App Test Cases (Google Sheet)
// ============================================================

const { test, expect } = require('@playwright/test');
const { LOGIN_URL, loginAsDemoUser, clearSession } = require('./helpers');

test.describe('General UI Functionality', () => {

  test('TC-UI-001 | Page title is correct on login page', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await expect(page).toHaveTitle('Login - Todo App');
  });

  test('TC-UI-002 | Page title is correct on dashboard', async ({ page }) => {
    await clearSession(page);
    await loginAsDemoUser(page);
    await expect(page).toHaveTitle('Todo App');
  });

  test('TC-UI-003 | Footer content is visible on dashboard (UI)', async ({ page }) => {
    await clearSession(page);
    await loginAsDemoUser(page);
    const footer = page.locator('footer');
    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toContainText('Built with HTML, CSS & Vanilla JS');
    await expect(footer).toContainText('LocalStorage');
  });

  test('TC-UI-004 | App is responsive on mobile screen (UI)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(LOGIN_URL);
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
  });

  test('TC-UI-005 | Empty state message is shown when no tasks exist (UI)', async ({ page }) => {
    await clearSession(page);
    await loginAsDemoUser(page);
    await page.evaluate(() => localStorage.removeItem('tasks'));
    await page.reload();
    await page.waitForLoadState('networkidle');
    await expect(page.locator('#listContainer')).toContainText(/No tasks yet|add one/i);
  });

  test('TC-UI-006 | Placeholder text is correct in login form (UI)', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await expect(page.getByRole('textbox', { name: 'Username' })).toHaveAttribute('placeholder', 'Enter username');
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveAttribute('placeholder', 'Enter password');
  });

});
