# Advance Playwright 2X Framework

An advanced, enterprise-grade test automation framework built with **Playwright** and **TypeScript**. Designed for scalable UI testing with AI-powered reporting, custom reporters, and the Page Object Model (POM). Target application: [SauceDemo](https://www.saucedemo.com/).

---

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Reports](#reports)
- [Path Aliases](#path-aliases)
- [CI/CD Integration](#cicd-integration)
- [Best Practices](#best-practices)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

The **Advance Playwright 2X Framework** is a ready-to-use automation boilerplate that follows industry best practices such as the **Page Object Model (POM)**, **rich HTML reporting with AI analysis**, and **environment-based configuration**. It includes a custom TTA reporter with AI-powered Root Cause Analysis (RCA) and flaky test detection.

---

## Key Features

- **Playwright Test Runner** – Fast, reliable end-to-end testing across Chromium.
- **TypeScript First** – Full type safety with strict mode enabled.
- **Page Object Model (POM)** – Clean separation of page logic and test logic (`src/pages/`).
- **SauceDemo Target App** – Pre-built page objects for SauceDemo (login implemented; inventory, cart, checkout scaffolded).
- **Custom TTA Reporter** – Real-time HTML reporter with screenshots, videos, traces, and history.
- **AI-Powered RCA Agent** – Automatically analyzes failed tests and suggests root causes & fixes (requires `OPENAI_API_KEY` or `ANTHROPIC_API_KEY`).
- **AI Flaky Test Analyzer** – Compares builds to detect flaky tests with LLM-generated summaries (requires API key).
- **UtilElementLocator** – Reusable wrapper for common Playwright actions with built-in logging.
- **Data-Driven Testing** – Infrastructure for CSV and Excel (xlsx) file parsing (scaffolded).
- **Dynamic Test Data** – Fake data generation with **Faker** (`src/utils/DataGenerator.ts`).
- **API Testing Support** – Dedicated API layer with schema validation using **AJV** (scaffolded).
- **Environment Management** – `.env` based configuration using **dotenv** (commented out in config).
- **Logging** – Structured logging powered by **Winston** (`src/utils/logger.ts`).
- **Reporting** – HTML reports, Allure integration, and custom TTA reports.
- **CI/CD Ready** – Pre-configured **GitHub Actions** workflow.
- **Path Aliases** – Clean imports using `@pages`, `@utils`, `@testdata`, etc.

---

## Tech Stack

| Tool / Library        | Purpose                                  |
| --------------------- | ---------------------------------------- |
| Playwright `^1.62.1`  | Browser automation & test runner         |
| TypeScript            | Type-safe test development               |
| Faker `^10.6.0`       | Random/dynamic test data generation      |
| Allure Playwright     | Advanced test reporting                  |
| Winston               | Logging utility                          |
| csv-parse             | CSV file parsing for data-driven tests   |
| xlsx                  | Excel file parsing for data-driven tests |
| AJV + ajv-formats     | JSON schema validation (API testing)     |
| JSONPath Plus         | Query JSON API responses                 |
| dotenv                | Environment variable management          |

---

## Project Structure

```
AdvancePlaywright2XFramework/
│
├── .github/
│   └── workflows/
│       └── playwright.yml        # GitHub Actions CI workflow
│
├── docs/                         # Documentation and guides (placeholder)
├── rules/                        # Framework rules / coding standards (placeholder)
├── tta-report/                   # Custom TTA HTML reports (generated)
├── reports/                      # Report outputs & build snapshots
│
├── src/
│   ├── ai/                       # AI agents for RCA and flaky analysis
│   │   ├── agents/
│   │   │   ├── flakyAnalyzer.ts  # Flaky-test diff engine (placeholder)
│   │   │   └── rcaAgent.ts       # Root-cause analysis agent (placeholder)
│   │   └── config/
│   │       └── providers.ts      # AI provider config (API-key check)
│   ├── api/                      # API clients, requests & services (scaffolded)
│   ├── config/                   # Environment & framework configuration (scaffolded)
│   ├── fixtures/                 # Custom Playwright fixtures (scaffolded)
│   ├── pages/                    # Page Object Model classes
│   │   ├── BasePage.ts           # Base page with navigation
│   │   ├── LoginPage.ts          # SauceDemo login page (implemented)
│   │   ├── InventoryPage.ts      # SauceDemo inventory (scaffolded)
│   │   ├── CartPage.ts           # SauceDemo cart (scaffolded)
│   │   ├── CheckoutStepOnePage.ts # SauceDemo checkout step 1 (scaffolded)
│   │   ├── CheckoutStepTwoPage.ts # SauceDemo checkout step 2 (scaffolded)
│   │   ├── CheckoutCompletePage.ts # SauceDemo checkout complete (scaffolded)
│   │   └── ItemDetailPage.ts     # SauceDemo item detail (scaffolded)
│   ├── testdata/                 # Test data files (CSV, Excel, JSON) (scaffolded)
│   ├── tests/                    # Test specs
│   │   └── login.spec.ts         # SauceDemo login tests (implemented)
│   └── utils/                    # Helpers, logger, data readers, etc.
│       ├── CustomReporter.ts     # TTA custom HTML reporter with AI features
│       ├── DataGenerator.ts      # Dynamic data generation (implemented)
│       ├── logger.ts             # Winston logger (implemented)
│       └── UtilElementLocator.ts # Reusable Playwright action wrapper
│
├── .env                          # Environment variables (not committed)
├── .gitignore
├── package.json
├── playwright.config.ts          # Playwright configuration
├── tsconfig.json                 # TypeScript configuration (path aliases)
└── README.md
```

---

## Prerequisites

- **Node.js** (LTS version recommended, v18+)
- **npm** (comes with Node.js)
- **Git**

---

## Installation

1. **Clone the repository**

   ```bash
   git clone https://github.com/rai01sumit-qa/AdvancePlaywirght2xFramework.git
   cd AdvancePlaywirght2xFramework
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Install Playwright browsers**

   ```bash
   npx playwright install --with-deps
   ```

---

## Configuration

### Environment Variables

Update the `.env` file in the project root with your environment details:

```env
BASE_URL=https://www.saucedemo.com
USERNAME=standard_user
PASSWORD=secret_sauce
```

> **Note:** Never commit real credentials. `.env` is already in `.gitignore`.

### AI Provider Setup (Optional)

To enable AI-powered RCA and flaky-test analysis, export an API key:

```bash
export OPENAI_API_KEY=sk-...
# or
export ANTHROPIC_API_KEY=sk-ant-...
```

Without a key, the reporter skips AI analysis and falls back to deterministic placeholders.

### Playwright Configuration

The `playwright.config.ts` file controls:

- **Test directory:** `./src/tests`
- **Parallel execution:** Enabled (`fullyParallel: true`)
- **Retries:** 2 on CI, 0 locally
- **Reporters:** List, HTML, and Custom TTA Reporter
- **Trace:** Captured for every test
- **Video:** Recorded for every test
- **Screenshots:** Captured on failure
- **Browsers:** Chromium (Firefox and WebKit commented out)
- **Headless:** `false` (headed mode by default)

---

## Running Tests

| Command                                         | Description                              |
| ----------------------------------------------- | ---------------------------------------- |
| `npx playwright test`                           | Run all tests (headed by default)        |
| `npx playwright test --headless`                | Run tests in headless mode               |
| `npx playwright test --project=chromium`        | Run tests on Chromium only               |
| `npx playwright test src/tests/login.spec.ts`   | Run a specific test file                 |
| `npx playwright test -g "should login"`         | Run tests matching a title               |
| `npx playwright test --debug`                   | Run tests in debug mode                  |
| `npx playwright test --ui`                      | Run tests in Playwright UI mode          |
| `npx playwright show-report`                    | Open the last HTML report                |

---

## Reports

### HTML Report (default)

After a test run, open the built-in report:

```bash
npx playwright show-report
```

### TTA Custom Report

The framework includes a custom **TTA Reporter** (`src/utils/CustomReporter.ts`) that generates rich HTML reports with:

- Real-time report updates during test execution
- Screenshots, videos, and traces per test
- Test history page
- AI-powered **Root Cause Analysis** for failures (when API key is configured)
- **Flaky Test Analysis** across builds (when API key is configured)

Reports are generated in the `tta-report/` directory.

### Allure Report

The framework includes `allure-playwright` for advanced reporting:

```bash
# Run tests with Allure reporter
npx playwright test --reporter=allure-playwright

# Generate and open the Allure report
npx allure generate allure-results --clean
npx allure open allure-report
```

---

## Path Aliases

The framework uses TypeScript path aliases for clean and maintainable imports:

| Alias         | Maps To          | Example                                             |
| ------------- | ---------------- | --------------------------------------------------- |
| `@api/*`      | `src/api/*`      | `import { UserApi } from '@api/userApi'`            |
| `@config/*`   | `src/config/*`   | `import { env } from '@config/env'`                 |
| `@fixtures/*` | `src/fixtures/*` | `import { test } from '@fixtures/baseFixture'`      |
| `@pages/*`    | `src/pages/*`    | `import { LoginPage } from '@pages/LoginPage'`      |
| `@testdata/*` | `src/testdata/*` | `import users from '@testdata/users.json'`          |
| `@utils/*`    | `src/utils/*`    | `import { UtilElementLocator } from '@utils/UtilElementLocator'` |

---

## CI/CD Integration

A **GitHub Actions** workflow is pre-configured at `.github/workflows/playwright.yml`. It automatically:

1. Triggers on **push** and **pull request** to `main`/`master`.
2. Checks out the code and sets up Node.js (LTS).
3. Installs dependencies with `npm ci`.
4. Installs Playwright browsers.
5. Executes the full test suite.
6. Uploads the **Playwright HTML report** as a build artifact (retained for 30 days).

---

## Best Practices

- Follow the **Page Object Model** — keep locators and page actions inside `src/pages/`, never inside tests.
- Use **UtilElementLocator** for reusable, logged interactions.
- Keep **test data external** (CSV/Excel/JSON) inside `src/testdata/`.
- Use **Faker** for dynamic data instead of hard-coded values.
- Use **web-first assertions** (`await expect(...)`) to avoid flakiness.
- Use `data-testid` or `data-test` attributes for stable locators where possible.
- Validate API responses with **AJV schemas** when building API tests.
- Log meaningful information using the **Winston logger** utility.
- Do not commit `.env` files or secrets to version control.

---

## Contributing

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/your-feature-name`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature-name`
5. Open a Pull Request.

---

## License

This project is licensed under the **ISC License**.

---

## Author

**Sumit Rai** – [GitHub Profile](https://github.com/rai01sumit-qa)

**TTA Custom Reporter** built with ❤️ by [Pramod Dutta](https://thetestingacademy.com) | [The Testing Academy](https://thetestingacademy.com)

If you find this framework useful, please give it a star on GitHub!
