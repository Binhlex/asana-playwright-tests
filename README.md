# Asana Demo App — Data-Driven Playwright Test Suite

A Playwright + TypeScript test suite that verifies task placement and tags on an
Asana-like Kanban demo app. All test scenarios are **driven from a single JSON
object**, so adding a new test case means adding one JSON entry — no test code
changes.

**App under test:** https://create-asana-like-pr-39y5.bolt.host/

## Why this structure

| Requirement | How it's addressed |
|---|---|
| Data-driven, minimal duplication | All 6 test cases live in `data/testData.json`; a single loop in `tests/board.spec.ts` generates one Playwright test per entry |
| Scalable | New scenario = new JSON entry. TypeScript types (`data/types.ts`) catch malformed entries at compile time |
| No repeated login code | A custom `boardPage` fixture (`fixtures/fixtures.ts`) performs login before every test |
| Maintainable locators | Page Object Model (`pages/`) with role/heading-based locators scoped per column and per card — a "Feature" tag on a neighboring card can't cause a false positive |

## Project structure

```
├── data/
│   ├── testData.json     # Credentials + all 6 test scenarios (single source of truth)
│   └── types.ts          # TypeScript interfaces for the test data
├── fixtures/
│   └── fixtures.ts       # Custom fixtures (auto-login boardPage)
├── pages/
│   ├── LoginPage.ts      # Login page object
│   └── BoardPage.ts      # Board page object (project nav, column/card/tag assertions)
├── tests/
│   └── board.spec.ts     # Data-driven spec (loops over JSON) + login smoke test
├── playwright.config.ts
└── .github/workflows/playwright.yml   # CI: runs suite on every push/PR
```

## Getting started

```bash
npm ci
npx playwright install chromium
```

## Running the tests

```bash
npm test              # headless
npm run test:headed   # watch the browser
npm run report        # open the HTML report
```

## Test cases covered

| ID | Project | Task | Column | Tags |
|----|---------|------|--------|------|
| TC1 | Web Application | Implement user authentication | To Do | Feature, High Priority |
| TC2 | Web Application | Fix navigation bug | To Do | Bug |
| TC3 | Web Application | Design system updates | In Progress | Design |
| TC4 | Mobile Application | Push notification system | To Do | Feature |
| TC5 | Mobile Application | Offline mode | In Progress | Feature, High Priority |
| TC6 | Mobile Application | App icon design | Done | Design |

Plus a standalone login smoke test.

## Adding a new test case

Append an entry to `data/testData.json`:

```json
{
  "id": "TC7",
  "project": "Web Application",
  "task": "Some new task",
  "column": "Done",
  "tags": ["Feature"]
}
```

That's it — the suite picks it up automatically on the next run.
