# Automated Test Cases — Automation Exercise

This document is the canonical list of automated scenarios in the project. The automation status is based on the current Playwright test suite.

## TC-001 — Search for a product and open its details

- **ID:** TC-001
- **Title:** User finds a product and opens its details page
- **Feature:** Product search and product details
- **Test type:** UI
- **Priority:** Critical
- **Tags:** `@ui`, `@search`, `@smoke`, `@critical`, `@regression`
- **Preconditions:**
  - The Automation Exercise website is available.
  - The `Blue Top` product with ID `1` exists in the catalog.
  - The user is on the home page.
- **Steps:**
  1. Open the product catalog.
  2. Search for `Blue Top`.
  3. Verify the single search result.
  4. Open the product details page.
- **Expected result:** The product details page for ID `1` opens and displays the expected name, category, price and availability.
- **Automation status:** Automated

## TC-002 — Add a product to the cart

- **ID:** TC-002
- **Title:** User adds a product to the cart
- **Feature:** Shopping cart
- **Test type:** UI
- **Priority:** Critical
- **Tags:** `@ui`, `@cart`, `@smoke`, `@critical`, `@regression`
- **Preconditions:**
  - The website is available.
  - The `Blue Top` product exists and is available.
  - A new browser context has an empty cart.
- **Steps:**
  1. Find and open `Blue Top`.
  2. Add the product to the cart.
  3. Open the cart from the confirmation modal.
  4. Verify the cart contents.
- **Expected result:** The cart contains one `Blue Top` with the expected price, quantity and total.
- **Automation status:** Automated

## TC-003 — Filter Women products by Tops

- **ID:** TC-003
- **Title:** User filters products by Women → Tops
- **Feature:** Product category filtering
- **Test type:** UI
- **Priority:** Medium
- **Tags:** `@ui`, `@category`, `@regression`
- **Preconditions:**
  - The website is available.
  - The `Women` section and `Tops` category exist.
- **Steps:**
  1. Open the product catalog.
  2. Expand the `Women` category section.
  3. Select `Tops`.
  4. Verify the category page and products.
- **Expected result:** The Women Tops page opens, contains `Blue Top` and does not contain `Men Tshirt`.
- **Automation status:** Automated

## TC-004 — Filter Men products by Tshirts

- **ID:** TC-004
- **Title:** User filters products by Men → Tshirts
- **Feature:** Product category filtering
- **Test type:** UI
- **Priority:** Medium
- **Tags:** `@ui`, `@category`, `@regression`
- **Preconditions:**
  - The website is available.
  - The `Men` section and `Tshirts` category exist.
- **Steps:**
  1. Open the product catalog.
  2. Expand the `Men` category section.
  3. Select `Tshirts`.
  4. Verify the category page and products.
- **Expected result:** The Men Tshirts page opens, contains `Men Tshirt` and does not contain `Blue Top`.
- **Automation status:** Automated

## TC-005 — Get the product list through API

- **ID:** TC-005
- **Title:** API returns the product list
- **Feature:** Products API
- **Test type:** API
- **Priority:** Critical
- **Tags:** `@api`, `@products`, `@smoke`, `@critical`, `@regression`
- **Preconditions:**
  - The Automation Exercise API is available.
  - `Blue Top` exists in the catalog.
- **Steps:**
  1. Send `GET /api/productsList`.
  2. Parse the response.
  3. Validate the product collection schema.
  4. Find the expected product.
- **Expected result:** HTTP status and response code are `200`; a non-empty product list with the expected fields and `Blue Top` is returned.
- **Automation status:** Automated

## TC-006 — Create a user through API

- **ID:** TC-006
- **Title:** API creates a new user
- **Feature:** Users API
- **Test type:** API
- **Priority:** High
- **Tags:** `@api`, `@users`, `@create`, `@regression`
- **Preconditions:**
  - The API is available.
  - Valid user data with a unique email is generated.
- **Steps:**
  1. Send `POST /api/createAccount` with valid data.
  2. Validate the response.
  3. Delete the created user during fixture teardown.
- **Expected result:** The API returns HTTP `200`, response code `201` and `User created!`; the temporary user is removed after the test.
- **Automation status:** Automated

## TC-007 — Reject invalid API login

- **ID:** TC-007
- **Title:** API rejects login with invalid credentials
- **Feature:** Users API authentication
- **Test type:** API
- **Priority:** High
- **Tags:** `@api`, `@users`, `@negative`, `@regression`
- **Preconditions:**
  - The API is available.
  - The supplied credentials do not belong to a registered user.
- **Steps:**
  1. Send `POST /api/verifyLogin` with invalid credentials.
  2. Validate the response.
- **Expected result:** The API returns HTTP `200`, response code `404` and `User not found!`.
- **Automation status:** Automated

## TC-008 — Authorize a registered user through API

- **ID:** TC-008
- **Title:** API authorizes a registered user
- **Feature:** Users API authentication
- **Test type:** API
- **Priority:** Critical
- **Tags:** `@api`, `@users`, `@login`, `@smoke`, `@critical`, `@regression`
- **Preconditions:**
  - The API is available.
  - A temporary user with a unique email is created through API.
- **Steps:**
  1. Send `POST /api/verifyLogin` with the temporary user's credentials.
  2. Validate the response.
  3. Delete the user during fixture teardown.
- **Expected result:** The API returns HTTP `200`, response code `200` and `User exists!`; cleanup removes the user.
- **Automation status:** Automated

## TC-009 — Register a user through UI

- **ID:** TC-009
- **Title:** User registers a new account
- **Feature:** User registration
- **Test type:** UI
- **Priority:** Critical
- **Tags:** `@ui`, `@registration`, `@smoke`, `@critical`, `@regression`
- **Preconditions:**
  - The website and API are available.
  - Unique valid user data is generated.
  - The user is on the home page.
- **Steps:**
  1. Open `Signup / Login`.
  2. Submit a name and unique email.
  3. Complete the registration form.
  4. Create the account and continue to the home page.
  5. Verify authorization.
  6. Delete the account through UI.
- **Expected result:** The account is created, the header displays the registered user and account deletion succeeds. API teardown removes the user if UI cleanup is interrupted.
- **Automation status:** Automated

## TC-010 — Log in through UI with valid credentials

- **ID:** TC-010
- **Title:** User logs in with valid credentials
- **Feature:** User authentication
- **Test type:** UI
- **Priority:** Critical
- **Tags:** `@api`, `@ui`, `@hybrid`, `@login`, `@positive`, `@smoke`, `@critical`, `@regression`
- **Preconditions:**
  - The website and API are available.
  - A temporary user with a unique email is created through API.
- **Steps:**
  1. Open `Signup / Login`.
  2. Submit valid credentials through the login form.
  3. Verify the authenticated header state.
  4. Delete the temporary user through API teardown.
- **Expected result:** The header displays the temporary user's name and cleanup removes the account.
- **Automation status:** Automated

## TC-011 — Reject invalid UI login

- **ID:** TC-011
- **Title:** User cannot log in with invalid credentials
- **Feature:** User authentication
- **Test type:** UI
- **Priority:** High
- **Tags:** `@ui`, `@login`, `@negative`, `@regression`
- **Preconditions:**
  - The website is available.
  - The supplied credentials do not belong to a registered user.
- **Steps:**
  1. Open `Signup / Login`.
  2. Submit invalid credentials.
  3. Verify the error state.
- **Expected result:** The user remains unauthorized and the incorrect credentials message is displayed.
- **Automation status:** Automated

## TC-012 — Remove a product from the cart

- **ID:** TC-012
- **Title:** User removes a product from the cart
- **Feature:** Shopping cart
- **Test type:** UI
- **Priority:** High
- **Tags:** `@ui`, `@cart`, `@removal`, `@regression`
- **Preconditions:**
  - The website is available.
  - `Blue Top` exists and is available.
  - A new browser context has an empty cart.
- **Steps:**
  1. Find and open `Blue Top`.
  2. Add it to the cart and open the cart.
  3. Verify the product data.
  4. Remove the product.
- **Expected result:** The product row disappears and the cart contains no product rows.
- **Automation status:** Automated

## TC-013 — Subscribe on the home page

- **ID:** TC-013
- **Title:** User subscribes on the home page
- **Feature:** Email subscription
- **Test type:** UI
- **Priority:** Medium
- **Tags:** `@ui`, `@subscription`, `@regression`
- **Preconditions:**
  - The website is available.
  - A unique valid email is generated.
- **Steps:**
  1. Scroll to the footer subscription form.
  2. Verify that the form is visible.
  3. Submit the unique email.
- **Expected result:** The successful subscription message is displayed.
- **Automation status:** Automated

## TC-014 — Submit a product review

- **ID:** TC-014
- **Title:** User adds a product review
- **Feature:** Product reviews
- **Test type:** UI
- **Priority:** Medium
- **Tags:** `@ui`, `@review`, `@regression`
- **Preconditions:**
  - The website is available.
  - `Blue Top` exists.
  - Unique reviewer data is generated.
- **Steps:**
  1. Find and open `Blue Top`.
  2. Verify that the review form is visible.
  3. Submit the reviewer name, email and text.
- **Expected result:** The review confirmation message is displayed.
- **Automation status:** Automated

## TC-015 — Verify an API product through UI

- **ID:** TC-015
- **Title:** Product returned by API is available through UI
- **Feature:** Product API/UI consistency
- **Test type:** UI
- **Priority:** High
- **Tags:** `@api`, `@ui`, `@hybrid`, `@products`, `@regression`
- **Preconditions:**
  - The website and API are available.
  - Product ID `1` exists in the API and UI catalog.
- **Steps:**
  1. Request the product list through API.
  2. Find product ID `1` and validate its summary.
  3. Search for the API product through UI.
  4. Open and verify its details.
- **Expected result:** The API product is found through UI and the displayed name, price, category and availability match the expected data.
- **Automation status:** Automated

## TC-016 — Open the application home page

- **ID:** TC-016
- **Title:** Application home page opens
- **Feature:** Application availability
- **Test type:** UI
- **Priority:** Critical
- **Tags:** `@ui`, `@smoke`, `@critical`, `@regression`
- **Preconditions:**
  - The Automation Exercise website is available.
- **Steps:**
  1. Navigate to the configured base URL.
  2. Verify the page title and header.
  3. Verify the main navigation.
- **Expected result:** The home page opens with the expected title, header and primary navigation links.
- **Automation status:** Automated
