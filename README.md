# 🧪 Playwright TodoMVC Assessment

## 📌 Overview

This project demonstrates a **clean, maintainable Playwright test suite** built against the TodoMVC demo application:

👉 https://demo.playwright.dev/todomvc/#/

The focus is not only on functionality but also on:

* **Resilient selectors**
* **Reliable assertions**
* **Readable and scalable design**
* **Best practices aligned with modern UI automation**

---

## 🚀 Tech Stack

* **Playwright Test**
* **JavaScript (Node.js)**
* **HTML Reporter (Playwright built-in)**

---

## 📂 Project Structure

```bash
playwright-todomvc-assessment/
├── pages/
│   └── TodoPage.js        # Lightweight Page Object (encapsulates UI actions)
├── tests/
│   └── todomvc.spec.js   # Test scenarios
├── playwright.config.js  # Test configuration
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

## 📊 Test Report

After execution:

```bash
npm run report
```

Playwright HTML report provides:

* step-by-step execution
* screenshots on failure
* traces (on retry)
* debugging insights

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
| Active    | Shows only active items    |
| Completed | Shows only completed items |
| All       | Shows all items            |

Also verifies:

* URL hash routing (`#/active`, `#/completed`)
* selected filter UI state

---

## 🧠 Design & Best Practices

### 1. Selector Strategy (Resilience First)

* **Semantic locators**

  * `getByPlaceholder`
  * `getByRole`
* **Stable test IDs**

  * `getByTestId`
* Avoided brittle selectors like deep CSS chains

---

### 2. Assertion Strategy (State-Driven Testing)

* Every action is followed by **state verification**
* Used Playwright’s auto-wait assertions:

  * `toBeVisible`
  * `toHaveCount`
  * `toHaveText`
  * `toBeChecked`
  * `toHaveClass`

This ensures:

* stability
* reduced flakiness
* real user-level validation

---

### 3. Lightweight Page Object Model (POM)

Instead of over-engineering, a **minimal POM** is used:

* Encapsulates:

  * page actions (add, toggle)
  * locators
* Keeps:

  * tests readable
  * logic reusable

👉 Designed intentionally **lean** due to small scope of assessment

---

### 4. Clean Test Design

* Independent tests (no shared state)
* State reset via `localStorage.clear()`
* Clear separation:

  * actions
  * assertions

---

## 🧪 Why This Approach?

This implementation reflects how a **Senior QA Automation Engineer** would think:

* Not blindly applying patterns (like heavy POM)
* Choosing **right level of abstraction**
* Prioritizing:

  * clarity
  * maintainability
  * stability

---

## 📝 Notes

* Runs on **Windows, macOS, Linux**
* No backend dependency (pure SPA)
* Hash-based routing handled via UI assertions (not network)

---

## 💡 Future Improvements (If Scaling)

If this project grows, next steps would include:

* test tagging (smoke/regression)
* CI integration (GitHub Actions)
* test data management
* fixtures for reusable setup
* cross-browser execution

---

## 👨‍💻 Author

Suleman Rafi
Senior Software Quality Assurance Engineer
(Test Automation | Playwright | Cypress | Performance Testing)

---
