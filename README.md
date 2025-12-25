Project: Playwright TypeScript Automation Framework
Author: Gajindu Kalhara
Purpose: Assignment Submission – Playwright Automation Framework

---------------------------------------------------
1️⃣ Framework Overview
---------------------------------------------------
This framework is built using Playwright with TypeScript focusing on:
✔ Page Object Model (POM)
✔ Fixtures usage
✔ Separate locators and test data
✔ Reusable utilities
✔ API testing using Playwright request
✔ Screenshot on failure
✔ Maintainable folder structure
✔ Professional coding standards

---------------------------------------------------
2️⃣ Tech Stack
---------------------------------------------------
Language: TypeScript
Automation Tool: Playwright
Test Runner: Playwright Test
OS: Windows 11
Browser Support: Chromium, Firefox, WebKit

---------------------------------------------------
3️⃣ Folder Structure
---------------------------------------------------
playwright-framework
 ├─ tests
 │   ├─ login.spec.ts
 │   ├─ home.spec.ts
 │   └─ api.spec.ts
 ├─ pages
 │   ├─ LoginPage.ts
 │   └─ HomePage.ts
 ├─ locators
 │   ├─ LoginLocators.ts
 │   └─ HomeLocators.ts
 ├─ data
 │   └─ TestData.ts
 ├─ utils
 │   └─ CommonUtils.ts
 ├─ fixtures
 │   └─ customFixture.ts
 ├─ playwright.config.ts
 ├─ package.json
 └─ tsconfig.json

---------------------------------------------------
4️⃣ How to Install
---------------------------------------------------
1. Install Node.js (LTS)
2. Open project in VS Code / Terminal
3. Run:
   npm install
4. Install Playwright browsers:
   npx playwright install

---------------------------------------------------
5️⃣ How to Execute Tests
---------------------------------------------------
Run all tests:
   npx playwright test

Run UI tests only:
   npx playwright test tests/login.spec.ts
   npx playwright test tests/home.spec.ts

Run API test:
   npx playwright test tests/api.spec.ts

---------------------------------------------------
6️⃣ Reports
---------------------------------------------------
HTML Report:
   npx playwright show-report

---------------------------------------------------
7️⃣ Features Implemented
---------------------------------------------------
✔ TypeScript framework
✔ Page Object Model (Minimum 2 pages)
✔ Config with base URL
✔ Fixtures
✔ 3 working tests
✔ Expect assertions
✔ API test using Playwright
✔ Screenshot on failure
✔ Reusable utilities
✔ Industrial-level structure

---------------------------------------------------
8️⃣ Assessment Mapping
---------------------------------------------------
Folder structure → Well organized
Reusability & Abstraction → Utilities + fixtures + data separation
Coding Standards → Typed TS + comments
Independence → Framework built from scratch
Playwright Capabilities → Fixtures, hooks, API, config

---------------------------------------------------
9️⃣ Credentials / Test Details
---------------------------------------------------
Application: OrangeHRM Demo
URL: https://opensource-demo.orangehrmlive.com/
Username: Admin
Password: admin123
