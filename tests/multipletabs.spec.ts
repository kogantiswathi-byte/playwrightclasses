//To print the title of the new and original page
import {test, expect} from '@playwright/test'
//To get the browser title of the page and verify it with the expected title.

test('multipletabs',async({page,context})=>{

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    const pagepromise=context.waitForEvent('page');     
    //context() method is used to print the page title of the tabs.
    //This has a return type called promise, so we write const pagepromise
   
    await page.getByText('OrangeHRM, Inc').click();   //locate element by text and click it
    //That is the link present in the bottom of the page, when we click it, it will open in new tab

    const newtab=await pagepromise;       //we are waiting for new tab to open, so we write await pagepromise
    console.log(await newtab.title());   //To print the title of the new tab

    await page.bringToFront();           //To bring original page to front, so that we can perform action on it
    console.log(await page.title());    //To print title of the original page
    
    await page.waitForTimeout(3000);


})


//ps 05 video
//in line 5 , we write context in the parameter because we are going to open multiple tabs in the same browser
//Line 9,16,17 are written to print the title of new tab. Without these also, we can open tabs, but we will not be able to print the title of new tab
