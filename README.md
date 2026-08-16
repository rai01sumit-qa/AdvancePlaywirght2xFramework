# Advance Playwright 2X Framework

An advanced, enterprise-grade test automation framework built with **Playwright** and **TypeScript**. Designed for scalable UI and API testing with data-driven capabilities, custom fixtures, rich reporting, and CI/CD integration out of the box.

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

The **Advance Playwright 2X Framework** is a ready-to-use automation boilerplate that follows industry best practices such as the **Page Object Model (POM)**, **data-driven testing**, **environment-based configuration**, and **custom Playwright fixtures**. It supports both UI and API testing within a single unified framework.

---

## Key Features

- **Playwright Test Runner** – Fast, reliable end-to-end testing across Chromium, Firefox, and WebKit.
- **TypeScript First** – Full type safety with strict mode enabled.
- **Page Object Model (POM)** – Clean separation of page logic and test logic.
- **Custom Fixtures** – Reusable, composable test fixtures for setup/teardown.
- **Data-Driven Testing** – Read test data from **CSV** and **Excel (xlsx)** files.
- **Dynamic Test Data** – Fake data generation with **Faker**.
- **API Testing Support** – Dedicated API layer with schema validation using **AJV** and **JSONPath Plus** for response assertions.
- **Environment Management** – `.env` based configuration using **dotenv**.
- **Logging** – Structured logging powered by **Winston**.
- **Reporting** – HTML reports and **Allure** report integration.
- **CI/CD Ready** – Pre-configured **GitHub Actions** workflow.
- **Path Aliases** – Clean imports using `@pages`, `@utils`, `@testdata`, etc.

---

## Tech Stack

| Tool / Library        | Purpose                                  |
| --------------------- | ---------------------------------------- |
| Playwright `^1.62.1`  | Browser automation & test runner         |
| TypeScript            | Type-safe test development               |
| Faker `^10.5.0`       | Random/dynamic test data generation      |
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
├── docs/                         # Documentation and guides
├── rules/                        # Framework rules / coding standards
│
├── src/
│   ├── api/                      # API clients, requests & services
│   ├── config/                   # Environment & framework configuration
│   ├── fixtures/                 # Custom Playwright fixtures
│   ├── pages/                    # Page Object Model classes
│   ├── testdata/                 # Test data files (CSV, Excel, JSON)
│   ├── tests/                    # Test specs (organized by module)
│   └── utils/                    # Helpers, logger, data readers, etc.
│
├── tests/
│   └── example.spec.ts           # Sample Playwright tests
│
├── .env                          # Environment variables (not committed with secrets)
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
BASE_URL=https://your-application-url.com
USERNAME=your-username
PASSWORD=your-password
```

> **Note:** Never commit real credentials. Add `.env` to `.gitignore` or use CI secrets for sensitive values.

### Playwright Configuration

The `playwright.config.ts` file controls:

- **Test directory:** `./tests`
- **Parallel execution:** Enabled (`fullyParallel: true`)
- **Retries:** 2 on CI, 0 locally
- **Reporters:** HTML report (Allure can be enabled)
- **Trace:** Captured on first retry
- **Browsers:** Chromium, Firefox, WebKit

---

## Running Tests

| Command                                        | Description                              |
| ---------------------------------------------- | ---------------------------------------- |
| `npx playwright test`                          | Run all tests (headless)                 |
| `npx playwright test --headed`                 | Run tests in headed mode                 |
| `npx playwright test --project=chromium`       | Run tests on Chromium only               |
| `npx playwright test tests/example.spec.ts`    | Run a specific test file                 |
| `npx playwright test -g "has title"`           | Run tests matching a title               |
| `npx playwright test --debug`                  | Run tests in debug mode                  |
| `npx playwright test --ui`                     | Run tests in Playwright UI mode          |
| `npx playwright show-report`                   | Open the last HTML report                |

---

## Reports

### HTML Report (default)

After a test run, open the built-in report:

```bash
npx playwright show-report
```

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
| `@utils/*`    | `src/utils/*`    | `import { logger } from '@utils/logger'`            |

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
- Use **custom fixtures** from `src/fixtures/` for shared setup and teardown logic.
- Keep **test data external** (CSV/Excel/JSON) inside `src/testdata/`.
- Use **Faker** for dynamic data instead of hard-coded values.
- Use **web-first assertions** (`await expect(...)`) to avoid flakiness.
- Use `data-testid` attributes for stable locators where possible.
- Validate API responses with **AJV schemas**.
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

If you find this framework useful, please give it a star on GitHub!
