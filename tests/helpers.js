// ============================================================
//  Test Helper : Shared utilities for Todo App tests
// ============================================================

const BASE_URL   = 'https://keval-todo-list.netlify.app';
const LOGIN_URL  = `${BASE_URL}/login.html`;
const DASH_URL   = `${BASE_URL}/index.html`;

const VALID_USER = 'demo@todo.test';
const VALID_PASS = 'Demo@123';

/**
 * Logs in with demo credentials and waits for the dashboard.
 * NOTE: Due date field is 'datetime-local' — format 'YYYY-MM-DDTHH:MM'
 *       Must be a FUTURE date (app validates this).
 * @param {import('@playwright/test').Page} page
 */
async function loginAsDemoUser(page) {
  await page.goto(LOGIN_URL);
  await page.getByRole('textbox', { name: 'Username' }).fill(VALID_USER);
  await page.getByRole('textbox', { name: 'Password' }).fill(VALID_PASS);
  await page.getByRole('button', { name: 'Login' }).click();
  await page.waitForURL(`${BASE_URL}/index.html`);
}

/**
 * Clears localStorage to simulate a logged-out state.
 * @param {import('@playwright/test').Page} page
 */
async function clearSession(page) {
  await page.goto(BASE_URL);
  await page.evaluate(() => localStorage.clear());
}

/**
 * Adds a task via the dashboard form.
 * IMPORTANT: dueDate must be 'YYYY-MM-DDTHH:MM' format AND a FUTURE date.
 * @param {import('@playwright/test').Page} page
 * @param {{ title: string, description?: string, dueDate: string, status?: string }} opts
 */
async function addTask(page, { title, description = '', dueDate, status = 'TODO' }) {
  await page.locator('#title').fill(title);
  if (description) await page.locator('#description').fill(description);
  await page.locator('#dueDate').fill(dueDate);
  await page.locator('#status').selectOption(status);
  await page.locator('#saveBtn').click();
  await page.waitForTimeout(400);
}

/**
 * Opens the Edit panel for the first task card.
 * NOTE: Discard triggers native browser confirm() — use page.on('dialog', d => d.accept())
 * @param {import('@playwright/test').Page} page
 */
async function openFirstEditPanel(page) {
  await page.locator('#listContainer .task-card .actions button:has-text("Edit")').first().click();
  await page.waitForTimeout(500);
}

module.exports = { BASE_URL, LOGIN_URL, DASH_URL, VALID_USER, VALID_PASS, loginAsDemoUser, clearSession, addTask, openFirstEditPanel };
