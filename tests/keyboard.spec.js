const { test, expect } = require('@playwright/test');

test('Handle Keyboard Input', async ({ page }) => {
  await page.goto('https://www.google.com/');

  await page.locator('textarea[name="q"]').fill('playwright');

  await page.keyboard.press('Enter');
});