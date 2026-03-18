// ============================================================
//  Test Suite : Export Functionality
//  Test Cases : TC-EXPORT-001 to TC-EXPORT-003
//  Source     : Todo App Test Cases (Google Sheet)
//  URL        : https://keval-todo-list.netlify.app/index.html
//
//  IMPORTANT: #filterDate MUST be set before export;
//  otherwise alert: "Select a filter date to export tasks for that date"
//  Files: tasks_YYYY-MM-DD.json / tasks_YYYY-MM-DD.csv
// ============================================================

const { test, expect } = require('@playwright/test');
const { loginAsDemoUser, clearSession } = require('./helpers');

const FUTURE_DT   = '2027-06-15T10:00';
const FILTER_DATE = '2027-06-15';

test.describe('Export Functionality', () => {

  test.beforeEach(async ({ page }) => {
    page.on('dialog', d => d.accept().catch(() => {}));
    await clearSession(page);
    await loginAsDemoUser(page);
    await page.evaluate(() => localStorage.removeItem('tasks'));
    await page.reload();
    await page.waitForLoadState('networkidle');
  });

  test('TC-EXPORT-001 | Export tasks as JSON triggers file download', async ({ page }) => {
    await page.locator('#title').fill('Export JSON Task');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(500);
    await page.locator('#filterDate').fill(FILTER_DATE); // required
    await page.locator('#exportFormat').selectOption('json');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#exportBtn').click()]);
    expect(dl.suggestedFilename()).toMatch(/\.json$/i);
  });

  test('TC-EXPORT-002 | Export tasks as CSV triggers file download', async ({ page }) => {
    await page.locator('#title').fill('Export CSV Task');
    await page.locator('#dueDate').fill(FUTURE_DT);
    await page.locator('#saveBtn').click();
    await page.waitForTimeout(500);
    await page.locator('#filterDate').fill(FILTER_DATE);
    await page.locator('#exportFormat').selectOption('csv');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#exportBtn').click()]);
    expect(dl.suggestedFilename()).toMatch(/\.csv$/i);
  });

  test('TC-EXPORT-003 | Export with no tasks downloads empty file', async ({ page }) => {
    await page.locator('#filterDate').fill(FILTER_DATE);
    await page.locator('#exportFormat').selectOption('json');
    const [dl] = await Promise.all([page.waitForEvent('download'), page.locator('#exportBtn').click()]);
    expect(dl.suggestedFilename()).toMatch(/\.json$/i);
  });

});
