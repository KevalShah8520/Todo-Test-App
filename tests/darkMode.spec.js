// ============================================================
//  Test Suite : Dark / Light Mode Functionality
//  Test Cases : TC-DARKMODE-001 to TC-DARKMODE-002
//  Source     : Todo App Test Cases (Google Sheet)
//
//  Theme toggle: label.theme-toggle (wraps hidden checkbox)
//  Theme stored in html[data-theme] ('light' | 'dark')
//  Theme persists in localStorage across login/dashboard
// ============================================================

const { test, expect } = require('@playwright/test');
const { LOGIN_URL, loginAsDemoUser, clearSession } = require('./helpers');

test.describe('Dark / Light Mode Functionality', () => {

  test.beforeEach(async ({ page }) => { await clearSession(page); });

  const getTheme = (page) => page.locator('html').getAttribute('data-theme');

  test('TC-DARKMODE-001 | Dark/Light mode toggle on dashboard (UI)', async ({ page }) => {
    await loginAsDemoUser(page);
    const before = await getTheme(page);
    await page.locator('label.theme-toggle').click({ force: true });
    await page.waitForTimeout(400);
    expect(await getTheme(page)).not.toBe(before);
  });

  test('TC-DARKMODE-002 | Dark/Light mode preference persists after login (UI)', async ({ page }) => {
    await page.goto(LOGIN_URL);
    await page.locator('label.theme-toggle').click({ force: true });
    await page.waitForTimeout(300);
    const loginTheme = await getTheme(page);
    await loginAsDemoUser(page);
    expect(await getTheme(page)).toBe(loginTheme);
  });

});
