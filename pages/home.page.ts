import { Page, Locator, expect } from '@playwright/test';

export class HomePage {

    private page: Page;
    private loginLink: Locator;
    private logoutButton: Locator;
     private readonly signUpLink: Locator;
     private readonly signUsername: Locator;


    //constructor
    constructor(page: Page) {

        this.page = page;
        this.loginLink = page.locator('#login2');
        this.logoutButton = page.locator('#logout2');
        this.signUpLink = page.locator('#signin2');
        this.signUsername = page.locator('#sign-username');

    }


    //navigate to the login page
    async load(): Promise<void> {
        await this.page.goto('https://www.demoblaze.com/index.html');
    }



    async goToLogout(): Promise<void> {
        await Promise.all([
            this.page.waitForURL(/demoblaze\.com/i),
            this.logoutButton.click() // #cartur
        ]);
    }


    async goToLogin(): Promise<void> {
        await Promise.all([
            this.page.waitForURL(/demoblaze\.com/i),
            this.loginLink.click() // #cartur
        ]);


    }


  async gotoRegister(): Promise<void> {
    await this.signUpLink.click();
    await expect(this.signUsername).toBeVisible(); // Wait for signup modal to be ready
  }




}




