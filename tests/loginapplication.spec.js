const { expect, test } = require('@playwright/test');
const { LoginPage } = require('../pages/login.js');

test('Login to application', async ({ page }) => {
    await page.goto('https://freelance-learn-automation.vercel.app/login');
    const loginPage = new LoginPage(page);
    await loginPage.loginToApplication();
});