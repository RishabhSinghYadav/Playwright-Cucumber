// tests/sanity.spec.js
const { test, expect } = require('@playwright/test');
const { performance } = require('perf_hooks');

test.describe('Sanity Suite', () => {

  test('Home page loads @sanity', async ({ page }) => {
    await page.goto('https://connectqaxp.mirlin.io/login', { timeout: 10000 });
    await expect(page).toHaveTitle(/ConnectPortalXP/);
  });

 test('GET request returns 200 and is performant @sanity', async ({ request }) => {
    const url = 'https://cdn.walkme.com/users/bd2dded8105d4102860fbb688858eb5b/runtime_data.json';

    const start = performance.now();
    const response = await request.get(url);
    const end = performance.now();

    const responseTime = end - start;
    console.log(`Response time for ${url}: ${responseTime.toFixed(2)} ms`);

    // Assertions
    expect(response.status()).toBe(200);
    expect(responseTime).toBeLessThan(1000); // Fail if slower than 1 second
  });
  });


