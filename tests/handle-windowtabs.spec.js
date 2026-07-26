const{test,expect}=require('@playwright/test');

test('Working with different windows/tabs', async ({ browser }) => {
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto('https://freelance-learn-automation.vercel.app/login');


    const [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('//a[contains(@href,"facebook")][1]')
    ]);
    await newPage.waitForLoadState();
    await newPage.locator("input[placeholder='Email or phone']").fill("Sahil@gmail.com");
});