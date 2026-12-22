# Test Plan — SauceDemo QA

## Scope
* **Target:** `https://www.saucedemo.com/`
* **In Scope:** Valid/locked/invalid login, price sorting (`lohi`), cart add/remove badge updates, end-to-end checkout.
* **Out of Scope:** Live payment gateway processing, multi-region tax rules, load/performance testing.

## Environments
* **Local:** Windows, PowerShell, Playwright Chromium
* **CI:** GitHub Actions (`ubuntu-latest`), headless Chromium via `.github/workflows/playwright.yml`

## Entry & Exit Criteria
* **Entry:** Dependencies installed (`npm ci`) and Chromium available.
* **Exit:** All 6 Playwright tests pass locally and in CI, with manual cases and defect status documented.