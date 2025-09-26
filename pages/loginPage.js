class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = '#username';
    this.passwordInput = '#password';
    this.loginButton = 'button[type="submit"]';
  }

  async gotoLogin() {
    await this.page.goto('https://connectqaxp.mirlin.io/login');
  }

  // async login(username, password) {
  //   await this.page.fill(this.usernameInput, username);
  //   await this.page.fill(this.passwordInput, password);
  //   await this.page.click(this.loginButton);
  // }
}

module.exports = { LoginPage };
