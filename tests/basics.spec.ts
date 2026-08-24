import {test, expect} from '@playwright/test'
//To get the browser title of the page and verify it with the expected title.

test('Open Website',async ({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    const pagetitle=await page.title();
    console.log(pagetitle)
    expect(pagetitle).toBe("Automation Testing Practice");

})

test("fill form', async ({page})=>{
await page.goto("https://testautomationpractice.blogspot.com/");

//Identify the text in the page
//const page headingawait page.locator('.descriptionwrapper p span');    --Using CSS Selector
const page headingawait page.locator("div[@class='descriptionwrapper']/p/span");
console.log(page heading);

await page.locator('#name').fill("amit kumar");
await page.locator('#email').fill("amit@gmail.com");
await page.locator('#phone').fill("765765");
await page.locator('#textarea').fill("this is a test message");
await page.locator('#male').check();        //Radio button
await page.locator('#Monday').check();      //Checkbox
await page.locator('#Monday').uncheck();

//If checkbox is enabled for tuesday, then check the box
if(await page.locator('#Tuesday').isenabled()){  
await page.locator('#Tuesday').check();
}

//Before unchecking, check whether the check box is checked or not. If it is checked, then uncheck it
if(await page.locator('#Tuesday').ischecked()){
await page.locator('#Tuesday').uncheck();
}
//select the  dropdown
//await page.locator('#country').selectOption({label:"France"});      //1)Using label
//await page.locator('#country').selectOption({index:3});            //2)Using index
await page.locator('#country').selectOption({value:'australia'});   //3)Using Value



})
