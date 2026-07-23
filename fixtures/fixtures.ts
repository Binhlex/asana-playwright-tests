import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BoardPage } from '../pages/BoardPage';
import testData from '../data/testData.json';
import { TestData } from '../data/types';

const data = testData as TestData;

type Fixtures = {
  loginPage: LoginPage;
  /** A BoardPage on an already-authenticated session. */
  boardPage: BoardPage;
};

/**
 * Custom fixtures:
 *  - `loginPage`  : fresh LoginPage for tests that exercise login itself.
 *  - `boardPage`  : performs login automatically, then hands the test a
 *                   ready-to-use BoardPage. Every data-driven test starts
 *                   from the same authenticated state without repeating
 *                   login code.
 */
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  boardPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(data.credentials.email, data.credentials.password);
    await use(new BoardPage(page));
  },
});

export { expect } from '@playwright/test';
