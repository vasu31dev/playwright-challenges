import { Locator, Page } from '@playwright/test';
import BasePage from '@pages/base.page';

export default class Challenge3Page extends BasePage {
  // Reset form elements
  readonly forgotPasswordButton: Locator;
  readonly resetPasswordButton: Locator;

  // Success message elements
  readonly successMessageContainer: Locator;
  readonly successTitle: Locator;
  readonly successMessage: Locator;
  readonly successEmail: Locator;

  constructor(page: Page) {
    super(page);

    // Reset form elements
    this.forgotPasswordButton = this.formContainer.getByRole('button', { name: 'Forgot Password?' });
    this.resetPasswordButton = this.formContainer.getByRole('button', { name: 'Reset Password' });

    // Success message elements
    this.successMessageContainer = this.formContainer.locator('.success-message');
    this.successTitle = this.successMessageContainer.getByRole('heading', { name: 'Success!' });
    this.successMessage = this.successMessageContainer.getByText('Password reset link sent!');
    this.successEmail = this.successMessageContainer.locator('p').last();
  }
}
