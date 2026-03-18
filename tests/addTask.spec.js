// ============================================================
//  Test Suite : Add Task Functionality
//  Test Cases : TC-TASK-001 to TC-TASK-007
//  Source     : Todo App Test Cases (Google Sheet)
//  URL        : https://keval-todo-list.netlify.app/index.html
//
//  IMPORTANT: Due date is datetime-local (YYYY-MM-DDTHH:MM)
//             and MUST be a future date.
// ============================================================

const { test, expect } = require('@playwright/test');
const { loginAsDemoUser, clearSession } = require('./helpers');

const FUTURE_DT = '2027-06-15T10:00';

test.describe('Add Task Functionality', () => {

  test.beforeEach(async ({ page }) => {
    await clearSession(page);
    await loginAsDemoUser(page);
    await page.evaluate(() => localStorage.removeItem('tasks'));
    await page.reload();
    await page.waitForLoadState('networkidle');
  });

  test('TC-TASK-001 | Add a new task with all required fields', async ({ page }) => {
    await page.locator('#title').fill('My First Task');
    await page.locator('#description').fill('Task description');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#status').selectOption('TODO');
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(600);
    const cards = await page.locator('#listContainer .task-card h4').allInnerTexts();
    expect(cards.some(t => t.includes('My First Task'))).toBe(true);
  });

  // NOTE: App blocks empty title, but #errTitle may not render visibly
  test('TC-TASK-002 | Add task without Title (required field)', async ({ page }) => {
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(500);
    expect(await page.locator('#listContainer .task-card h4').count()).toBe(0);
  });

  test('TC-TASK-003 | Add task without Due Date (required field)', async ({ page }) => {
    await page.locator('#title').fill('Task Without Date');
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(500);
    expect(await page.locator('#listContainer .task-card h4').count()).toBe(0);
  });

  test('TC-TASK-004 | Add task with Status set to In Progress', async ({ page }) => {
    await page.locator('#title').fill('In Progress Task');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#status').selectOption('In Progress');
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(600);
    expect(await page.locator('#listContainer .task-card .meta').first().innerText()).toContain('In Progress');
  });

  test('TC-TASK-005 | Add task with Status set to Completed', async ({ page }) => {
    await page.locator('#title').fill('Completed Task');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#status').selectOption('Completed');
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(600);
    expect(await page.locator('#listContainer .task-card .meta').first().innerText()).toContain('Completed');
  });

  // BUG: Reset button does NOT clear fields
  test('TC-TASK-006 | Reset button clears the Add Task form (UI)', async ({ page }) => {
    await page.locator('#title').fill('Some Title');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#resetBtn').click();
    await page.waitForTimeout(400);
    await expect(page.locator('#title')).toHaveValue('');
    await expect(page.locator('#dueDate')).toHaveValue('');
  });

  test('TC-TASK-007 | New Task form fields are displayed correctly (UI)', async ({ page }) => {
    await expect(page.locator('#title')).toBeVisible();
    await expect(page.locator('#description')).toBeVisible();
    await expect(page.locator('#dueDate')).toBeVisible();
    await expect(page.locator('#status')).toBeVisible();
    await expect(page.locator('#saveBtn')).toBeVisible();
    await expect(page.locator('#resetBtn')).toBeVisible();
  });

});
