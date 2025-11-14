# Quick Start Guide

## 🚀 Setup in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
npx playwright install
```

### Step 2: Configure Environment
```bash
cp .env.example .env
# Edit .env with your configuration
```

### Step 3: Run Your First Test
```bash
npm test
```

## 📝 Creating Your First Test

### 1. Create a Page Object

Create `src/pages/YourPage.js`:

```javascript
const BasePageObject = require('../BasePageObject');

class YourPage extends BasePageObject {
  constructor(page) {
    super(page);
    this.selectors = {
      button: '#my-button',
      input: '#my-input'
    };
  }

  async navigate() {
    await super.navigate('/your-page');
    await this.waitForPageLoaded();
  }

  async waitForPageLoaded() {
    await this.waitForElement(this.selectors.button);
  }

  async clickButton() {
    await this.click(this.selectors.button);
  }
}

module.exports = YourPage;
```

### 2. Create a Test

Create `tests/your-test.spec.js`:

```javascript
const { test, expect } = require('../src/fixtures/testFixtures');
const YourPage = require('../src/pages/YourPage');

test('your test name', async ({ page, logger }) => {
  logger.step('Navigating to page');
  const yourPage = new YourPage(page);
  await yourPage.navigate();

  logger.step('Clicking button');
  await yourPage.clickButton();

  logger.step('Verifying result');
  // Add your assertions here
});
```

## 🎯 Common Patterns

### Using Test Data
```javascript
const TestData = require('../src/utils/TestData');

// Load JSON data
const users = TestData.loadJSON('users.json');
const user = users.validUser;

// Generate random data
const email = TestData.generateRandomEmail();
const randomString = TestData.generateRandomString(10);
```

### Taking Screenshots
```javascript
const Screenshot = require('../src/utils/Screenshot');

await Screenshot.takeScreenshot(page, 'test-name', 'suffix');
```

### Using Assertions
```javascript
const Assertions = require('../src/helpers/assertions');

await Assertions.assertElementVisible(page, selector);
await Assertions.assertTextEquals(page, selector, 'Expected Text');
```

### Using Wait Helpers
```javascript
const WaitHelpers = require('../src/helpers/waitHelpers');

await WaitHelpers.waitForElementVisible(page, selector);
await WaitHelpers.waitForNetworkIdle(page);
```

## 🔧 Next Steps

1. Customize `playwright.config.js` for your needs
2. Add your page objects in `src/pages/`
3. Add your test data in `test-data/`
4. Write your tests in `tests/`
5. Run tests and view reports

## 📚 Learn More

- Read the full [README.md](README.md)
- Check example tests in `tests/example/`
- Review page objects in `src/pages/example/`

