import {test as base, Page} from '@playwright/test'

type testfixture=
{
    signinpage:Page;
}
export const test=base.extend<testfixture>({

    signinpage:async({page },use )=>{
        await page.goto("https://www.saucedemo.com/");
        await page.locator('#user-name').fill('standard_user');
        await page.locator('#password').fill('secret_sauce');
        await page.locator('#login-button').click();

await use(page);

    }
})



//CUSTOM FIXTURE
//This in playwright is a pre package helper that sets up everything before we run our main test


//The base.extend,we will save it in the const.we need to put export bcoz we will import in another ts
//we are using 2 parameters page and use
//use:- This is used to login the page.Use provides teh readymade browser which is already logged in
//ps09 video
