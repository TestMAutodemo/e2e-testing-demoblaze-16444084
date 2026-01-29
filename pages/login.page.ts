import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

  private page: Page;
  private usernameInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;


  //constructor
  constructor(page: Page) {
    this.page = page;
    this.usernameInput = this.page.locator('#loginusername');
    this.passwordInput = this.page.locator('#loginpassword');
    this.loginButton = this.page.locator("button[onclick='logIn()']");

  }


  //navigate to the login page
  async load(): Promise<void> {
    await this.page.goto('https://www.demoblaze.com/index.html');
  }


  async waitUntilVisible() {
    await this.usernameInput.waitFor({ state: 'visible' });
  }

  //this method is to perform login operation
  async login(username: string, password: string) {
    await this.waitUntilVisible();
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

}



