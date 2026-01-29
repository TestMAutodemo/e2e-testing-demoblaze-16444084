```bash

  npx playwright test
    Runs the end-to-end tests.

  npx playwright test --ui
    Starts the interactive UI mode.

  npx playwright test --project=chromium
    Runs the tests only on Desktop Chrome.

  npx playwright test example
    Runs the tests in a specific file.

  npx playwright test --debug
    Runs the tests in debug mode.

  npx playwright codegen
    Auto generate tests with Codegen.

We suggest that you begin by typing:

    npx playwright test

And check out the following files:
  - .\playwright.config.ts - Playwright Test configuration

```
Installation:

PLAYWRIGHT INSTALLATION & TEST EXECUTION GUIDE

PREREQUISITES
Install Node.js (Latest LTS version 18 recommended)
https://nodejs.org/Install 

GitInstall 

Visual Studio Code

Verify installation:
node -v
npm -v
git --version

STEP 1: CLONE THE GIT REPOSITORY
Navigate to the folder where you want to download the repository
Example:
assignment folder Right-click inside the folder and select:
“Open Git Bash Here”
Run the clone command:
git clone https://github.com/TestMAutodemo/e2e-testing-demoblaze-16444084.git
Navigate into the cloned repository:
cd assignment/e2e-testing-demoblaze-16444084
Confirm you are in the correct folder:
pwd
Expected path:
assignment/e2e-testing-demoblaze-16444084

STEP 2: OPEN THE PROJECT IN VISUAL STUDIO CODE From inside the e2e-testing-demoblaze-16444084 folder, 
run:
code . 
Visual Studio Code will open the project.
Confirm the folder structure appears in the left-hand panel
(package.json, tests folder, etc.)

STEP 3: INSTALL PLAYWRIGHT (DO NOT OVERWRITE CONFIG)
NOTE:The project already contains a tests folder.
Playwright tests will be installed in a separate e2e folder.
From the repository root (assignment/e2e-testing-demoblaze-16444084), 
run:
npm init playwright@latest
Select the following options when prompted:
Language: TypeScript 
Tests folder name: e2e 
Add GitHub Actions workflow: Optional(say no)
Install Playwright browsers: Yes
Overwrite existing configuration files: No
This step installs Playwright and required dependencies.
Existing tests and configuration files are not modified.

STEP 4: INSTALL DEPENDENCIES (ONLY IF REQUIRED)In most cases, npm init playwright@latest installs dependencies automatically.If node_modules is missing in folder structure or tests fail due to missing packages, 
run:
npm install

STEP 5: RUN PLAYWRIGHT TESTS
Run all Playwright tests: npx playwright test
Run a specific test file: npx playwright test tests/smoke-checkout.spec.ts
How to Run tests in headed mode (browser visible):
npx playwright test --headedView 
the HTML report:
npx playwright show-report

IMPORTANT NOTES
Always run commands from:
assignment/e2e-testing-demoblazeUse:
npx playwright test
NOT:
npx test 
Existing tests in the tests folder remain unchanged.Playwright browsers are installed once and reused.


























```