import {test,expect} from '@playwright/test'

test ('tabledemo', async ({page})=> {
await page.goto('https://www.testmuai.com/selenium-playground/table-sort-search-demo/')
await page.waitForLoadState('networkidle');

const allcolumns=await page.locator('table thead tr th');
expect(await allcolumns).toHaveCount(4);

const allrows=await page.locator('table thead tr');
expect(await allrows).toHaveCount(10);

//Display the particular column
const rowcount=await allrows.count();
for(let i=0;i<rowcount;i++)
{
console.log(await allrows.nth(i).locator("td").nth(2).textContent());
}
await page.waitForTimeout(5000);

//print position,office location,age based on the name of the employee

for(let i=0;i<rowcount;i++)
{
const empname=await allrows.nth(i).locator("td").nth(0).textContent();
if(empname=="C.Kelly"){
   console.log(await allrows.nth(i).locator("td").nth(1).textContent());
}
}
//Verify employee exists
//For this, we need to use filter()--returns array of rows
expect(await page.locator('table tbody tr').filter({has:page.locator("td"),hasText:"B.Greer"})).toHaveCount(1);


})

//we can use for loop also to check whether employee exists