import {test,expect} from "@playwright/test";

 //const {test} = require('@playwright/test');

 //test('First Playwright test', async ()=>
//{

//});
test ("Verify page title", async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    await expect(page).toHaveTitle("Automation Testing Practice");
})

test ("Verify page url", async({page})=>{
     await page.goto("https://testautomationpractice.blogspot.com/");
     await expect(page).toHaveURL(/automation/);
})