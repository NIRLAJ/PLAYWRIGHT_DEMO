const{expect,test}=require('@playwright/test');

test('Dropdown',async({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/signup');
    await page.locator("#state").selectOption({label:"Goa"});
    await page.waitForTimeout(2000);

    let state=await page.$("#state")
    let arrofelement=await state.$$("option");
    for(let i=0;i<arrofelement.length;i++){
        let text=await arrofelement[i].textContent();
        console.log(text);
        
    }
});
