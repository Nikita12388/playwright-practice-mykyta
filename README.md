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
├── pages/                   # Page objects
│   ├── fragments/
│   │   └── HeaderFragment.ts # Navigation bar shared by all pages
│   ├── HomePage.ts
│   ├── LoginPage.ts
│   ├── AccountPage.ts
│   └── ProductPage.ts
├── tests/
│   ├── login.spec.ts        # Login test
│   └── product.spec.ts      # Product details test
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
 
### Test 1: Verify login with valid credentials
 
**File:** `tests/login.spec.ts`
 
| Step | Action |
|------|--------|
| 1 | Open the home page `https://practicesoftwaretesting.com` |
| 2 | Click **Sign in** in the header |
| 3 | Fill in the email and password of the demo customer account |
| 4 | Click the **Login** button |
 
**Expected results:**
 
- The URL is `https://practicesoftwaretesting.com/account`.
- The page title is "My account".
- The user name "Jane Doe" is displayed in the navigation bar.
 
The credentials belong to the public demo account provided for this application and contain no real data.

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
 
## Page objects

Tests do not use locators directly. Each page of the site has a class in `pages/` with its locators and actions:

- `HomePage`, `LoginPage`, `AccountPage`, `ProductPage`: page objects that tests create.
- `HeaderFragment`: the navigation bar that every page has. Tests do not create it: each page object creates it, and tests reach it through `somePage.header`.

Locators use `getByTestId`. The site marks elements with the `data-test` attribute, so `playwright.config.ts` sets `testIdAttribute: 'data-test'`.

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
2. installs Node.js 20 and npm dependencies;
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
 
- add tests for registration, product search and the shopping cart;
- move test data out of the tests;
- run the tests automatically with GitHub Actions.
 
## Author
 
Mykyta