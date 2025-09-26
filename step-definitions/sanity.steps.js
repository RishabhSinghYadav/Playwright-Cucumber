const { Given, When, Then, Before, After } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../pages/loginPage');
const users = require('../data/users.json');
const { performance } = require('perf_hooks');
//const { After } = require('@cucumber/cucumber');

let loginPage, response, responseTime;

Before(async function () {
  await this.init();
});

After(async function (scenario) {
  if (scenario.result?.status === 'failed') {
    const name = scenario.pickle.name.replace(/\s+/g, '_');
    await this.takeScreenshot(name);
  }
  await this.cleanup();
});

Given('I navigate to the login page', async function () {
  loginPage = new LoginPage(this.page);
  await loginPage.gotoLogin();
  await expect(this.page).toHaveTitle(/ConnectPortalXP/);
});

// When('I login with valid credentials', async function () {
//   await loginPage.login(users.validUser.username, users.validUser.password);
// });

// Then('I should be redirected to the dashboard', async function () {
//   await expect(this.page).toHaveURL(/dashboard/);
// });

When('I send a GET request to the runtime data API', async function () {
  const start = performance.now();
  response = await this.request.get('https://cdn.walkme.com/users/bd2dded8105d4102860fbb688858eb5b/runtime_data.json');
  responseTime = performance.now() - start;
});

Then('the response status should be 200', function () {
  expect(response.status()).toBe(200);
});

Then('the response time should be less than 1000 ms', function () {
  console.log(`Response time: ${responseTime.toFixed(2)} ms`);
  expect(responseTime).toBeLessThan(1000);
});
