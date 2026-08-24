//Program for Auto suggest in youtube search bar

import {test,expect} from '@playwright/test'

test('autosuggest',async ({page})=>{

    await page.goto("https://www.youtube.com/");
    await page.getByPlaceholder('Search').fill('playwright');
    await page.waitForSelector('.ytSuggestionComponentLeftContainer')
    //#-- represents ID of the element
    //.-- represents the class of the element

    const suggestionlist = await page.locator('ytSuggestionComponentLeftContainer');  //this is a list, so it is saved in a const
    const totalcount=await suggestionlist.count();  //count()=used to count total number of elements
//Now we can use for each loop to iterate through all the dropdown list
for(let i=0;i<totalcount;i++)
{
   const list= await suggestionlist.nth(i).textContent();
    console.log(list);
    //To check whether the list contains specific keyword or not, we can use expect() assertion
    expect(list).toContain('playwright');  //toContain()= used to check if the list contains the specific keyword

    await page.waitForTimeout(3000);

}}
)



//video ps04
//getByPlaceholder()=used to locate element by placeholder text
//waitfor selector()=used to wait for the element to be present in the DOM before performing any action.
//locator()=used to locate the element in DOM

