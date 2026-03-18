// ============================================================
//  Test Suite : Login Functionality
//  Test Cases : TC-LOGIN-001 to TC-LOGIN-014
//  Source     : Todo App Test Cases (Google Sheet)
//  URL        : https://keval-todo-list.netlify.app/login.html
// ============================================================

const { test, expect } = require('@playwright/test');
const { LOGIN_URL, VALID_USER, VALID_PASS, loginAsDemoUser, clearSession } = require('./helpers');

test.describe('Login Functionality', () => {

  test.beforeEach(async ({ page }) => {
    await clearSession(page);
    await page.goto(LOGIN_URL);
  });

  test('TC-LOGIN-001 | Valid login with correct credentials', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill(VALID_USER);
    await page.getByRole('textbox', { name: 'Password' }).fill(VALID_PASS);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/index\.html/);
    await expect(page.getByRole('heading', { name: 'Todo List' })).toBeVisible();
  });

  test('TC-LOGIN-002 | Login with incorrect username', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill('wronguser@test.com');
    await page.getByRole('textbox', { name: 'Password' }).fill(VALID_PASS);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/login\.html/);
    const err = (await page.getByText(/invalid/i).isVisible().catch(() => false)) ||
                (await page.getByText(/incorrect/i).isVisible().catch(() => false)) ||
                (await page.getByText(/wrong/i).isVisible().catch(() => false));
    expect(err).toBe(true);
  });

  test('TC-LOGIN-003 | Login with incorrect password', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill(VALID_USER);
    await page.getByRole('textbox', { name: 'Password' }).fill('WrongPass1!');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/login\.html/);
    const err = (await page.getByText(/invalid/i).isVisible().catch(() => false)) ||
                (await page.getByText(/incorrect/i).isVisible().catch(() => false)) ||
                (await page.getByText(/wrong/i).isVisible().catch(() => false));
    expect(err).toBe(true);
  });

  test('TC-LOGIN-004 | Login with empty username field', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Password' }).fill(VALID_PASS);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/login\.html/);
  });

  test('TC-LOGIN-005 | Login with empty password field', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill(VALID_USER);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/login\.html/);
  });

  test('TC-LOGIN-006 | Login with both fields empty', async ({ page }) => {
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/login\.html/);
  });

  test('TC-LOGIN-007 | Toggle password visibility (UI)', async ({ page }) => {
    const pw = page.getByRole('textbox', { name: 'Password' });
    await pw.fill('TestPass@1');
    await expect(pw).toHaveAttribute('type', 'password');
    await page.getByRole('button', { name: 'Toggle password visibility' }).click();
    await expect(pw).toHaveAttribute('type', 'text');
    await page.getByRole('button', { name: 'Toggle password visibility' }).click();
    await expect(pw).toHaveAttribute('type', 'password');
  });

  test('TC-LOGIN-008 | Clear button resets form fields (UI)', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill(VALID_USER);
    await page.getByRole('textbox', { name: 'Password' }).fill(VALID_PASS);
    await page.getByRole('button', { name: 'Clear' }).click();
    await expect(page.getByRole('textbox', { name: 'Username' })).toHaveValue('');
    await expect(page.getByRole('textbox', { name: 'Password' })).toHaveValue('');
  });

  test('TC-LOGIN-009 | Remember me checkbox persists session', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Username' }).fill(VALID_USER);
    await page.getByRole('textbox', { name: 'Password' }).fill(VALID_PASS);
    await page.getByRole('checkbox', { name: 'Remember me' }).check();
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/index\.html/);
    await page.goto(LOGIN_URL);
    const redirected = page.url().includes('index.html');
    const prefilled  = await page.getByRole('textbox', { name: 'Username' }).inputValue().catch(() => '');
    expect(redirected || prefilled === VALID_USER).toBe(true);
  });

  test('TC-LOGIN-010 | Demo credentials section is visible (UI)', async ({ page }) => {
    await expect(page.getByText('Demo credentials')).toBeVisible();
    await expect(page.getByText(/demo@todo\.test/)).toBeVisible();
    await expect(page.getByText(/Demo@123/)).toBeVisible();
  });

  test('TC-LOGIN-011 | Password hint text is visible (UI)', async ({ page }) => {
    await expect(page.getByText(/Min 7 chars/i)).toBeVisible();
  });

  test('TC-LOGIN-012 | Login page UI elements are present (UI)', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Welcome back' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Password' })).toBeVisible();
    await expect(page.getByRole('checkbox', { name: 'Remember me' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Clear' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Toggle password visibility' })).toBeVisible();
    await expect(page.locator('label.theme-toggle')).toBeVisible();
  });

  test('TC-LOGIN-013 | Dark/Light mode toggle on login page (UI)', async ({ page }) => {
    const before = await page.locator('html').getAttribute('data-theme');
    await page.locator('label.theme-toggle').click({ force: true });
    await page.waitForTimeout(400);
    const after = await page.locator('html').getAttribute('data-theme');
    expect(after).not.toBe(before);
  });

  // BUG: App does NOT redirect authenticated user back to dashboard
  test('TC-LOGIN-014 | Accessing login page after login redirects to dashboard', async ({ page }) => {
    await loginAsDemoUser(page);
    await expect(page).toHaveURL(/index\.html/);
    await page.goto(LOGIN_URL);
    await expect(page).toHaveURL(/index\.html/); // FAILS — no session guard on login page
  });

});
