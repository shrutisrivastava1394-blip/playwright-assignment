# Playwright Test Automation Framework

A test automation suite built with Playwright and JavaScript using the Page Object Model (POM) pattern.
Covers 4 UI tests against [SauceDemo](https://www.saucedemo.com) and 3 API tests against [ConvertAPI](https://www.convertapi.com).

---

## Project Structure

```
playwright-assignment/
├── config/
│   └── settings.json          # Controls execution mode, browser mode, credentials
├── pages/                     # Page Object Models
│   ├── BasePage.js
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
├── tests/
│   ├── ui/
│   │   ├── 01-login.spec.js       # Login tests; saves result to file
│   │   ├── 02-products.spec.js    # Products listing and sort
│   │   ├── 03-cart.spec.js        # Add to cart
│   │   └── 04-checkout.spec.js    # Checkout (reads username saved by test 1)
│   └── api/
│       ├── 01-fileDownload.spec.js  # Download JSON from URL, write to file
│       ├── 02-fileUpload.spec.js    # Upload that file to ConvertAPI
│       └── 03-authToken.spec.js     # Get a token, use it for user info
├── utils/
│   └── fileHelper.js          # File read/write utilities
├── test-data/                 # Generated at runtime (gitignored)
├── playwright.config.js
└── package.json
```

---

## Prerequisites

- Node.js >= 18
- A ConvertAPI account — free trial at https://www.convertapi.com

---

## Setup

```bash
# 1. Clone the repository
git clone <repo-url>
cd playwright-assignment

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install chromium
```

### Configure settings

Open `config/settings.json` and update the following fields:

| Key | Description | Example values |
|-----|-------------|----------------|
| `execution.mode` | Run tests in parallel or sequentially | `"sequential"` / `"parallel"` |
| `execution.browserMode` | Show browser window or not | `"headed"` / `"headless"` |
| `convertApi.secret` | Your ConvertAPI secret key | `"abc123..."` |

> **Note:** When `mode` is `"sequential"` (workers = 1), UI test 4 is guaranteed to run after test 1 and will read the username saved to `test-data/ui-results.json`. In `"parallel"` mode the file may not exist yet — the test falls back to the value in `settings.json`.

---

## Running Tests

```bash
# Run all tests (UI + API)
npm test

# Run only UI tests
npm run test:ui

# Run only API tests
npm run test:api

# View HTML report after a run
npm run test:report
```

### Switching modes without editing settings.json

```bash
# Force headed mode for a single run
npx playwright test tests/ui --headed

# Force 1 worker (sequential) for a single run
npx playwright test --workers=1
```

---

## Test Details

### UI Tests (saucedemo.com)

| # | File | What it does |
|---|------|--------------|
| 1 | `01-login.spec.js` | Valid and invalid login; writes `username` + status to `test-data/ui-results.json` |
| 2 | `02-products.spec.js` | Checks product count is > 0; verifies price sort order |
| 3 | `03-cart.spec.js` | Adds item to cart; confirms badge count and cart page |
| 4 | `04-checkout.spec.js` | Reads `username` written by test 1; completes full checkout flow |

### API Tests (ConvertAPI)

| # | File | What it does |
|---|------|--------------|
| 1 | `01-fileDownload.spec.js` | Downloads JSON from JSONPlaceholder; writes content + metadata to `test-data/downloads/` |
| 2 | `02-fileUpload.spec.js` | Reads the file from test 1; uploads it to ConvertAPI `/upload` endpoint; saves response |
| 3 | `03-authToken.spec.js` | Creates a temporary token from ConvertAPI; uses it to fetch account info |

---

## Output Files (generated at runtime)

| File | Written by |
|------|-----------|
| `test-data/ui-results.json` | All UI tests (merged) |
| `test-data/downloads/todos.json` | API Test 1 |
| `test-data/downloads/download-meta.json` | API Test 1 |
| `test-data/downloads/upload-result.json` | API Test 2 |
| `test-data/downloads/auth-result.json` | API Test 3 |
