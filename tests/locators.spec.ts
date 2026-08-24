//some of the locators are getByPlaceholder,   getByText,  getBylabel,  getbyRole....

import {test, expect} from '@playwright/test'

test ('locatorsdemo',async({page})=>{

    await page.goto("https://practicetestautomation.com/practice-test-login/");

    await page.getByLabel('username').fill('student');
    await page.getByLabel('password').fill('Password123');

    await page.getByRole('button',{name:'Submit'});

    await page.waitForTimeout(3000);
})


