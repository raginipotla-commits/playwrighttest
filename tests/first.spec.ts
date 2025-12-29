import{test,expect} from "@playwright/test";
test("hello hyderabad",async({page})=>{
    await page.goto("https://www.tinpan.proteantech.in/");
    let pagetitle=await page.title();
    console.log(pagetitle);
    await expect(page).toHaveTitle("pan&tax");
})