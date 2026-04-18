import {test,expect,Locator} from "@playwright/test"

//getbyalttext
test("Verify page locator",async ({page})=>{
await page.goto("https://demo.nopcommerce.com/");
const logo:Locator = page.getByAltText(/nopCommerce demo store/i);
//await logo.click();
await expect(logo).toBeVisible();
//await expect(page.getByText("Welcome to our store")).toBeVisible();
await expect(page.getByText(/Welcome\s+to\s+our\s+store/i)).toBeVisible();
await page.getByRole("link",{name:'Register'}).click();
})






