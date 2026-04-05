import { Locator, Page } from '@playwright/test';

export default class BasePage {
  readonly page: Page;

  // Form container elements
  readonly formContainer: Locator;

  // Login form elements
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.page = page;

    // Form container elements
    this.formContainer = page.locator('div.form-container');

    // Login form elements
    this.emailInput = this.formContainer.getByRole('textbox', { name: 'Email' });
    this.passwordInput = this.formContainer.getByRole('textbox', { name: 'Password' });
    this.submitButton = this.formContainer.getByRole('button', { name: 'Sign In' });
  }

  // Get form header by title
  getFormByTitle(title: string): Locator {
    return this.formContainer.getByRole('heading', { name: title });
  }
}
