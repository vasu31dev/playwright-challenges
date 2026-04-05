import { Locator, Page } from '@playwright/test';
import BasePage from '@pages/base.page';

export default class Challenge1Page extends BasePage {
  // Success message elements
  readonly successMessage: Locator;
  readonly successMessageTitle: Locator;
  readonly successMessageEmail: Locator;
  readonly successMessagePassword: Locator;

  constructor(page: Page) {
    super(page);

    // Success message elements
    this.successMessage = this.formContainer.locator('#successMessage');
    this.successMessageTitle = this.successMessage.getByRole('heading', { name: 'Successfully submitted!' });
    this.successMessageEmail = this.successMessage.locator('#emailDisplay');
    this.successMessagePassword = this.successMessage.locator('#passwordDisplay');
  }
}
