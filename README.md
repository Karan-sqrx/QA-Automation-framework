# Playwright Automation Framework

A comprehensive Playwright + JavaScript automation framework following industry best practices with wrapper classes, utilities, and a well-structured Page Object Model.

## 🏗️ Framework Structure

```
.
├── src/
│   ├── wrappers/          # Wrapper classes for browser, page, and elements
│   │   ├── BasePage.js
│   │   ├── ElementWrapper.js
│   │   └── BrowserWrapper.js
│   ├── pages/             # Page Object Model classes
│   │   ├── BasePageObject.js
│   │   └── example/
│   │       ├── HomePage.js
│   │       └── LoginPage.js
│   ├── utils/             # Utility classes
│   │   ├── Logger.js
│   │   ├── TestData.js
│   │   ├── Screenshot.js
│   │   └── Report.js
│   ├── helpers/           # Helper functions
│   │   ├── assertions.js
│   │   └── waitHelpers.js
│   └── fixtures/          # Playwright fixtures
│       └── testFixtures.js
├── tests/                 # Test files
│   └── example/
│       ├── homepage.spec.js
│       ├── login.spec.js
│       └── api-example.spec.js
├── test-data/            # Test data files (JSON, etc.)
├── screenshots/          # Screenshots directory
├── logs/                 # Log files directory
├── playwright.config.js  # Playwright configuration
├── package.json          # Dependencies and scripts
└── .env.example          # Environment variables template
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:

```bash
npm install
```

3. Install Playwright browsers:

```bash
npx playwright install
```

4. Copy environment variables:

```bash
cp .env.example .env
```

5. Update `.env` file with your configuration:

```env
BASE_URL=https://your-app-url.com
API_BASE_URL=https://api.your-app-url.com
USERNAME=your-username
PASSWORD=your-password
ENVIRONMENT=staging
```

## 📝 Running Tests

### Run all tests
```bash
npm test
```

### Run tests in headed mode
```bash
npm run test:headed
```

### Run tests in UI mode
```bash
npm run test:ui
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests for specific browser
```bash
npm run test:chrome
npm run test:firefox
npm run test:webkit
```

### Run tests by tags
```bash
npm run test:smoke
npm run test:regression
```

### View test report
```bash
npm run test:report
```

## 🏛️ Framework Components

### Wrapper Classes

#### BasePage
Base class for all page objects providing common methods:
- Navigation
- Element interactions (click, fill, type)
- Element queries (getText, getAttribute)
- Wait utilities
- Screenshot capabilities

#### ElementWrapper
Wrapper for Playwright locators with enhanced methods:
- Element interactions
- Visibility checks
- Attribute queries
- Element filtering and navigation

#### BrowserWrapper
Browser management wrapper:
- Browser launch and configuration
- Context management
- Page management
- Cookie and permission handling

### Page Object Model

All page objects extend `BasePageObject` which extends `BasePage`:

```javascript
const BasePageObject = require('../BasePageObject');

class MyPage extends BasePageObject {
  constructor(page) {
    super(page);
    this.selectors = {
      // Define selectors
    };
  }

  async navigate() {
    await super.navigate('/my-page');
  }
}
```

### Utilities

#### Logger
Centralized logging utility:
```javascript
logger.info('Information message');
logger.error('Error message');
logger.step('Test step message');
```

#### TestData
Test data management:
```javascript
const data = testData.loadJSON('users.json');
const email = testData.generateRandomEmail();
```

#### Screenshot
Screenshot management:
```javascript
await screenshot.takeScreenshot(page, 'test-name', 'suffix');
```

#### Report
Test reporting:
```javascript
report.addTestResult('Test Name', 'passed', null, 1000);
console.log(report.generateSummary());
```

### Helpers

#### Assertions
Custom assertion helpers:
```javascript
await Assertions.assertElementVisible(page, selector);
await Assertions.assertTextEquals(page, selector, 'Expected Text');
```

#### WaitHelpers
Wait utilities:
```javascript
await WaitHelpers.waitForElementVisible(page, selector);
await WaitHelpers.waitForNetworkIdle(page);
```

## 📋 Writing Tests

### Basic Test Example

```javascript
const { test, expect } = require('../src/fixtures/testFixtures');
const HomePage = require('../src/pages/example/HomePage');

test('should load home page', async ({ page, logger }) => {
  logger.step('Navigating to home page');
  const homePage = new HomePage(page);
  await homePage.navigate();

  logger.step('Verifying page is loaded');
  const isLoaded = await homePage.isPageLoaded();
  expect(isLoaded).toBe(true);
});
```

### Using Fixtures

The framework provides custom fixtures:
- `basePage`: BasePage instance
- `logger`: Logger utility
- `testData`: TestData utility
- `screenshot`: Screenshot utility
- `authenticatedPage`: Pre-authenticated page (customize as needed)

## 🔧 Configuration

### Playwright Config

Edit `playwright.config.js` to customize:
- Test directory
- Timeouts
- Browsers and devices
- Reporters
- Base URL
- Screenshot/video settings

### Environment Variables

Configure via `.env` file:
- `BASE_URL`: Application base URL
- `API_BASE_URL`: API base URL
- `USERNAME`: Test username
- `PASSWORD`: Test password
- `ENVIRONMENT`: Environment name

## 📊 Reporting

The framework supports multiple reporters:
- HTML reporter (default)
- List reporter
- JSON reporter
- Allure reporter

View HTML report:
```bash
npm run test:report
```

## 🔄 CI/CD Integration

### Jenkins Integration

The framework includes comprehensive Jenkins CI/CD integration with:

- **Jenkinsfile**: Declarative pipeline for automated test execution
- **Parallel Execution**: Tests run in parallel across multiple browsers
- **Test Reports**: Automatic HTML and Allure report generation
- **Artifact Archiving**: Test results, screenshots, and reports are archived
- **Build Parameters**: Configurable browser, environment, and test tags

#### Quick Setup

1. **Install Required Jenkins Plugins**:
   - NodeJS Plugin
   - Pipeline Plugin
   - HTML Publisher Plugin
   - Allure Plugin (optional)

2. **Configure Jenkins Job**:
   - Create a new Pipeline job
   - Point to `Jenkinsfile` in your repository
   - Configure Node.js in Global Tool Configuration

3. **Set Environment Variables**:
   - Configure `BASE_URL`, `API_BASE_URL` in Jenkins
   - Add credentials for sensitive data (passwords, API keys)

4. **Run Pipeline**:
   - Build with parameters to select browser, environment, and test tags
   - Or trigger automatically on code changes

#### Jenkins Pipeline Features

- **Multi-browser Testing**: Run tests on Chromium, Firefox, and WebKit in parallel
- **Test Filtering**: Filter tests by tags (@smoke, @regression)
- **Environment Selection**: Choose between staging, production, or dev
- **Artifact Management**: Automatic archiving of test results and reports
- **Notifications**: Configurable Slack/Email notifications (optional)

#### Documentation

For detailed Jenkins setup instructions, see:
- [Jenkins Setup Guide](jenkins/jenkins-setup.md)

#### Jenkins Scripts

Helper scripts are available in the `jenkins/` directory:
- `install-dependencies.sh`: Install Node.js and Playwright dependencies
- `run-tests.sh`: Execute tests with configurable options

### Other CI/CD Platforms

The framework can be adapted for other CI/CD platforms:

- **GitHub Actions**: Use `.github/workflows/playwright.yml`
- **GitLab CI**: Use `.gitlab-ci.yml`
- **Azure DevOps**: Use `azure-pipelines.yml`
- **CircleCI**: Use `.circleci/config.yml`

## 🎯 Best Practices

1. **Page Object Model**: Always use Page Objects for page interactions
2. **Selectors**: Centralize selectors in page objects
3. **Wait Strategies**: Use explicit waits instead of hard-coded sleeps
4. **Test Data**: Externalize test data to JSON files
5. **Logging**: Use logger for test steps and debugging
6. **Screenshots**: Take screenshots on failures
7. **Error Handling**: Implement proper error handling and retries
8. **Code Reusability**: Use wrapper classes and utilities

## 🧪 Test Organization

- Group related tests in describe blocks
- Use meaningful test names
- Tag tests appropriately (@smoke, @regression, etc.)
- Keep tests independent and isolated
- Use beforeEach/afterEach hooks for setup/teardown

## 📦 Dependencies

- `@playwright/test`: Playwright testing framework
- `dotenv`: Environment variable management
- `allure-playwright`: Allure reporting

## 🤝 Contributing

1. Follow the existing code structure
2. Add appropriate comments and documentation
3. Write tests for new features
4. Follow JavaScript best practices

## 📄 License

ISC

## 🆘 Support

For issues and questions, please refer to:
- [Playwright Documentation](https://playwright.dev)
- Framework documentation in code comments

