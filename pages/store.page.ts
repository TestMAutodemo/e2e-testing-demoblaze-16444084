import { Page, Locator, expect } from '@playwright/test';


export class StorePage {
  private readonly page: Page;
  private readonly cartLink: Locator;
  private readonly productGrid: Locator;
 
  private readonly signUsername: Locator;
  private readonly signPassword: Locator;
  private readonly signUpBtn: Locator;
  private readonly categories = ["Phones", "Laptops", "Monitors"];
  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('#cartur');
    this.productGrid = page.locator('#tbodyid'); // product listing container
    
    this.signUsername = page.locator('#sign-username');
    this.signPassword = page.locator('#sign-password');
    this.signUpBtn = page.getByRole('button', { name: 'Sign up' });

  }

  async verifyPage(): Promise<void> {
    // DemoBlaze home/catalog page
    await expect(this.page).toHaveURL(/demoblaze\.com/i);
    await expect(this.productGrid).toBeVisible();
  }



  async goToCart(): Promise<void> {
    await Promise.all([
      this.page.waitForURL(/cart\.html/i),
      //Wait for cart API response so the cart table is populated
      this.page.waitForResponse(res =>
        res.url().includes('viewcart') && res.request().method() === 'POST'
      ),
      this.cartLink.click(),
    ]);
  }


async addItemToCart(productName: string): Promise<void> {
  for (const category of this.categories) {
    await this.page.getByRole("link", { name: category, exact: true }).click();

    // Wait until catalog items are rendered for this category
    await this.page.waitForSelector("#tbodyid a.hrefch");

    const link = this.productGrid.getByRole("link", { name: productName });

    if (await link.count()) {
      await link.first().click();

      await expect(this.page.locator(".name")).toHaveText(productName);

      await this.page.getByRole("link", { name: /add to cart/i }).click();
      const dialog = await this.page.waitForEvent("dialog");
      await dialog.accept();

      await this.page.getByRole("link", { name: /home/i }).click();
      await this.page.waitForSelector("#tbodyid a.hrefch"); // ready again
      return;
    }
  }

  throw new Error(`Product "${productName}" not found in catalog`);
}

async addItemsToCart(products: string[]): Promise<void> {
  for (const productName of products) {
    await this.addItemToCart(productName);
  }
}


































}
