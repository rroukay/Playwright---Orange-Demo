import { test as setup, expect } from '@playwright/test';
import { env } from '../utils/env';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/auth.json';

setup('authenticate', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.loginAs(env.orangeHrmUsername, env.orangeHrmPassword);

  await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);

  await page.context().storageState({ path: authFile });
});
