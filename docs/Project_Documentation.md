# Sauce Demo E2E Automation Framework
## SDET Portfolio Project — Playwright + TypeScript + Jenkins

**Author:** Chirag Khanduja  
**Application Under Test:** https://www.saucedemo.com  
**Stack:** Playwright Test · TypeScript · Page Object Model · Jenkins  
**Document version:** 1.0

---

## 1. Purpose

This project is a production-style SDET automation suite built to demonstrate end-to-end testing skills for an e-commerce application. It covers smoke, regression, negative, session/security, and full purchase journeys, with HTML reporting and a Jenkins pipeline ready for CI.

The goal is not a toy script — it mirrors how QA engineering teams structure maintainable UI automation:

- Clear separation of pages, data, fixtures, and tests
- Stable `data-test` selectors
- Tagged suites for selective CI runs
- Retries, traces, screenshots, and video on failure
- Multi-browser execution (Chromium, Firefox, WebKit)

---

## 2. Application Under Test

**Sauce Demo** is a publicly available e-commerce demo used widely for automation practice. It includes:

- Login with multiple user personas
- Product inventory with sorting
- Cart add / remove
- Multi-step checkout
- Order completion confirmation

Public demo credentials (not real secrets):

| Username | Password | Purpose |
| --- | --- | --- |
| standard_user | secret_sauce | Happy path |
| locked_out_user | secret_sauce | Negative login |
| problem_user | secret_sauce | Broken UI persona |
| performance_glitch_user | secret_sauce | Slow response persona |

---

## 3. Architecture

### 3.1 High-level flow

```
Test Spec
   │
   ▼
Custom Fixtures (loginPage, inventoryPage, …)
   │
   ▼
Page Objects (actions + locators)
   │
   ▼
Sauce Demo UI
   │
   ▼
Assertions + HTML / JUnit / JSON reports
```

### 3.2 Folder structure

```
automationPlaywrightTSECOM/
├── Jenkinsfile                 # CI pipeline
├── playwright.config.ts        # browsers, reporters, timeouts
├── package.json
├── src/
│   ├── data/testData.ts        # users, products, error strings
│   ├── fixtures/testFixtures.ts
│   ├── helpers/authHelper.ts
│   └── pages/                  # POM layer
└── tests/
    ├── smoke/
    ├── regression/
    ├── negative/
    └── e2e/
```

### 3.3 Design choices

**Page Object Model**  
Each screen owns its locators and user actions. Specs stay readable and rarely touch raw selectors.

**Fixtures**  
Playwright fixtures inject page objects into tests, reducing boilerplate and keeping setup consistent.

**Central test data**  
Credentials, product IDs, checkout payloads, and expected error messages live in one module so assertions stay DRY.

**Tagging**  
Suites use Playwright grep tags: `@smoke`, `@regression`, `@negative`, `@e2e`. Jenkins parameters map directly to these tags.

---

## 4. Test coverage matrix

| Suite | Focus | Examples |
| --- | --- | --- |
| Smoke | Critical path sanity | Login page loads, standard login, add to cart badge, open cart |
| Regression | Core features | Name/price sort, product details, cart CRUD, logout, session guards |
| Negative | Validation & errors | Locked user, empty fields, bad password, checkout required fields |
| E2E | Business journeys | Single-item purchase, multi-item totals, abandon checkout |

### 4.1 Functional areas

1. **Authentication** — valid login, locked user, missing fields, invalid credentials  
2. **Catalog** — product count, names/prices, A–Z / Z–A / price sorts  
3. **Product details** — navigation, add/remove from PDP  
4. **Cart** — multi-add, remove, continue shopping, badge sync  
5. **Checkout** — info validation, overview totals (subtotal + tax = total), completion  
6. **Session control** — deep-link blocking when logged out, back-button after logout  

### 4.2 Assertion style

- Prefer Playwright web-first assertions (`toBeVisible`, `toHaveURL`, `toHaveText`)
- Business rules asserted in plain expect (sorted lists, money rounding)
- Failure artifacts: screenshot + video + trace (on retry)

---

## 5. Local setup

### Prerequisites

- Node.js 18+ (20 LTS recommended)
- npm 9+
- Git

### Install & run

```bash
git clone <repo-url>
cd automationPlaywrightTSECOM
npm install
npx playwright install
cp .env.example .env
npm test
```

### Useful scripts

| Script | Description |
| --- | --- |
| `npm test` | Full suite, all configured browsers |
| `npm run test:smoke` | Smoke only |
| `npm run test:regression` | Regression only |
| `npm run test:negative` | Negative only |
| `npm run test:e2e` | Purchase journeys |
| `npm run test:chrome` | Chromium project |
| `npm run test:headed` | Visible browser |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Open HTML report |
| `npm run typecheck` | TypeScript compile check |

---

## 6. Reporting

Configured in `playwright.config.ts`:

1. **List** — console progress during the run  
2. **HTML** — `playwright-report/index.html` (primary portfolio artifact)  
3. **JUnit** — `test-results/junit-results.xml` for Jenkins trends  
4. **JSON** — `test-results/results.json` for tooling / dashboards  

On failure Playwright retains:

- Screenshot
- Video
- Trace (on first retry in CI)

Open the HTML report locally:

```bash
npm run report
```

---

## 7. Jenkins CI setup

### 7.1 Plugins required

- Pipeline
- HTML Publisher
- JUnit
- NodeJS (optional if Node is preinstalled on agents)

### 7.2 Job configuration

1. New Item → Pipeline  
2. Definition: Pipeline script from SCM (or pasted Jenkinsfile)  
3. Parameters exposed by the Jenkinsfile:
   - `SUITE`: all | smoke | regression | negative | e2e  
   - `BROWSER`: chromium | firefox | webkit | all  

### 7.3 Pipeline stages

1. **Checkout** — pull source  
2. **Setup Node** — `npm ci` + Playwright browser install  
3. **Typecheck** — `tsc --noEmit`  
4. **Run Tests** — tagged suite / browser project  
5. **Post** — publish HTML report, ingest JUnit, archive artifacts  

### 7.4 Sample agent notes

- Linux agents need Playwright OS dependencies (`npx playwright install --with-deps`)  
- Set `CI=true` (already in Jenkinsfile) to enable retries and forbid `.only`  
- Keep `PLAYWRIGHT_BROWSERS_PATH` on the agent disk to speed subsequent builds  

---

## 8. Coding standards used

- TypeScript strict mode  
- Meaningful page method names (`loginAs`, `addProductById`, `expectLoaded`)  
- Prefer `data-test` attributes over brittle CSS/XPath  
- No hard sleeps in happy-path tests; use Playwright auto-waiting  
- Keep specs focused — one behavior per test where practical  
- Shared data and helpers instead of copy-paste credentials  

These are the same conventions most product QA teams expect in code review.

---

## 9. How to extend the suite

1. Add a locator/action on the relevant page class  
2. Add test data constants if needed  
3. Write a tagged spec under the right suite folder  
4. Run locally with grep, then add to Jenkins `SUITE` if a new tag is introduced  

Example:

```ts
test('new catalog filter @regression', async ({ inventoryPage }) => {
  // arrange / act / assert
});
```

---

## 10. Portfolio talking points

When presenting this project in interviews, highlight:

- **Framework design** — POM + fixtures vs. raw scripts  
- **Risk-based suites** — smoke for PR, full regression nightly  
- **Negative testing** — not only happy path  
- **CI evidence** — Jenkins parameters, HTML + JUnit publishing  
- **Debuggability** — traces, screenshots, video on failure  
- **Cross-browser** — Chromium / Firefox / WebKit projects  

---

## 11. Limitations & intentional scope

- Sauce Demo has no real payment gateway; checkout is simulated  
- Visual / accessibility tooling (Percy, axe) is out of scope for v1 but can be layered on  
- API coverage is limited because the app is primarily a front-end demo  
- Credentials are public demo accounts by design  

---

## 12. Conclusion

This repository is a complete, interview-ready SDET e-commerce automation project: maintainable TypeScript Playwright tests, structured suites, HTML reporting, and Jenkins CI. It is suitable to showcase on a resume, GitHub portfolio, and in technical discussions about test strategy and framework design.

---

*End of document*
