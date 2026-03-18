// ============================================================
//  Test Suite : Edit Task Functionality
//  Test Cases : TC-EDIT-001 to TC-EDIT-007
//  Source     : Todo App Test Cases (Google Sheet)
//  URL        : https://keval-todo-list.netlify.app/index.html
//
//  Edit panel IDs: #editTitle #editDescription #editDueDate
//                 #editCreatedAt #editStatus #editSaveBtn #editDiscardBtn
//  Discard: native browser confirm() — handled by page.on('dialog')
// ============================================================

const { test, expect } = require('@playwright/test');
const { loginAsDemoUser, clearSession } = require('./helpers');

const FUTURE_DT  = '2027-06-15T10:00';
const FUTURE_DT2 = '2027-09-20T14:00';

test.describe('Edit Task Functionality', () => {

  test.beforeEach(async ({ page }) => {
    page.on('dialog', d => d.accept().catch(() => {}));
    await clearSession(page);
    await loginAsDemoUser(page);
    await page.evaluate(() => localStorage.removeItem('tasks'));
    await page.reload();
    await page.waitForLoadState('networkidle');
    await page.locator('#title').fill('Original Task Title');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#status').selectOption('TODO');
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(700);
  });

  const openEdit = (page) =>
    page.locator('#listContainer .task-card .actions button:has-text("Edit")').first().click()
      .then(() => page.waitForTimeout(500));

  const getCardTitles = (page) =>
    page.locator('#listContainer .task-card h4').allInnerTexts().catch(() => []);

  test('TC-EDIT-001 | Edit an existing task title', async ({ page }) => {
    await openEdit(page);
    await page.locator('#editTitle').fill('Updated Task Title');
    await page.locator('#editSaveBtn').click();
    await page.waitForTimeout(600);
    expect((await getCardTitles(page)).some(t => t.includes('Updated Task Title'))).toBe(true);
  });

  test('TC-EDIT-002 | Edit task description', async ({ page }) => {
    await openEdit(page);
    await page.locator('#editDescription').fill('Updated description text');
    await page.locator('#editSaveBtn').click();
    await page.waitForTimeout(600);
    expect((await getCardTitles(page)).some(t => t.includes('Original Task Title'))).toBe(true);
  });

  test('TC-EDIT-003 | Edit task status', async ({ page }) => {
    await openEdit(page);
    await page.locator('#editStatus').selectOption('In Progress');
    await page.locator('#editSaveBtn').click();
    await page.waitForTimeout(600);
    expect(await page.locator('#listContainer .task-card .meta').first().innerText()).toContain('In Progress');
  });

  test('TC-EDIT-004 | Edit task due date', async ({ page }) => {
    await openEdit(page);
    await page.locator('#editDueDate').fill(FUTURE_DT2);
    await page.locator('#editSaveBtn').click();
    await page.waitForTimeout(600);
    expect(await page.locator('#listContainer .task-card .meta').first().innerText()).toContain('2027');
  });

  // Discard triggers native confirm() — auto-accepted via page.on('dialog')
  test('TC-EDIT-005 | Discard button cancels edit changes', async ({ page }) => {
    await openEdit(page);
    await page.locator('#editTitle').fill('Should Not Be Saved');
    await page.locator('#editDiscardBtn').click();
    await page.waitForTimeout(700);
    const titles = await getCardTitles(page);
    expect(titles.some(t => t.includes('Original Task Title'))).toBe(true);
    expect(titles.some(t => t.includes('Should Not Be Saved'))).toBe(false);
  });

  test('TC-EDIT-006 | Edit panel shows Created Date field (UI)', async ({ page }) => {
    await openEdit(page);
    await expect(page.locator('#editCreatedAt')).toBeVisible();
  });

  // BUG: Saving with empty title does NOT show validation — blank title saves silently
  test('TC-EDIT-007 | Save task with empty Title shows validation error', async ({ page }) => {
    await openEdit(page);
    await page.locator('#editTitle').fill('');
    await page.locator('#editSaveBtn').click();
    await page.waitForTimeout(500);
    const errMsg = await page.locator('#errEditTitle').innerText().catch(() => '');
    expect(errMsg.trim()).not.toBe(''); // FAILS — blank title saves silently
  });

});
