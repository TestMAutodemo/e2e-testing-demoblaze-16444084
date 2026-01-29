import { Page, Locator, expect } from '@playwright/test';

export class RegisterPage {

    private page: Page;

    private readonly signUsername: Locator;
    private readonly signPassword: Locator;
    private readonly signUpBtn: Locator;

    //constructor
    constructor(page: Page) {
        this.page = page;
        this.signUsername = page.locator('#sign-username');
        this.signPassword = page.locator('#sign-password');
        this.signUpBtn = page.getByRole('button', { name: 'Sign up' });

    }


    async userRegistration(username: string, password: string): Promise<void> {
        await this.signUsername.fill(username);
        await this.signPassword.fill(password);
        await this.signUpBtn.click();
    }




}
