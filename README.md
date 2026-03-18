# 📋 Todo App — Playwright Automation Suite

## 🔗 Project Info

| Item       | Detail |
|------------|--------|
| App URL    | https://keval-todo-list.netlify.app/login.html |
| Test Cases | [Google Sheet](https://docs.google.com/spreadsheets/d/1eMrLEnUlbPhS7D7-cayoFTD3txCaTv44CzWkN5yMZSk/edit?gid=669429260#gid=669429260) |
| Framework  | [Playwright](https://playwright.dev/) + JavaScript |
| Reporter   | HTML Report (`reports/html-report`) |

---

## 📁 Folder Structure

```
Todo-Test-App/
├── playwright.config.js
├── package.json
├── README.md
├── .gitignore
└── tests/
    ├── helpers.js            # Shared login/session/task utilities
    ├── login.spec.js         # TC-LOGIN-001 – TC-LOGIN-014  (14 tests)
    ├── addTask.spec.js       # TC-TASK-001  – TC-TASK-007   ( 7 tests)
    ├── editTask.spec.js      # TC-EDIT-001  – TC-EDIT-007   ( 7 tests)
    ├── filter.spec.js        # TC-FILTER-001 – TC-FILTER-006 ( 6 tests)
    ├── activeArchive.spec.js # TC-ACTIVE-001 – TC-ACTIVE-003 ( 3 tests)
    ├── export.spec.js        # TC-EXPORT-001 – TC-EXPORT-003 ( 3 tests)
    ├── darkMode.spec.js      # TC-DARKMODE-001 – TC-DARKMODE-002 (2 tests)
    ├── logout.spec.js        # TC-LOGOUT-001 – TC-LOGOUT-002 ( 2 tests)
    └── generalUI.spec.js     # TC-UI-001 – TC-UI-006         ( 6 tests)
```

**Total: 50 test cases across 9 spec files**

---

## 🚀 Setup

```bash
npm install
npx playwright install
```

## ▶️ Run Tests

```bash
npm test                    # All tests, all browsers
npm run test:chromium       # Chromium only (fastest)
npm run test:headed         # Headed mode (see browser)
npm run test:ui             # Playwright UI mode
npm run report              # Open HTML report
```

---

## 🧪 Test Suite Overview

| Spec File             | Test Cases                    | Count |
|-----------------------|-------------------------------|-------|
| login.spec.js         | TC-LOGIN-001 – TC-LOGIN-014   | 14    |
| addTask.spec.js       | TC-TASK-001  – TC-TASK-007    |  7    |
| editTask.spec.js      | TC-EDIT-001  – TC-EDIT-007    |  7    |
| filter.spec.js        | TC-FILTER-001 – TC-FILTER-006 |  6    |
| activeArchive.spec.js | TC-ACTIVE-001 – TC-ACTIVE-003 |  3    |
| export.spec.js        | TC-EXPORT-001 – TC-EXPORT-003 |  3    |
| darkMode.spec.js      | TC-DARKMODE-001 – 002         |  2    |
| logout.spec.js        | TC-LOGOUT-001 – TC-LOGOUT-002 |  2    |
| generalUI.spec.js     | TC-UI-001 – TC-UI-006         |  6    |
| **TOTAL**             |                               | **50**|

---

## 📊 Execution Results

| Result  | Count |
|---------|-------|
| ✅ Pass | 45    |
| ❌ Fail | 5     |

### 🐛 Bugs Found

| Test Case    | Bug |
|--------------|-----|
| TC-LOGIN-014 | Authenticated user visiting `/login.html` NOT redirected to dashboard |
| TC-TASK-002  | No visible validation error when Title is empty |
| TC-TASK-006  | Reset button does NOT clear Title and Due Date fields |
| TC-EDIT-007  | Edit panel allows saving blank title (no validation) |
| TC-UI-005    | Empty state message not returned by `#listContainer.innerText()` |

---

## 🔑 Credentials

| Field    | Value          |
|----------|----------------|
| Username | demo@todo.test |
| Password | Demo@123       |

---

## 🔍 Key App Behaviours

- **Due date must be future** — app rejects past dates
- **Export requires Filter Date** — alert shown if `#filterDate` not set
- **Discard uses native `confirm()` dialog** — handle with `page.on('dialog')`
- **Theme persists** via `localStorage` across login → dashboard
- **Auth guard** — direct `/index.html` without session → `/login.html`
- **Export files named** `tasks_YYYY-MM-DD.json` / `.csv`
