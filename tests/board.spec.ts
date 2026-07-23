import { test, expect } from '../fixtures/fixtures';
import testData from '../data/testData.json';
import { TestData } from '../data/types';

const data = testData as TestData;

/**
 * Data-driven board verification suite.
 *
 * All six required test cases are generated from data/testData.json.
 * Adding a new scenario = adding one JSON entry. No test code changes.
 *
 * Each generated test:
 *   1. Logs in (handled by the `boardPage` fixture)
 *   2. Navigates to the target project
 *   3. Verifies the task card is in the expected column
 *   4. Verifies every expected tag is present on that card
 */
test.describe('Kanban board task verification (data-driven)', () => {
  for (const tc of data.testCases) {
    test(
      `${tc.id}: "${tc.task}" is in "${tc.column}" of ${tc.project} ` +
        `with tags [${tc.tags.join(', ')}]`,
      async ({ boardPage }) => {
        await test.step(`Navigate to "${tc.project}"`, async () => {
          await boardPage.openProject(tc.project);
        });

        await test.step(
          `Verify "${tc.task}" is in the "${tc.column}" column`,
          async () => {
            await boardPage.expectTaskInColumn(tc.task, tc.column);
          }
        );

        await test.step(
          `Confirm tags: ${tc.tags.map((t) => `"${t}"`).join(' ')}`,
          async () => {
            await boardPage.expectTaskHasTags(tc.task, tc.column, tc.tags);
          }
        );
      }
    );
  }
});

/** Standalone login smoke test (validates the login flow itself). */
test.describe('Authentication', () => {
  test('logs in successfully with valid credentials', async ({ loginPage }) => {
    await loginPage.login(data.credentials.email, data.credentials.password);
    // After login the sidebar projects are visible.
    await expect(
      loginPage.page.getByText('Web Application').first()
    ).toBeVisible();
  });
});

test.describe('Login failure scenarios', () => { 

  console.log('Running login failure scenarios...');
});
