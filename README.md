# SauceDemo QA Automation Suite (Playwright JS)

End-to-end (E2E) test automation suite and QA documentation for [SauceDemo](https://www.saucedemo.com/), built with **Playwright (JavaScript)**, the **Page Object Model (POM)** pattern, and **GitHub Actions CI**.

![Playwright Tests](https://github.com/swapnilbelikatti/saucedemo-qa-playwright-js/actions/workflows/playwright.yml/badge.svg)

## Project Structure

```text
saucedemo-qa-playwright-js/
├── .github/workflows/playwright.yml   # GitHub Actions CI pipeline
├── docs/                              # QA documentation & test artifacts
├── pages/                             # Page Object Model (POM) classes
├── tests/                             # Automated Playwright test specs
├── playwright.config.js               # Playwright configuration
└── package.json                       # Dependencies and scripts
```

## Prerequisites

* [Node.js](https://nodejs.org/) (v18+ recommended)
* npm

## How to Run Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/swapnilbelikatti/saucedemo-qa-playwright-js.git](https://github.com/swapnilbelikatti/saucedemo-qa-playwright-js.git)
   cd saucedemo-qa-playwright-js
   ```

2. **Install dependencies**
   ```bash
   npm ci
   ```

3. **Install Playwright browsers**
   ```bash
   npx playwright install --with-deps
   ```

4. **Run the tests**
   ```bash
   npx playwright test
   ```

5. **View the HTML test report**
   ```bash
   npx playwright show-report
   ```

## CI/CD

Every push and pull request to `main` automatically triggers the **Playwright Tests** workflow in [GitHub Actions](https://github.com/swapnilbelikatti/saucedemo-qa-playwright-js/actions).
