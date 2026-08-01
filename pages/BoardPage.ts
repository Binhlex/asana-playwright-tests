import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for the Kanban board.
 *
 * Locator strategy (intentionally class-agnostic):
 *  - A project is opened by clicking its name in the left sidebar.
 *  - A column is identified by its <h2> heading text ("To Do",
 *    "In Progress", "Done"); the column container is the heading's parent.
 *  - A card inside a column is identified by its <h3> title; the card
 *    container is the title's parent element.
 *  - Tags are asserted as visible text chips scoped INSIDE that card,
 *    so a "Feature" tag on a neighboring card can never cause a
 *    false positive.
 */
export class BoardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /** Open a project ("Web Application", "Mobile Application") from the sidebar. */
  async openProject(projectName: string): Promise<void> {
    const navItem = this.page
      .getByRole('button', { name: new RegExp(projectName, 'i') })
      .or(this.page.getByText(projectName, { exact: true }))
      .first();
    await navItem.click();
    // Wait until the board header reflects the selected project.
    await expect(
      this.page.getByRole('heading', { name: new RegExp(projectName, 'i') }).first()
    ).toBeVisible();
  }

  /** The column container whose heading matches the given name. */
  getColumn(columnName: string): Locator {
    // Heading text may include a task count, e.g. "To Do (3)", so a plain
    // substring match is intentional. `has: <direct-child locator>` finds
    // the element whose immediate child is that heading, i.e. the column
    // container itself — no assumption about the container's tag name.
    const heading = this.page.locator('> h2').filter({ hasText: columnName });
    return this.page.locator('*', { has: heading });
  }

  /** The card (container) with the given title, scoped to a column. */
  getCard(columnName: string, taskTitle: string): Locator {
    // Exact match, so one task title can't accidentally match another
    // that merely starts with the same text.
    const heading = this.page.locator('> h3').filter({ hasText: exactly(taskTitle) });
    return this.getColumn(columnName).locator('*', { has: heading });
  }

  /** Assert the task exists in the expected column. */
  async expectTaskInColumn(taskTitle: string, columnName: string): Promise<void> {
    await expect(
      this.getCard(columnName, taskTitle),
      `Task "${taskTitle}" should be in the "${columnName}" column`
    ).toBeVisible();
  }

  /** Assert every expected tag is visible on the task card. */
  async expectTaskHasTags(
    taskTitle: string,
    columnName: string,
    tags: string[]
  ): Promise<void> {
    const card = this.getCard(columnName, taskTitle);
    for (const tag of tags) {
      await expect(
        card.getByText(tag, { exact: true }),
        `Task "${taskTitle}" should have tag "${tag}"`
      ).toBeVisible();
    }
  }
}

/** A pattern that matches `text` in full, not merely as a substring. */
function exactly(text: string): RegExp {
  const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`^${escaped}$`);
}
