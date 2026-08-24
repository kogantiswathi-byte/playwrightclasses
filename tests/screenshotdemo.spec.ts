import {test,expect} from '@playwright/test'

test ('screenshotdemo',async ({page})=>{

await page.goto('https://jqueryui.com/autocomplete/');
//To take screenshot of the page
await page.screenshot({path:'test.png'});

//To take screenshot of full page, we need to give fullpage:true
await page.screenshot({path:'fullscreen.png', fullPage:true});

//To take screenshot of particular element
const ele1= await page.locator('.entry-title');
await ele1.screenshot({path:'ele1.png'});

await page.waitForTimeout(3000);
})


//to take screenshot, we use page.screenshot. 
//we need to give some path to save screenshot.Then screenshot will be saved in the project under that name
//test.png is created in the project folder and screenshot will be saved in that file when we execute the script
//ps04 video

