
import {test, expect} from '@playwright/test'
//To get the browser title of the page and verify it with the expected title.

test('SimpleAlerts',async ({page})=>{

    await page.goto("https://www.testmuai.com/selenium-playground/javascript-alert-box-demo/");
    
})
//1)Alert statement with accept button
test("accept', async ({page})=>{
await page.waitForLoadState('networkidle');     //wait for the page to load completely

page.on('dialog',async dialog=>{
    console.log(dialog.message());
    await dialog.accept();

    //clicking on the 'click me' button
await page.locator('//*[@id="__next"]/div/main/section[2]/div/div/div/div[1]/p/button').click();

})
//2)Alert statement with dismiss button
test("Dismiss', async ({page})=>{
await page.waitForLoadState('networkidle');     //wait for the page to load completely

page.on('dialog',async dialog=>{
    console.log(dialog.message());
    await dialog.dismiss();

    //clicking on the 'click me' button
await page.locator('//*[@id="__next"]/div/main/section[2]/div/div/div/div[2]/div/p[1]/button').click();

})


//.on()= used to listen to the events
//dialog= event fired when a JS alert appears on the page
// we should write alert statements before click button so that to keep it ready, then only code will work
//If we write page.on statements after click button, it will not work because alert will appear before the code is ready to listen to the event
//video-ps03