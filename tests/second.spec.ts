import {test,expect,Locator} from "@playwright/test";
test("first test",async({page})=>{
    await page.goto("https://demowebshop.tricentis.com/login");
    await page.locator("a.ico-register").click();
    const registTitle=page.locator("div.page-title h1");
    console.log("registTitle:",await registTitle.textContent());
    const text2=await registTitle.textContent();
    expect( text2).toEqual("register");
    await page. locator("input#gender-male").check();
    await page. locator("input#Firstname").fill("rag");
    await page.locator("input#lastname").fill("havi");
    await page.locator("input#email").fill("havinbikki@gmail.com");
    await page.locator("input#password").fill("snithika@143");
    await page.locator("input#ConfirmPassword").fill("snithika@143");
    const register=await page.locator("input register button");
    await register.click();
    await page.waitForTimeout(8000);


})
