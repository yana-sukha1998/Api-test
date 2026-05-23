# Car Rental API Automation

Automated API tests for the core car rental flow using **TypeScript** and **Playwright**.

## Test Scenario

This test automates the following flow against the REST API:

1. Create a new car rental booking
2. Verify the booking was created
3. Update the booking details
4. Delete the booking
5. Verify the booking was removed

API used: https://api.restful-api.dev/objects

---

## Tech Stack

- TypeScript
- Playwright
- Node.js

---

## Installation

Clone the repository:

```bash
git clone <your-repo-url>
cd playwright-api-test
```

Install dependencies:

```bash
npm install
```

Install Playwright:

```bash
npx playwright install
```

---

## Run Tests

Run all tests:

```bash
npx playwright test
```

Run specific test:

```bash
npx playwright test tests/car-rental-api.spec.ts
```

---

## View Test Report

```bash
npx playwright show-report
```

---

## Project Structure

```plaintext
playwright-api-test/
│
├── tests/
│   └── car-rental-api.spec.ts
│
├── package.json
└── README.md
```

---

## Expected Result

The test should:

- Successfully create an object
- Retrieve and validate it
- Update its data
- Delete it
- Confirm it no longer exists