// ============================================================
//  Test Suite : Filter Functionality
//  Test Cases : TC-FILTER-001 to TC-FILTER-006
//  Source     : Todo App Test Cases (Google Sheet)
//  URL        : https://keval-todo-list.netlify.app/index.html
//
//  Filter Status: #filterStatus | Filter Date: #filterDate
//  Export: #exportBtn, #exportFormat | Requires #filterDate set first
// ============================================================

const { test, expect } = require('@playwright/test');
const { loginAsDemoUser, clearSession } = require('./helpers');

const FDT1 = '2027-06-15T10:00';
const FDT2 = '2027-08-20T09:00';

test.describe('Filter Functionality', () => {

  test.beforeEach(async ({ page }) => {
    page.on('dialog', d => d.accept().catch(() => {}));
    await clearSession(page);
    await loginAsDemoUser(page);
    await page.evaluate(() => localStorage.removeItem('tasks'));
    await page.reload();
    await page.waitForLoadState('networkidle');
    for (const [title, dt, status] of [['Todo Task', FDT1, 'TODO'], ['Progress Task', FDT2, 'In Progress'], ['Done Task', FDT1, 'Completed']]) {
      await page.locator('#title').fill(title);
      await page.locator('#dueDate').fill(dt);
      await page.locator('#status').selectOption(status);
      await page.locator('#saveBtn').click();
      await page.waitForTimeout(500);
    }
  });

  const getTitles = (page) => page.locator('#listContainer .task-card h4').allInnerTexts().catch(() => []);

  test('TC-FILTER-001 | Filter by Status: TODO', async ({ page }) => {
    await page.locator('#filterStatus').selectOption('TODO');
    await page.waitForTimeout(400);
    const t = await getTitles(page);
    expect(t).toContain('Todo Task');
    expect(t).not.toContain('Progress Task');
    expect(t).not.toContain('Done Task');
  });

  test('TC-FILTER-002 | Filter by Status: In Progress', async ({ page }) => {
    await page.locator('#filterStatus').selectOption('In Progress');
    await page.waitForTimeout(400);
    const t = await getTitles(page);
    expect(t).toContain('Progress Task');
    expect(t).not.toContain('Todo Task');
  });

  test('TC-FILTER-003 | Filter by Status: Completed', async ({ page }) => {
    await page.locator('#filterStatus').selectOption('Completed');
    await page.waitForTimeout(400);
    const t = await getTitles(page);
    expect(t).toContain('Done Task');
    expect(t).not.toContain('Todo Task');
  });

  test('TC-FILTER-004 | Filter by Status: All shows all tasks', async ({ page }) => {
    await page.locator('#filterStatus').selectOption('ALL');
    await page.waitForTimeout(400);
    expect((await getTitles(page)).length).toBe(3);
  });

  test('TC-FILTER-005 | Filter tasks by Date', async ({ page }) => {
    await page.locator('#filterDate').fill('2027-06-15');
    await page.waitForTimeout(400);
    const t = await getTitles(page);
    expect(t).toContain('Todo Task');
    expect(t).toContain('Done Task');
    expect(t).not.toContain('Progress Task');
  });

  test('TC-FILTER-006 | Filter panel UI elements are present (UI)', async ({ page }) => {
    await expect(page.locator('#filterStatus')).toBeVisible();
    await expect(page.locator('#filterDate')).toBeVisible();
    await expect(page.locator('#exportFormat')).toBeVisible();
    await expect(page.locator('#exportBtn')).toBeVisible();
  });

});
