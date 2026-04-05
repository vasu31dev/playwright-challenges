import { expect, test } from '@playwright/test';
import { Challenge1Page, Challenge2Page, Challenge3Page, Challenge4Page } from '@pages/index';

type User = {
  email: string;
  password: string;
};

const users: User[] = [
  { email: 'test1@example.com', password: 'password1' },
  { email: 'test2@example.com', password: 'password2' },
  { email: 'test3@example.com', password: 'password3' },
];

const user: User = { email: 'test@example.com', password: 'password' };

test.describe('Challenge login tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  //Fix the below scripts to work consistently and do not use static waits. Add proper assertions to the tests

  // Login 3 times successfully
  test('Login multiple times successfully @c1', async ({ browser }) => {
    for (const user of users) {
      // Create a new browser context and page for each user
      const context = await browser.newContext();
      const page = await context.newPage();
      const challenge1Page = new Challenge1Page(page);

      // Navigate to the Challenge 1 login page
      await page.goto('/');
      await page.getByRole('link', { name: 'Try Challenge 1' }).click();

      // Verify the login form is visible
      await expect(challenge1Page.formContainer).toBeVisible();
      await expect(challenge1Page.getFormByTitle('Login Form')).toBeVisible();

      // Verify the email field
      await expect(challenge1Page.emailInput).toBeVisible();
      await challenge1Page.emailInput.fill(user.email);
      await expect(challenge1Page.emailInput).toHaveValue(user.email);

      // Verify the password field
      await expect(challenge1Page.passwordInput).toBeVisible();
      await challenge1Page.passwordInput.fill(user.password);
      await expect(challenge1Page.passwordInput).toHaveValue(user.password);

      // Verify the submit button is visible and enabled
      await expect(challenge1Page.submitButton).toBeVisible();
      await expect(challenge1Page.submitButton).toBeEnabled();
      await challenge1Page.submitButton.click();

      // Verify the success message is visible and contains the correct information
      await expect(challenge1Page.successMessageTitle).toBeVisible();
      await expect(challenge1Page.successMessageTitle).toHaveText('Successfully submitted!');
      await expect(challenge1Page.successMessageEmail).toContainText(`Email: ${user.email}`);
      await expect(challenge1Page.successMessagePassword).toContainText(`Password: ${user.password}`);

      // Close the browser context after each user test
      await context.close();
    }
  });

  // Login and logout successfully with animated form and delayed loading
  test('Login animated form and logout successfully @c2', async ({ page }) => {
    // Navigate to the Challenge 2 login page
    const challenge2Page = new Challenge2Page(page);
    await page.getByRole('link', { name: 'Try Challenge 2' }).click();

    // Verify the email field
    await expect(challenge2Page.emailInput).toBeVisible();
    await challenge2Page.emailInput.fill(user.email);
    await expect(challenge2Page.emailInput).toHaveValue(user.email);

    // Verify the password field
    await expect(challenge2Page.passwordInput).toBeVisible();
    await challenge2Page.passwordInput.fill(user.password);
    await expect(challenge2Page.passwordInput).toHaveValue(user.password);

    // Verify the submit button is visible and animated to the correct position
    await challenge2Page.page.waitForFunction(() => {
      const button = document.querySelector('#submitButton');
      return button && window.getComputedStyle(button).transform === 'matrix(1, 0, 0, 1, 0, 0)';
    });
    await expect(challenge2Page.submitButton).toBeVisible();
    await expect(challenge2Page.submitButton).toBeEnabled();
    await challenge2Page.submitButton.click();

    // Verify the account dashboard is visible and contains the correct information
    await expect(challenge2Page.dashboard).toBeVisible();
    await expect(challenge2Page.welcomeMessage).toBeVisible();
    await expect(challenge2Page.welcomeMessage).toHaveText('Welcome!');
    await expect(challenge2Page.userEmail).toHaveText(`Logged in as: ${user.email}`);
    await expect(challenge2Page.menuButton).toBeVisible();
    await expect(challenge2Page.menuButton).toHaveAttribute('data-initialized', 'true');

    // Verify the account menu is visible after clicking the My Account button
    await challenge2Page.menuButton.click();
    await expect(challenge2Page.accountMenu).toBeVisible();

    // Verify the logout button is visible and can be clicked
    await expect(challenge2Page.logoutOption).toBeVisible();
    await challenge2Page.logoutOption.click();

    // Verify that the email and password inputs are visible again after logout
    await expect(challenge2Page.emailInput).toBeVisible();
    await expect(challenge2Page.passwordInput).toBeVisible();
  });

  // Fix the Forgot password test and add proper assertions
  test('Forgot password @c3', async ({ page }) => {
    // Navigate to the Challenge 3 login page
    const challenge3Page = new Challenge3Page(page);
    await page.getByRole('link', { name: 'Try Challenge 3' }).click();

    // Verify the forgot password button is visible and can be clicked
    await expect(challenge3Page.forgotPasswordButton).toBeVisible();
    await challenge3Page.forgotPasswordButton.click();

    // Verify the reset password reset form is visible
    await expect(challenge3Page.getFormByTitle('Reset Password')).toBeVisible();
    await expect(challenge3Page.emailInput).toBeVisible();
    await expect(challenge3Page.resetPasswordButton).toBeVisible();

    // Fill in the email input with the user email
    await challenge3Page.emailInput.fill(user.email);
    await expect(challenge3Page.emailInput).toHaveValue(user.email);
    await challenge3Page.resetPasswordButton.click();

    // Verify the success message is visible and contains the correct information
    await expect(challenge3Page.successMessageContainer).toBeVisible();
    await expect(challenge3Page.successTitle).toHaveText('Success!');
    await expect(challenge3Page.successMessage).toBeVisible();
    await expect(challenge3Page.successEmail).toHaveText(`Email: ${user.email}`);
  });

  //Fix the login test. Hint: There is a global variable that you can use to check if the app is in ready state
  test('Login and logout @c4', async ({ page }) => {
    // Navigate to the Challenge 4 login page
    const challenge4Page = new Challenge4Page(page);
    await page.getByRole('link', { name: 'Try Challenge 4' }).click();

    // Verify the login form is visible
    await expect(challenge4Page.mainContainer).toBeVisible();
    await expect(challenge4Page.formPasswordInput).toBeVisible();
    await expect(challenge4Page.formEmailInput).toBeVisible();

    // Fill in the email and password inputs and submit the form
    await expect(async () => {
      // Fill in the email input with user email
      await challenge4Page.formEmailInput.fill(user.email);
      await expect(challenge4Page.formEmailInput).toHaveValue(user.email);

      // Fill in the password input with user password
      await challenge4Page.formPasswordInput.fill(user.password);
      await expect(challenge4Page.formPasswordInput).toHaveValue(user.password);

      // Click the submit button to log in
      await challenge4Page.formSubmitButton.click();

      // Verify that the navigation profile and email visible after login
      await expect(challenge4Page.userProfile).toBeVisible();
      await expect(challenge4Page.profileEmail).toHaveText(user.email);
    }).toPass();

    // Verify that the logout option is visible in the profile menu
    await challenge4Page.profileButton.click();
    await expect(challenge4Page.logoutOption).toBeVisible();

    // Verify login page is visible again
    await challenge4Page.logoutOption.click();
    await expect(challenge4Page.formEmailInput).toBeVisible();
    await expect(challenge4Page.formPasswordInput).toBeVisible();
  });
});
