import { Page, Locator, expect } from '@playwright/test';

/**
 * Page Object for the login screen.
 * Locators are role/label-based where possible so the tests
 * survive cosmetic CSS/class changes in the app.
 */
export class LoginPage {
  readonly page: Page;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // The password field is unambiguous; the username field is the
    // remaining (non-password) text input on the form.
    this.passwordInput = page.locator('input[type="password"]');
    this.usernameInput = page
      .locator('input:not([type="password"])')
      .first();
    this.signInButton = page.getByRole('button', { name: /sign in|log ?in/i });
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async login(email: string, password: string): Promise<void> {
    await this.usernameInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    // Login is complete once the board/sidebar is rendered
    // (the login form is gone).
    await expect(this.signInButton).toBeHidden();
  }
}
