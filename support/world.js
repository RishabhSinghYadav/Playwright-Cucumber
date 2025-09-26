const { setWorldConstructor } = require('@cucumber/cucumber');
const { chromium, request } = require('playwright');

class CustomWorld {
  async init() {
    this.browser = await chromium.launch();
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();
    this.request = await request.newContext();
  }async takeScreenshot(name = 'error') {
    if (this.page) {
      await this.page.screenshot({ path: `screenshots/${name}.png`, fullPage: true });
    }
  }

  async cleanup() {
    await this.page.close();
    await this.context.close();
    await this.browser.close();
    await this.request.dispose();
  }
}

setWorldConstructor(CustomWorld);
