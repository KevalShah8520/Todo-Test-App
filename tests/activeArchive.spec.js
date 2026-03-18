// ============================================================
//  Test Suite : Active / Archive Tab Functionality
//  Test Cases : TC-ACTIVE-001 to TC-ACTIVE-003
//  Source     : Todo App Test Cases (Google Sheet)
//  URL        : https://keval-todo-list.netlify.app/index.html
//
//  Active tab: #tabActive | Archive tab: #tabArchive
// ============================================================

const { test, expect } = require('@playwright/test');
const { loginAsDemoUser, clearSession } = require('./helpers');

const FUTURE_DT = '2027-06-15T10:00';

test.describe('Active / Archive Tab Functionality', () => {

  test.beforeEach(async ({ page }) => {
    page.on('dialog', d => d.accept().catch(() => {}));
    await clearSession(page);
    await loginAsDemoUser(page);
    await page.evaluate(() => localStorage.removeItem('tasks'));
    await page.reload();
    await page.waitForLoadState('networkidle');
  });

  const getTitles = (page) => page.locator('#listContainer .task-card h4').allInnerTexts().catch(() => []);

  test('TC-ACTIVE-001 | Active tab shows non-archived tasks', async ({ page }) => {
    await page.locator('#title').fill('Active Task One');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(600);
    await page.locator('#tabActive').click();
    await page.waitForTimeout(400);
    expect(await getTitles(page)).toContain('Active Task One');
  });

  test('TC-ACTIVE-002 | Archive tab shows archived tasks', async ({ page }) => {
    await page.locator('#title').fill('Task To Archive');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(600);
    await page.locator('#listContainer .task-card').first().locator('button:has-text("Archive")').click({ force: true });
    await page.waitForTimeout(600);
    await page.locator('#tabArchive').click({ force: true });
    await page.waitForTimeout(400);
    expect(await getTitles(page)).toContain('Task To Archive');
  });

  test('TC-ACTIVE-003 | Active and Archive tabs toggle correctly (UI)', async ({ page }) => {
    await page.locator('#title').fill('Toggle Test Task');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(600);
    await page.locator('#tabActive').click({ force: true });
    await page.waitForTimeout(300);
    const active = await getTitles(page);
    await page.locator('#tabArchive').click({ force: true });
    await page.waitForTimeout(300);
    const archive = await getTitles(page);
    expect(active).toContain('Toggle Test Task');
    expect(archive).not.toContain('Toggle Test Task');
  });

});
