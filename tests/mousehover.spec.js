const{expect,test}=require('@playwright/test');


test('Mouse Hover', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/login');
  await page.getByRole('textbox', { name: 'Enter Email' }).click();
  await page.getByRole('textbox', { name: 'Enter Email' }).fill('admin@email.com');
  await page.getByRole('textbox', { name: 'Enter Password' }).click();
  await page.getByRole('textbox', { name: 'Enter Password' }).fill('admin@123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.locator("//span[normalize-space()='Manage']").hover({ force: true });
  await page.locator("(//a[normalize-space()='Manage Courses'])[1]").click();
  await page.getByRole('link', { name: 'manage course Manage Courses' }).click();
});
