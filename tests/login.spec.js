const{test,expect}=require('@playwright/test');
const testData=JSON.parse(JSON.stringify(require('../Teslofin.json')));

test.describe('Login Test', () => {
    for(const data of testData){
        test.describe(`Login Test with ${data.id}`, () => {
            test(`Login Test with ${data.username}`, async ({ page }) => {
                await page.goto('https://freelance-learn-automation.vercel.app/login');
                await page.getByPlaceholder('Enter Email').fill(data.username);
                await page.getByPlaceholder('Enter Password').fill(data.password);
                await page.locator("button[type='submit']").click();
            });
        });
        
    }
});

