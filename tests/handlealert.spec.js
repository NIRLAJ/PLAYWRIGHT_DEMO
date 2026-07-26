const{expect, test}=require('@playwright/test');

test('Handle Alert', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

  // Trigger the alert
  await page.locator("button[onclick='jsAlert()']").click();

  page.on('dialog', async (dialog) => {
    expect(dialog.type()).toContain('alert');
    expect(dialog.message()).toBe('I am a JS Alert');

  });
  
  
});
test('handle confirm alert', async ({ page }) => {

    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    page.on('dialog', async (dialog) => {
        expect(dialog.type()).toBe('confirm');
        expect(dialog.message()).toBe('I am a JS Confirm');
        await dialog.accept();
    });

    await page.locator("text=Click for JS Confirm").click();
});