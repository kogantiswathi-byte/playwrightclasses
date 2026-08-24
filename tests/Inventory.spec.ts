import {test} from '../fixture/signinfixtures'

test ('Inventory',async ({signinpage})=>{

    await signinpage.locator('#item_4_title_link').click();

    await signinpage.waitForTimeout(5000);

}
)
test ('carttest',async ({signinpage})=>{

    await signinpage.locator('#shopping_cart_container').click();
    await signinpage.waitForTimeout(5000);

})

//ps09
//Inventory.spec.ts has to be under tests folder only. It has to be extension of spec.ts, not just .ts