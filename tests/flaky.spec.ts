import { expect, test } from '@playwright/test';

//Fix the below scripts to work consistently and do not use static waits. Add proper assertions to the tests
// Login 3 times sucessfully
test('Login multiple times sucessfully @c1', async ({ page }) => {
  await page.goto('/');
  await page.locator(`//*[@href='/challenge1.html']`).click();
  await page.waitForSelector(`[class*="show"]`, { state: 'hidden' });
  // Login multiple times
  for (let i = 1; i <= 3; i++) {
    await page.locator('#email').fill(`test${i}@example.com`);
    await page.locator('#password').fill(`password${i}`);
    await page.locator('#submitButton').click();
    await page.waitForSelector(`[class*="show"]`, { state: 'visible' });
    await expect(page.locator(`#successMessage`)).toContainText('Successfully submitted!');
    await expect(page.locator(`#successMessage`)).toContainText(`Email: test${i}@example.com`);
    await expect(page.locator(`#successMessage`)).toContainText(`Password: password${i}`);
    await page.waitForSelector(`[class*="show"]`, { state: 'hidden' });
    await expect(page.locator('.form-title')).toContainText('Login Form');
    await expect(page.locator('#email')).toBeVisible();
    await expect(page.locator('#password')).toBeVisible();
    await expect(page.locator('[class="submit-btn"]')).toBeVisible();
  }
});

// Login and logout successfully with animated form and delayed loading
test('Login animated form and logout sucessfully @c2', async ({ page }) => {
  await page.goto('/');
  await page.locator(`//*[@href='/challenge2.html']`).click();
  await page.locator('#email').fill(`test1@example.com`);
  await page.locator('#password').fill(`password1`);
  const locator = page.locator('#submitButton');
  await locator.evaluate(submitButton => Promise.all(submitButton.getAnimations().map(animation => animation.finished)));
  await page.locator('#submitButton').click();
  await page.locator('[id="menuButton"][data-initialized="true"]').click();
  await page.locator('#logoutOption').click();
  await expect(page.locator('#loginForm')).toContainText('Login');
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('[class="submit-btn"]')).toBeVisible();
});

// Fix the Forgot password test and add proper assertions
test('Forgot password @c3', async ({ page }) => {
  await page.goto('/');
  await page.locator(`//*[@href='/challenge3.html']`).click();
  await page.getByRole('button', { name: 'Forgot Password?' }).click();
  await page.waitForSelector('form:has(h2:text("Reset Password"))', { state: 'visible' });
  await page.locator('#email').fill('test@example.com');
  await page.getByRole('button', { name: 'Reset Password' }).click();
  await expect(page.getByRole('heading', { name: 'Success!' })).toBeVisible();
  await expect(page.locator('#mainContent')).toContainText('Password reset link sent!');
  await expect(page.locator('#mainContent')).toContainText('Email: test@example.com');
  await expect(page.locator('[class="submit-btn"]')).toBeVisible();
});

//Fix the login test. Hint: There is a global variable that you can use to check if the app is in ready state
test('Login and logout @c4', async ({ page }) => {
  await page.goto('/');
  await page.locator(`//*[@href='/challenge4.html']`).click();
  // Wait until the app is ready by checking if isAppReady equals true multiple times
  await page.waitForFunction(() => {
  const now = Date.now();
  if (!window.arrayOfChecks) window.arrayOfChecks = [];
  if (window.isAppReady === true) {
    window.arrayOfChecks.push(now);
    return window.arrayOfChecks.length >= 2;
  }
  // reset if not ready
  window.arrayOfChecks = [];
  return false;
}, { polling: 100 });

  await page.locator('#email').fill(`test@example.com`);
  await page.locator('#password').fill(`password`);
  await page.locator('#submitButton').click();
  await page.locator('#profileButton').click();
  await page.getByText('Logout').click();
  await expect(page.locator('.form-title')).toContainText('Login');
  await expect(page.locator('#email')).toBeVisible();
  await expect(page.locator('#password')).toBeVisible();
  await expect(page.locator('#submitButton')).toBeVisible();
});

