import {test,expect} from '@playwright/test'

test ('mousehoverdemo',async ({page})=>{

await page.goto('https://jqueryui.com/autocomplete/');

await page.getByText('Download').hover();

await page.waitForTimeout(3000);
})


//video-ps04
//getByText()=used to locate element by text
//some of the inbuilt locators are getByText, getByRole, getBylabel, getByPlaceholder, getByAltText, getByTitle
// hover()= used to perform mouse hover action on the element