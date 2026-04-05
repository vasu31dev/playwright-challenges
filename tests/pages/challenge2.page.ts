import { Locator, Page } from '@playwright/test';
import BasePage from '@pages/base.page';

export default class Challenge2Page extends BasePage {
  // Dashboard and user information elements
  readonly dashboard: Locator;
  readonly welcomeMessage: Locator;
  readonly userEmail: Locator;

  // Navigation bar and account menu elements
  readonly menuButton: Locator;
  readonly accountMenu: Locator;
  readonly logoutOption: Locator;

  constructor(page: Page) {
    super(page);

    // Dashboard and user information elements
    this.dashboard = this.formContainer.locator('#dashboard');
    this.welcomeMessage = this.formContainer.locator('.welcome-message');
    this.userEmail = this.formContainer.locator('p#userEmail');

    // Navigation bar and account menu elements
    this.menuButton = this.formContainer.getByRole('button', { name: 'My Account' });
    this.accountMenu = this.formContainer.locator('#accountMenu');
    this.logoutOption = this.formContainer.locator('#logoutOption', { hasText: 'Logout' });
  }
}
