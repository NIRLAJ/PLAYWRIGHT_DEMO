const{expect,test}=require('@playwright/test');

test('File Upload', async ({ page }) => {
     
    await page.goto('https://the-internet.herokuapp.com/upload');
    await page.locator('#file-upload').setInputFiles('./uploads/SAHIL YADAV - Resume(QA).pdf');

    await page.locator('#file-submit').click();
    await page.waitForTimeout(5000);
    expect(await page.locator("//h3[normalize-space()='File Uploaded!']").first()).toBeVisible();
    //expect(await page.locator("//h3").toHaveText("File Uploaded!"));

    await expect(page.locator('#uploaded-files'))
  .toHaveText('SAHIL YADAV - Resume(QA).pdf');


});