TEST PLAN
1. Introduction

This test plan demonstrates my functional test planning and automation approach against the DemoBlaze website. The focus is on a small, high-value set of functional tests that validate critical user behaviour while keeping the automation maintainable and resilient to the site’s known inconsistencies.

2. Scope and Priorities

In scope

End-to-end workflows
Verify a user can add products to the cart, checkout, and complete payment.

Cart state changes
Verify users can add and remove items from the cart.

Price calculation correctness
Verify the cart total matches the sum of individual item prices.

Out of scope

To keep the suite focused, I deprioritised:

Visual/UI styling checks (e.g. product descriptions, static prices, titles)

Non-functional testing (performance/load)

Broad cross-browser coverage

3. Test Strategy

Scenarios were selected because they represent critical user journeys, are repeatable, and are likely to surface real defects, particularly around cart calculations and checkout.

I prioritised a focused automation suite with clear assertions and deliberately avoided low-signal static checks—such as validating every product tile’s description or price—that increase maintenance cost without materially reducing functional risk.

Cart-related tests are designed to be robust and repeatable without assuming an empty cart. During testing, I observed asynchronous rendering, temporary empty states, and page refreshes on delete actions, which can introduce race conditions. Assertions are therefore based on the stabilised rendered state, with appropriate waits before reading prices or modifying cart items.

Where test data is generated (e.g. registration), I use unique values to avoid collisions.

4. Tools and Framework Strategy

I chose Playwright with TypeScript for its reliable browser automation with built-in auto-waiting, parallel execution, and reporting, as well as strong trace/debug tooling for investigating flaky UI behaviour. TypeScript improves maintainability through typing and autocomplete.

I used a Page Object Model to keep tests readable and clearly separate test intent from UI interaction. I implemented encapsulation to keep responsibilities well defined, with the framework structured to support interfaces, inheritance, and additional OOP patterns as it evolves.

5. Automated Test Cases Implemented

I implemented three automated tests:

TC-1: Register user + multi-category purchase (E2E)

Steps

Register a new user

Add items from multiple categories

Place an order

Expected Result
A success message is displayed, and the order confirmation includes a valid order ID and a total amount greater than zero.

Actual Result
A success message is displayed, and the order confirmation includes a valid order ID and a total amount greater than zero.

Rationale
Validates the primary end-to-end user purchase journey. Further details are described in the Test Strategy section of the test plan.

TC-2: Login + add item + delete item from cart

Steps

Log in as an existing user

Add an item to the cart and remove it

Verify cart updates

Expected Result
The user can add and remove an item from the cart, and the final cart item count does not exceed the initial count.

Actual Result
The cart item count remains unchanged compared to the initial count.

Rationale
Validates cart mutation and UI update behaviour, confirming that core cart functionality works as expected. Further details are described in the Test Strategy section of the test plan.

TC-3: Login + cart total equals sum of item prices

Steps

Add one or more items to the cart

Calculate the sum of individual item prices

Compare the calculated sum with the displayed cart total

Expected Result
The calculated sum of individual item prices matches the cart total displayed on the cart page.

Actual Result
The calculated sum matches the displayed cart total.

Rationale
Validates business-critical price calculation logic. Further details are described in the Test Strategy section of the test plan.

6. Risk and Mitigation

Observed risks include asynchronous cart rendering, page refreshes on delete, and UI synchronisation issues. To mitigate this, I avoided strict empty-cart preconditions, used stable synchronisation points, and focused assertions on functional outcomes rather than transient UI states.

7. Issues: 

Defect 1: Cart items are not rendered immediately on initial navigation

Severity: Medium
Priority: Medium

Steps to Reproduce

Navigate to https://www.demoblaze.com/cart.html

Click Log In from the top menu

Enter username mtest100 and password mtest100

Click Login

After successful login, click Home

Select any product

Click Add to cart

Click OK on the confirmation dialog

Click the Cart link from the top menu

Expected Result

All items currently in the cart should be displayed immediately upon navigating to the cart page.

Actual Result

The cart initially appears empty. After a few seconds, all cart items are rendered asynchronously.

Notes / Observations

Cart items appear to be stored in browser storage and rendered asynchronously into the DOM, causing a temporary empty state that may confuse users and lead to automation flakiness.

Defect 2: Duplicate cart items are displayed as multiple rows instead of a single aggregated entry

Severity: Medium
Priority: Low

Impact

Duplicate items are displayed as separate rows rather than as a single row with a quantity indicator. This increases DOM size unnecessarily, affects rendering performance, and complicates cart management and automation.

Defect 3: Deleting a cart item refreshes the entire page

Severity: High
Priority: High

Impact

Causes unnecessary full-page reloads

Introduces UI flicker and delayed updates

Makes deletion of multiple items unreliable in automated tests due to page refresh and asynchronous re-rendering

Defect 4: No loading indicator displayed while cart items are rendering

Severity: Low
Priority: Low

Impact

This is a usability issue that can confuse users while cart items are loading asynchronously, although it does not impact core functionality.

Defect 5: Cart behaviour is non-deterministic across sessions

Severity: High
Priority: Medium

Impact

Inconsistent cart behaviour impacts reliability, test repeatability, and user trust. While not always user-visible, it introduces significant risk and should be addressed after higher-priority UI issues are resolved.

Defect 6: Cart UI updates are not synchronised with backend state

Severity: Medium
Priority: Medium

Impact

Delayed or unsynchronised UI updates can cause temporary incorrect states and race conditions. While the UI may eventually reflect the correct data, this inconsistency negatively affects both user experience and automation reliability

7. Conclusion

This suite is intentionally small but high-impact, demonstrating a risk-based testing approach, stable automation design, and clear documentation of limitations.