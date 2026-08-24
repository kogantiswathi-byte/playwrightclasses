# Sauce Demo Complete Checkout Test Plan

## Application Overview

Functional test plan for the complete checkout process in the Sauce Demo web application at https://www.saucedemo.com/. Each test assumes a fresh browser context and starts from the login page unless stated otherwise. Use standard_user / secret_sauce for successful checkout scenarios; use the documented locked_out_user / secret_sauce credential pair for access-control validation. Product prices and tax assertions should be calculated from the values displayed by the application, with the observed Backpack baseline of $29.99 item total, $2.40 tax, and $32.39 total.

## Test Scenarios

### 1. Complete Checkout Process

**Seed:** `tests/seed.spec.ts`

#### 1.1. Complete a single-item checkout successfully

**File:** `tests/checkout/single-item-checkout.spec.ts`

**Steps:**
  1. Open https://www.saucedemo.com/.
    - expect: The Swag Labs login page is displayed with Username, Password, and Login controls.
  2. Enter username `standard_user` and password `secret_sauce`, then select Login.
    - expect: The inventory page opens.
    - expect: Products are displayed and the cart is initially empty.
  3. Select Add to cart for Sauce Labs Backpack.
    - expect: The Backpack button changes to Remove.
    - expect: The cart badge shows 1.
  4. Open the shopping cart.
    - expect: Your Cart is displayed.
    - expect: The cart contains exactly one Backpack with quantity 1 and price $29.99.
    - expect: Continue Shopping and Checkout controls are available.
  5. Select Checkout.
    - expect: Checkout: Your Information is displayed.
    - expect: First Name, Last Name, and Zip/Postal Code fields are present.
  6. Enter `Ada`, `Lovelace`, and `12345`, then select Continue.
    - expect: Checkout: Overview is displayed.
    - expect: The selected Backpack is preserved.
    - expect: Payment information shows SauceCard #31337.
    - expect: Shipping information shows Free Pony Express Delivery.
  7. Verify the price summary.
    - expect: Item total is $29.99.
    - expect: Tax is $2.40.
    - expect: Total is $32.39.
    - expect: The total equals item total plus tax.
  8. Select Finish.
    - expect: Checkout: Complete! is displayed.
    - expect: Thank you for your order! is displayed.
    - expect: The dispatch confirmation message is displayed.
    - expect: Back Home and Generate PDF order controls are available.

#### 1.2. Complete checkout with multiple products and verify totals

**File:** `tests/checkout/multi-item-checkout.spec.ts`

**Steps:**
  1. Log in as `standard_user` with password `secret_sauce`.
    - expect: The inventory page opens with an empty cart.
  2. Add Sauce Labs Backpack, Sauce Labs Bike Light, and Sauce Labs Onesie to the cart.
    - expect: Each selected product changes to a Remove control.
    - expect: The cart badge shows 3.
  3. Open the cart and inspect its contents.
    - expect: The cart contains exactly the three selected products, each with quantity 1.
    - expect: No unselected product is present.
  4. Select Checkout, enter valid values in all three information fields, and select Continue.
    - expect: Checkout: Overview is displayed.
    - expect: All three selected products remain in the order summary.
  5. Calculate the expected item subtotal from the displayed product prices and verify item total, tax, and total.
    - expect: The item total equals the sum of all displayed line-item prices.
    - expect: Tax is calculated from the displayed item total.
    - expect: Total equals item total plus tax, with currency values rounded to two decimal places.
  6. Select Finish.
    - expect: The order completion page is displayed and confirms the order.

#### 1.3. Validate required checkout information fields

**File:** `tests/checkout/checkout-information-validation.spec.ts`

**Steps:**
  1. Log in as `standard_user`, add any product, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed.
  2. Leave First Name, Last Name, and Zip/Postal Code empty, then select Continue.
    - expect: The user remains on the information page.
    - expect: A validation message identifies First Name as required.
  3. Enter a first name only and select Continue.
    - expect: The user remains on the information page.
    - expect: A validation message identifies Last Name as required.
  4. Enter a last name while leaving Zip/Postal Code empty and select Continue.
    - expect: The user remains on the information page.
    - expect: A validation message identifies Zip/Postal Code as required.
  5. Enter valid values in all fields and select Continue.
    - expect: The form is accepted and Checkout: Overview is displayed.
    - expect: No validation message blocks progression.

#### 1.4. Reject locked-out user at login before checkout

**File:** `tests/checkout/locked-out-user.spec.ts`

**Steps:**
  1. Open the login page and enter username `locked_out_user` with password `secret_sauce`.
    - expect: The credentials are accepted by the form controls.
  2. Select Login.
    - expect: The user is not taken to the inventory page.
    - expect: An error message explains that the user has been locked out.
    - expect: The login controls remain available for another attempt.

#### 1.5. Preserve checkout state when navigating back and cancelling

**File:** `tests/checkout/checkout-navigation.spec.ts`

**Steps:**
  1. Log in as `standard_user`, add Sauce Labs Backpack, and open the cart.
    - expect: The cart contains the Backpack and shows quantity 1.
  2. Select Continue Shopping.
    - expect: The inventory page is displayed.
    - expect: The Backpack remains in the cart.
  3. Open the cart again and select Checkout.
    - expect: Checkout: Your Information is displayed.
  4. Enter valid customer information and select Continue.
    - expect: Checkout: Overview is displayed with the Backpack and its price summary.
  5. Select the Cancel control on the overview page.
    - expect: The user returns to the inventory page.
    - expect: The order is not completed.
    - expect: The cart state is retained unless the application explicitly documents a different behavior.
  6. Open the cart, select Checkout, then select Cancel on the information page.
    - expect: The user returns to the inventory page.
    - expect: No order completion confirmation is shown.

#### 1.6. Edit cart contents before checkout

**File:** `tests/checkout/cart-editing.spec.ts`

**Steps:**
  1. Log in as `standard_user` and add Sauce Labs Backpack and Sauce Labs Bike Light.
    - expect: The cart badge shows 2.
  2. Open the cart and remove the Backpack.
    - expect: The Backpack is removed from the cart.
    - expect: The Bike Light remains.
    - expect: The cart badge updates to 1 or is hidden when the application uses that convention.
  3. Select Continue Shopping, add Sauce Labs Fleece Jacket, and reopen the cart.
    - expect: The cart contains Bike Light and Fleece Jacket only.
    - expect: The cart badge reflects two items.
  4. Proceed through checkout with valid information.
    - expect: The overview contains only the current cart contents.
    - expect: The displayed subtotal and total reflect the edited cart, not previously removed products.

#### 1.7. Prevent checkout with an empty cart

**File:** `tests/checkout/empty-cart-checkout.spec.ts`

**Steps:**
  1. Log in as `standard_user` and open the shopping cart without adding a product.
    - expect: Your Cart is displayed with no line items.
    - expect: The cart badge is absent or indicates zero.
  2. Inspect the checkout control and attempt to use it if it is available.
    - expect: The application does not complete an order with no products.
    - expect: If navigation is allowed, the information or overview page shows a clear empty-cart state and does not allow a valid order to be finished.
  3. Return to inventory, add a product, and repeat checkout with valid information.
    - expect: The normal checkout flow becomes available and the selected product is included.

#### 1.8. Verify completion-page actions

**File:** `tests/checkout/order-completion-actions.spec.ts`

**Steps:**
  1. Complete a valid checkout for one product through Finish.
    - expect: Checkout: Complete! and Thank you for your order! are displayed.
  2. Select Back Home.
    - expect: The inventory page is displayed.
    - expect: The completed order does not remain as an active cart item.
  3. Repeat a valid checkout and select Generate PDF order on the completion page.
    - expect: A PDF order document is generated or a download is initiated.
    - expect: No unexpected error is displayed.
    - expect: The completion confirmation remains intact unless the documented behavior navigates away.

#### 1.9. Handle special characters and boundary values in customer information

**File:** `tests/checkout/checkout-input-boundaries.spec.ts`

**Steps:**
  1. Log in as `standard_user`, add a product, open the cart, and select Checkout.
    - expect: Checkout: Your Information is displayed.
  2. Enter customer names containing spaces, apostrophes, and hyphens, and enter a valid postal code containing the application's accepted format.
    - expect: The fields accept supported characters without layout or validation errors.
  3. Select Continue.
    - expect: Valid supported values allow progression to Checkout: Overview.
  4. Repeat from a fresh state with whitespace-only values and with an excessively long postal code.
    - expect: Whitespace-only required fields are rejected.
    - expect: Invalid or unsupported postal-code input is rejected or handled according to the application's validation rules.
    - expect: The user cannot finish an order while required information is invalid.
