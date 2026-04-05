import { Locator, Page } from '@playwright/test';
import BasePage from '@pages/base.page';

export default class Challenge4Page extends BasePage {
  // Main container and form elements
  readonly mainContainer: Locator;
  readonly formEmailInput: Locator;
  readonly formPasswordInput: Locator;
  readonly formSubmitButton: Locator;

  // Navigation bar and user profile elements
  readonly navBar: Locator;
  readonly userProfile: Locator;
  readonly profileButton: Locator;
  readonly profileEmail: Locator;
  readonly profileMenu: Locator;
  readonly logoutOption: Locator;

  constructor(page: Page) {
    super(page);

    // Main container and form elements
    this.mainContainer = page.locator('div.main-container');
    this.formEmailInput = this.mainContainer.getByRole('textbox', { name: 'Email' });
    this.formPasswordInput = this.mainContainer.getByRole('textbox', { name: 'Password' });
    this.formSubmitButton = this.mainContainer.getByRole('button', { name: 'Sign In' });

    // Navigation bar and user profile elements
    this.navBar = page.locator('.nav-bar');
    this.userProfile = this.navBar.locator('#userProfile');
    this.profileButton = this.navBar.locator('#profileButton');
    this.profileEmail = this.profileButton.locator('#userEmail');
    this.profileMenu = this.navBar.locator('#profileMenu');
    this.logoutOption = this.profileMenu.locator('#logoutOption');
  }
}
