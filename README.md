# 🧪 Playwright TodoMVC Assessment

## 📌 Overview

This project demonstrates a **clean, maintainable Playwright test suite** built against the TodoMVC demo application:

👉 https://demo.playwright.dev/todomvc/#/

The focus is not only on functionality but also on:

* **Resilient selectors**
* **Reliable assertions**
* **Readable and scalable design**
* **Maintainable test architecture (POM + DRY principles)**

---

## 🚀 Tech Stack

* **Playwright Test**
* **JavaScript (Node.js)**
* **Dotenv (environment configuration)**
* **Playwright HTML Reporter**

---

## 📂 Project Structure

```bash
playwright-todomvc-assessment/
├── pages/
│   └── TodoPage.js        # Page Object Model (POM)
├── test-data/
│   ├── todos.js           # Test data (data-driven approach)
│   └── routes.js          # Centralized routes (single source of truth)
├── tests/
│   └── todomvc.spec.js    # Test scenarios
├── playwright.config.js   # Test configuration
├── .env                   # Environment configuration
├── package.json
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone repository

```bash
git clone https://github.com/<your-username>/playwright-todomvc-assessment.git
cd playwright-todomvc-assessment
```

### 2. Install dependencies

```bash
npm install
```

### 3. Install Playwright browsers

```bash
npx playwright install
```

---

## ▶️ Running Tests

### Headless (default)

```bash
npm test
```

### Headed (debug mode)

```bash
npm run test:headed
```

---

## 🌍 Environment Configuration

Environment variables are managed using `.env`.

### `.env`

```bash
BASE_URL=https://demo.playwright.dev
```
This project uses environment variables for configuration.
Copy the example file:
cp .env.example .env
Ensure your .env file contains:
BASE_URL=https://demo.playwright.dev

### Key Concept

* Tests use **relative paths** (e.g. `/todomvc/#/`)
* Base domain is controlled via environment config
* Enables easy scalability for future environments

---

## 📊 Test Report

After execution:

```bash
npm run report
```

Includes:

* step-by-step execution
* screenshots on failure
* traces (on retry)

---

## ✅ Test Coverage

### 1. Add and Complete Todos

* Add multiple todos
* Validate:

  * total items count
  * items left counter
* Mark a todo as completed
* Verify:

  * checkbox state
  * completed styling
  * counter update
  * other items remain unaffected

---

### 2. Filter Behaviour

* Create multiple todos
* Mark one as completed
* Validate filters:

| Filter    | Expected Behaviour         |
| --------- | -------------------------- |
| Active    | Shows active items only    |
| Completed | Shows completed items only |
| All       | Shows all items            |

Also verifies:

* URL routing (`#/active`, `#/completed`)
* selected filter state

---

## 🧠 Design & Best Practices

### 1. DRY Principle (Don’t Repeat Yourself)

* Routes centralized in `routes.js`
* Test data separated in `todos.js`
* No duplicated strings or URLs

---

### 2. Selector Strategy

* **Semantic locators**

  * `getByPlaceholder`
  * `getByRole`
* **Stable test IDs**

  * `getByTestId`
* Avoided brittle CSS selectors

---

### 3. Assertion Strategy

* Action → followed by **state verification**
* Used Playwright auto-wait assertions:

  * `toBeVisible`
  * `toHaveCount`
  * `toHaveText`
  * `toBeChecked`
  * `toHaveClass`

Custom helpers added:

* `assertItemsLeft(count)`
* `assertTotalItems(count)`
* `assertSelectedFilter()`

---

### 4. Lightweight Page Object Model (POM)

* Encapsulates UI interactions and locators
* Keeps test logic clean and readable
* Avoids over-engineering for small scope

---

### 5. Environment-Based Configuration

* Uses `.env` + `dotenv`
* Eliminates hardcoded URLs
* Ready for future scaling (QA/Staging/Prod)

---

## 🧪 Why This Approach?

This implementation reflects **senior-level automation thinking**:

* Balanced abstraction (not over-engineered)
* High readability and maintainability
* Stable and resilient test design
* Clear separation of:

  * test logic
  * data
  * configuration

---

## 📝 Notes

* Runs on **Windows, macOS, Linux**
* Pure UI testing (SPA — no backend dependency)
* Uses hash-based routing handled via UI validation

---

## 💡 Future Improvements

* CI/CD integration (GitHub Actions)
* Test tagging (smoke/regression)
* Cross-browser execution
* API + UI validation layering

---

## 👨‍💻 Author

Suleman Rafi
Senior Software Quality Assurance Engineer
(Test Automation | Playwright | Cypress | Performance Testing)

---
