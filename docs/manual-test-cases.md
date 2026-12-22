# Manual Test Cases — SauceDemo

Application under test: `https://www.saucedemo.com/`  
Execution scope: Manual smoke check paired with Playwright POM suite (`tests/`)

## TC-01: Valid Login
* **ID:** TC-01
* **Scenario:** Standard user signs in with valid credentials
* **Test Data:** `standard_user` / `secret_sauce`
* **Steps:**
  1. Navigate to `https://www.saucedemo.com/`.
  2. Enter `standard_user` in Username and `secret_sauce` in Password.
  3. Click **Login**.
* **Expected Result:** User is redirected to `/inventory.html` and sees the **Products** header.
* **Actual Result:** Redirected to `/inventory.html` with **Products** visible (matches Playwright suite).
* **Status:** Pass

## TC-02: Locked-Out User Login
* **ID:** TC-02
* **Scenario:** Blocked account cannot access inventory
* **Test Data:** `locked_out_user` / `secret_sauce`
* **Steps:**
  1. Open the login page.
  2. Enter `locked_out_user` and `secret_sauce`.
  3. Click **Login**.
* **Expected Result:** Error banner states the user has been locked out; URL remains on `/`.
* **Actual Result:** Locked-out error banner appeared and login was blocked.
* **Status:** Pass

## TC-03: Invalid Password Login
* **ID:** TC-03
* **Scenario:** Wrong password is rejected cleanly
* **Test Data:** `standard_user` / `wrong_pass`
* **Steps:**
  1. Open the login page.
  2. Enter `standard_user` and `wrong_pass`.
  3. Click **Login**.
* **Expected Result:** Error message indicates username and password do not match any user in this service.
* **Actual Result:** Invalid credentials error message displayed as expected.
* **Status:** Pass

## TC-04: Sort Products by Price (Low to High)
* **ID:** TC-04
* **Scenario:** Inventory prices reorder in ascending order
* **Test Data:** Sort option `lohi` (Price: low to high)
* **Steps:**
  1. Sign in as `standard_user`.
  2. Open the sort dropdown and select **Price (low to high)**.
* **Expected Result:** Displayed item prices appear in ascending numeric order.
* **Actual Result:** Items reordered from lowest to highest price.
* **Status:** Pass

## TC-05: Add and Remove Cart Items
* **ID:** TC-05
* **Scenario:** Cart badge reflects additions and removals
* **Test Data:** Sauce Labs Backpack, Sauce Labs Bike Light
* **Steps:**
  1. Sign in as `standard_user`.
  2. Click **Add to cart** on Backpack and Bike Light, then verify badge shows `2`.
  3. Click **Remove** on Bike Light.
* **Expected Result:** Cart badge updates to `1`.
* **Actual Result:** Badge moved `0` -> `2` -> `1` as expected.
* **Status:** Pass

## TC-06: End-to-End Checkout
* **ID:** TC-06
* **Scenario:** Customer completes a single-item order
* **Test Data:** Item: Sauce Labs Backpack | Customer: `Alex`, `QA`, `416001`
* **Steps:**
  1. Sign in, add Backpack, open the cart, and click **Checkout**.
  2. Enter first name, last name, and postal code, then click **Continue**.
  3. Review summary and click **Finish**.
* **Expected Result:** Confirmation screen displays `Thank you for your order!`.
* **Actual Result:** Order completed and `Thank you for your order!` appeared.
* **Status:** Pass