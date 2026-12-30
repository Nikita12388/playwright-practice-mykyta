# Playwright Practice: Practice Software Testing
 
End-to-end UI tests for the [Practice Software Testing](https://practicesoftwaretesting.com) demo web shop, written with [Playwright](https://playwright.dev) and TypeScript.
 
> This is a learning project. It is built step by step: the first iteration contains a single login test, and the structure will grow as new topics are covered.
 
## Table of contents
 
- [Tech stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running tests](#running-tests)
- [Test reports](#test-reports)
- [Project structure](#project-structure)
- [Test cases](#test-cases)
- [Page objects](#page-objects)
- [Fixtures](#fixtures)
- [Authentication](#authentication)
- [Configuration](#configuration)
- [GitHub Actions CI](#github-actions-ci)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)
- [Roadmap](#roadmap)
 
## Tech stack
 
| Tool | Purpose |
|------|---------|
| [Playwright Test](https://playwright.dev/docs/intro) | Test runner, assertions, browser automation |
| [TypeScript](https://www.typescriptlang.org/) | Language used for the tests |
| [Node.js](https://nodejs.org/) and npm | Runtime and package manager |
 
## Prerequisites
 
- **Node.js** LTS (version 20 or newer is recommended). Check with `node -v`.
- **npm** (installed together with Node.js). Check with `npm -v`.
- **Git**. Check with `git --version`.
- Recommended: [VS Code](https://code.visualstudio.com/) with the *Playwright Test for VS Code* extension.
 
## Installation
 
```bash
# 1. Clone the repository
git clone <repository-url>
cd <repository-folder>
 
# 2. Install dependencies
npm install
 
# 3. Download the browsers used by Playwright
npx playwright install
```
 
## Running tests
 
Run all tests:
 
```bash
npx playwright test
```
 
Other useful commands:
 
| Command | What it does |
|---------|--------------|
| `npx playwright test tests/login.spec.ts` | Run a single test file |
| `npx playwright test -g "valid credentials"` | Run tests whose title matches the text |
| `npx playwright test --headed` | Run with a visible browser window |
| `npx playwright test --ui` | Open UI Mode (step-by-step view with screenshots) |
| `npx playwright test --debug` | Open the Playwright Inspector and step through the test |
| `npx playwright test --project=chromium` | Run in one browser only |
| `npx playwright codegen https://practicesoftwaretesting.com` | Record actions and generate code |
 
## Test reports
 
After a run, open the HTML report:
 
```bash
npx playwright show-report
```
 
The `playwright-report/` and `test-results/` folders are generated automatically and are excluded from Git via `.gitignore`.
 
## Project structure
 
```text
.
├── fixtures/
│   └── fixtures.ts          # Custom `test` with the `app` and `loggedInApp` fixtures
├── pages/                   # Page objects
│   ├── fragments/
│   │   └── HeaderFragment.ts # Navigation bar shared by all pages
│   ├── App.ts               # Creates all page objects; tests get it from the `app` fixture
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── AccountPage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts          # Checkout step 1: cart
│   ├── CheckoutSignInPage.ts # Checkout step 2: sign in
│   ├── BillingAddressPage.ts # Checkout step 3: billing address
│   └── PaymentPage.ts       # Checkout step 4: payment
├── test-data/
│   ├── categories.ts        # Enums with product categories: HandTools, PowerTools, Other
│   ├── checkout.ts          # Billing address and credit card data
│   └── users.ts             # Demo customer credentials
├── utils/
│   └── date.ts              # Card expiration date helper
├── tests/
│   ├── auth.login.spec.ts   # Logs in once and saves the session
│   ├── cart.spec.ts         # Add to cart test
│   ├── checkout.spec.ts     # Buy a product as a logged-in user (uses `loggedInApp`)
│   ├── filter.spec.ts       # Filter products by category
│   ├── login.spec.ts        # Account page test (uses the saved session)
│   ├── product.spec.ts      # Product details test
│   └── sorting.spec.ts      # Sorting by name and by price, parameterized
├── .github/
│   └── workflows/
│       └── playwright.yml   # GitHub Actions CI workflow
├── playwright.config.ts     # Playwright configuration
├── package.json             # Dependencies and project metadata
├── package-lock.json        # Locked dependency versions
├── .gitignore               # Files excluded from Git
└── README.md                # This file
```
 
## Test cases
 
### Setup: Log in and save the session

**File:** `tests/auth.login.spec.ts` (project `auth`, runs before all other tests)

| Step | Action |
|------|--------|
| 1 | Open `https://practicesoftwaretesting.com/auth/login` |
| 2 | Fill in the email and password of the demo customer account and click **Login** |
| 3 | Check that the URL is `/account` and "Jane Doe" is shown in the header |
| 4 | Save the session to `playwright/.auth/user.json` |

The credentials belong to the public demo account provided for this application and contain no real data.

### Test 1: Verify logged-in user can open the account page

**File:** `tests/login.spec.ts` (uses the saved session: `test.use({ storageState: 'playwright/.auth/user.json' })`)

| Step | Action |
|------|--------|
| 1 | Open `https://practicesoftwaretesting.com/account` |

**Expected results:**

- The URL is `https://practicesoftwaretesting.com/account`.
- The page title is "My account".
- The user name "Jane Doe" is displayed in the navigation bar.

### Test 2: Verify user can view product details

**File:** `tests/product.spec.ts`

| Step | Action |
|------|--------|
| 1 | Open the home page `https://practicesoftwaretesting.com` |
| 2 | Click the product **Combination Pliers** |

**Expected results:**

- The URL contains `https://practicesoftwaretesting.com/product`.
- The product name is "Combination Pliers".
- The product price is 14.15.
- The **Add to Cart** button is visible.
- The **Add to Favorites** button is visible.

### Test 3: Verify user can add product to cart

**File:** `tests/cart.spec.ts`

| Step | Action |
|------|--------|
| 1 | Open the home page `https://practicesoftwaretesting.com` |
| 2 | Click the product **Slip Joint Pliers** |
| 3 | Click **Add to cart** |
| 4 | Click the cart icon in the header |

**Expected results:**

- After step 2: the URL contains `/product`, the product name is "Slip Joint Pliers", the price is 9.17.
- After step 3: the alert "Product added to shopping cart." is shown and disappears within 8 seconds; the cart icon shows 1.
- After step 4: the URL is `https://practicesoftwaretesting.com/checkout`, the cart has 1 product, "Slip Joint Pliers", and the **Proceed to checkout** button is visible.

### Tests 4 and 5: Verify user can perform sorting by name (ascending and descending)

**File:** `tests/sorting.spec.ts` (one [parameterized](https://playwright.dev/docs/test-parameterize) test that runs once for each sort option)

| Step | Action |
|------|--------|
| 1 | Open the home page `https://practicesoftwaretesting.com` |
| 2 | Select **Name (A - Z)** or **Name (Z - A)** in the sort dropdown |

**Expected results:**

- All displayed product names are sorted A to Z (ascending) or Z to A (descending).

### Tests 6 and 7: Verify user can perform sorting by price (ascending and descending)

**File:** `tests/sorting.spec.ts` (parameterized, like tests 4 and 5)

| Step | Action |
|------|--------|
| 1 | Open the home page `https://practicesoftwaretesting.com` |
| 2 | Select **Price (Low - High)** or **Price (High - Low)** in the sort dropdown |

**Expected results:**

- All displayed product prices are sorted from low to high (ascending) or from high to low (descending).

### Test 8: Verify user can filter products by category

**File:** `tests/filter.spec.ts`

| Step | Action |
|------|--------|
| 1 | Open the home page `https://practicesoftwaretesting.com` |
| 2 | Select **Sander** in the category list |

**Expected results:**

- At least one product is displayed, and every displayed product has "Sander" in its name.

Categories are stored as enums in `test-data/categories.ts`: `HandTools`, `PowerTools` and `Other`, one enum per category group on the site.

### Test 9: Verify logged-in user can buy a product with a credit card

**File:** `tests/checkout.spec.ts` (uses the `loggedInApp` fixture)

| Step | Action |
|------|--------|
| 1 | Start already logged in (the `loggedInApp` fixture loads the saved session, no UI login) |
| 2 | Open the home page, remember the name and price of the first product, add it to the cart |
| 3 | Open the cart |
| 4 | Click **Proceed to checkout** |
| 5 | Click **Proceed to checkout** on the sign in step |
| 6 | Fill in the empty billing address fields: country, postcode, house number, state |
| 7 | Select **Credit Card**, enter card number `1111-1111-1111-1111`, expiration date (today + 3 months, `MM/YYYY`), CVV `111` and card holder name, click **Confirm** |

**Expected results:**

- After step 3: the product name, price and total in the cart match the added product.
- After step 4: the user is already logged in: the message "you are already logged in" is shown and there is no login form.
- After step 7: the message "Payment was successful" is shown.

## Page objects

Tests do not use locators directly. Each page of the site has a class in `pages/` with its locators and actions:

- `HomePage`, `LoginPage`, `AccountPage`, `ProductPage`: pages of the site.
- `CartPage`, `CheckoutSignInPage`, `BillingAddressPage`, `PaymentPage`: the four steps of checkout. They all have the same URL (`/checkout`), but different content.
- `HeaderFragment`: the navigation bar that every page has. Each page object creates it, and tests reach it through `somePage.header`.
- `App`: creates all page objects at once and gives access to them: `app.homePage`, `app.cartPage` and so on.

Locators use `getByTestId`. The site marks elements with the `data-test` attribute, so `playwright.config.ts` sets `testIdAttribute: 'data-test'`.

## Fixtures

Tests import `test` and `expect` from `fixtures/fixtures.ts`, not from `@playwright/test`. This `test` has two extra fixtures:

| Fixture | What it gives the test |
|---------|------------------------|
| `app` | an `App` object with all page objects, for a guest user |
| `loggedInApp` | the same page objects, but in a new browser context created from the saved session `playwright/.auth/user.json`. No UI login |

```ts
import { test, expect } from '../fixtures/fixtures';

test('Example', async ({ app }) => {
  await app.homePage.open();
});
```

## Authentication

Logging in through the UI in every test is slow, so the project logs in only once:

1. The `auth` project runs `tests/auth.login.spec.ts`. It logs in and saves the session (cookies and localStorage) to `playwright/.auth/user.json`.
2. The `chromium`, `firefox` and `webkit` projects have `dependencies: ['auth']`, so they start only after `auth` has passed.
3. A test that needs a logged-in user either adds `test.use({ storageState: authFile })` or uses the `loggedInApp` fixture. `storageState` is **not** set in `playwright.config.ts`, otherwise every test (also guest tests) would start logged in.

The session file is in `.gitignore` and is created again on every run.

## Configuration
 
The main settings live in `playwright.config.ts`:
 
- the folder with tests (`tests`);
- the shared base URL for the Practice Software Testing website;
- the list of browsers (`projects`). By default the tests run in several browsers, so use `--project=chromium` for a faster local run;
- reporter, retries and parallel execution options.
 
See the [Playwright configuration docs](https://playwright.dev/docs/test-configuration) for all available options.
 
## GitHub Actions CI

The `.github/workflows/playwright.yml` workflow runs automatically on pushes and pull requests:

1. checks out the repository;
2. installs Node.js 22 and npm dependencies;
3. installs Playwright browsers and system dependencies;
4. runs the tests on Ubuntu;
5. uploads the HTML report as a build artifact.

## Troubleshooting
 
**Playwright says that browsers are not installed.**
Run `npx playwright install`.
 
**Windows PowerShell: "running scripts is disabled on this system".**
Allow scripts for the current user once:
 
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
 
**The test fails with a timeout on the first step.**
The tested application is a public demo site and can be slow or temporarily unavailable. Open it in a browser and run the test again.
 
**You want to see what the test is doing.**
Run it with `--headed` or `--ui`.
 
## Contributing
 
1. Create a branch from `main`:
   ```bash
   git switch -c feature/<short-description>
   ```
2. Commit your changes and push the branch:
   ```bash
   git add .
   git commit -m "Short description of the change"
   git push -u origin feature/<short-description>
   ```
3. Open a Pull Request into `main` and wait for the review.
 
Do not push directly to `main`.
 
## Roadmap
 
Ideas for the next iterations:
 
- add tests for registration and product search;
- move the remaining test data (product names, prices) out of the tests.
 
## Author
 
Mykyta