# Sauce Demo E2E Automation — Playwright + TypeScript

SDET-style end-to-end test suite for [Sauce Demo](https://www.saucedemo.com), an e-commerce demo app. Built for resume / portfolio use: Page Object Model, tagged suites, HTML + JUnit reporting, and a ready Jenkins pipeline.

## Stack

| Layer | Choice |
| --- | --- |
| Language | TypeScript |
| Runner | Playwright Test |
| Pattern | Page Object Model + fixtures |
| CI | Jenkins (`Jenkinsfile`) |
| Reports | Playwright HTML, JUnit XML, JSON |

## What's covered

- **Smoke** — login shell, product grid, cart badge, cart navigation  
- **Regression** — sorting, product details, cart CRUD, logout, session guards  
- **Negative** — locked user, empty/invalid credentials, checkout field validation  
- **E2E** — single & multi-item purchase, total = subtotal + tax, abandon checkout  

## Project layout

```
├── Jenkinsfile
├── playwright.config.ts
├── package.json
├── src/
│   ├── data/          # users, products, expected errors
│   ├── fixtures/      # custom Playwright fixtures
│   ├── helpers/       # auth + assertion helpers
│   └── pages/         # POM classes
├── tests/
│   ├── smoke/
│   ├── regression/
│   ├── negative/
│   └── e2e/
└── Jenkinsfile
```

> Local `docs/` (PDF/HTML project write-up) stays on your machine only and is gitignored.
## Quick start

```bash
# 1. Install
npm install
npx playwright install

# 2. Env (optional)
cp .env.example .env

# 3. Run everything (Chromium / Firefox / WebKit)
npm test

# 4. Suites
npm run test:smoke
npm run test:regression
npm run test:negative
npm run test:e2e

# 5. Open HTML report
npm run report
```

## Jenkins

1. Create a **Pipeline** job.  
2. Point SCM at this repo (or paste `Jenkinsfile`).  
3. Install plugins: **HTML Publisher**, **JUnit**.  
4. Build with parameters: `SUITE` + `BROWSER`.  
5. After the run, open **Playwright HTML Report** from the job page.

## Credentials used (public demo)

Sauce Demo publishes these accounts — no real secrets:

| User | Password | Notes |
| --- | --- | --- |
| `standard_user` | `secret_sauce` | Happy path |
| `locked_out_user` | `secret_sauce` | Negative login |
| others | `secret_sauce` | Edge / visual / glitch personas |

## Reports

On every run Playwright writes:

- `playwright-report/` — interactive HTML  
- `test-results/junit-results.xml` — Jenkins trends  
- `test-results/results.json` — machine-readable summary  
- screenshots / video / trace on failure  

## Author

Built as an SDET portfolio project — clean POM, tagged suites, CI-ready reporting.
