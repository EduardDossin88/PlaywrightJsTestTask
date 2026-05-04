# DemoQA Playwright Automated Tests

Automated tests for the [DemoQA](https://demoqa.com/) web page using Playwright on JS and the Page Object Model (parallel execution).

## Project Structure
* `pages/` — Methods and selectors.
* `tests/` — Test scenarios.
* `playwright.config.js` — Framework configuration.

## Installation

1. Clone the repository:
   ```bash
   git clone <your_repository_link>
   ```

2. Navigate to the project directory and install dependencies:
    ```bash
    npm install
    ```
3. Install Playwright browsers:
    ```bash
    npx playwright install
    ```

## Running Tests

**Run all tests in parallel (headless mode):**
```
npx playwright test
```

**Run tests with a visible browser (headed mode):**

```
npx playwright test --headed
```

**Run tests in UI mode (interactive debugging):**

```
npx playwright test --ui --ui-host=127.0.0.1
```

**View the HTML report after test execution:**

```
npx playwright show-report
```