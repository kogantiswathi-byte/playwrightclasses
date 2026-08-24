import {test,expect} from '@playwright/test'

test ('iFrameDemo',async ({page})=>{

await page.goto('https://jqueryui.com/autocomplete/');

//await page.locator('#tags').fill('java')        --This statement will not work whereiFrame is present in application

const testframe= await page.frameLocator('.demo-frame')
await testframe.locator('#tags').fill('java');

await page.waitForTimeout(3000);
})

//FrameLocator is used to locate the iFrames.
//demo-frame is the class for the iFrame in the application, we can use it to locate iFrame
//For iFrames, we need to use framelocator, we cannot write directly await page.locator('#tags').fill('java')
//we can use framelocator to locate the iframe and then use the locator to locate element inside iFrame
//video-ps04


