import { test, expect } from '../../fixtures/base';

test.describe('OrangeHRM Login', () => {
  test('logs in successfully', async ({ loginPage }) => {
    await loginPage.goto();

    await loginPage.loginAs(
      process.env.ORANGEHRM_USERNAME!,
      process.env.ORANGEHRM_PASSWORD!
    );

    await expect(loginPage.dashboardHeading).toBeVisible();
  });
});