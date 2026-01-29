import { Page, expect, Locator } from '@playwright/test';

export class CartPage {
  private readonly page: Page;
  private readonly cartRows: Locator;
  private readonly placeOrder: Locator;
  private readonly productStore: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartRows = page.locator('#tbodyid > tr');
    this.placeOrder = page.getByRole('button', { name: 'Place Order' });
    this.productStore = page.locator('#nava');
  }

  async verifyPage(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/i);
    await expect(this.page.locator('#tbodyid')).toBeVisible();
  }


  async goToPayment(): Promise<void> {
    await this.placeOrder.click();
    await expect(this.page).toHaveURL(/cart\.html/i);
  }

  async waitForCartRowsStable(): Promise<void> {
    const deletes = this.page.locator('#tbodyid a:has-text("Delete")');

    await expect.poll(async () => {
      const c1 = await deletes.count();
      await this.page.waitForTimeout(300);
      const c2 = await deletes.count();
      return c1 === c2; // stable (can be 0 or >0)
    }, {
      timeout: 15000,
      message: 'Waiting for cart rows to render',
    }).toBeTruthy();
  }


  async waitForCartToHaveAtLeast(minRows: number): Promise<void> {
    await this.waitForCartReady();
    await this.waitForCartRowsStable();

    const deletes = this.page.locator('#tbodyid a:has-text("Delete")');

    await expect.poll(
      async () => await deletes.count(),
      { timeout: 15000, message: `Expected at least ${minRows} cart items` }
    ).toBeGreaterThanOrEqual(minRows);
  }

  async waitForCartReady(): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/i);

    // This button is always there on cart page
    await expect(this.page.locator('button[data-target="#orderModal"]'))
      .toBeVisible({ timeout: 15000 });

    // Table body exists (don’t require visible; it can be “hidden” in your env)
    await expect(this.page.locator('#tbodyid'))
      .toBeAttached({ timeout: 15000 });
  }



  async verifyTotalPriceMatchesItems(): Promise<void> {
    await this.waitForCartReady();

    await expect
      .poll(async () => await this.cartRows.count(), {
        timeout: 15000,
        message: 'Cart rows did not appear in time',
      })
      .toBeGreaterThan(0);

    const totalLocator = this.page.locator('#totalp');
    const priceCells = this.page.locator('#tbodyid > tr > td:nth-child(3)');

    //  wait until prices + total are numeric
    await expect.poll(async () => {
      const pricesText = await priceCells.allTextContents();
      const totalText = (await totalLocator.textContent()) ?? '';

      const prices = pricesText.map(t => Number(t.trim()));
      const total = Number(totalText.trim());

      if (prices.length === 0) return null;
      if (prices.some(p => !Number.isFinite(p))) return null;
      if (!Number.isFinite(total)) return null;

      return true;
    }, {
      timeout: 15000,
      message: 'Cart prices or total not ready',
    }).toBeTruthy();

    const prices = (await priceCells.allTextContents())
      .map(t => Number(t.trim()));
    const sumOfItems = prices.reduce((sum, p) => sum + p, 0);

    const totalText = await totalLocator.textContent();
    const totalPrice = Number((totalText ?? '0').trim());

    const message = `Sum mismatch: sum=${sumOfItems}, total=${totalPrice}`;
    expect(sumOfItems, message).toBe(totalPrice);

  
  }

  async goToStore(): Promise<void> {
    await this.productStore.click();
    await expect(this.page).toHaveURL(/demoblaze\.com/i);
  }


  async clearCart(): Promise<number> {
    await this.waitForCartReady();
    await this.waitForCartRowsStable(); // Wait for cart rows to finish rendering

    const deletes = this.page.locator('#tbodyid a:has-text("Delete")');
    let count = await deletes.count();


    // No deletes required if cart is already empty
    if (count === 0) return 0;

    const TIME_BUDGET_MS = 20_000;
    const start = Date.now();
    let failures = 0;

    while (Date.now() - start < TIME_BUDGET_MS) {
      const before = await deletes.count();
      if (before === 0) break;

      await deletes.first().click();

      try {
        await expect.poll(async () => deletes.count(), { timeout: 4000 })
          .toBeLessThan(before);
      } catch {
        failures++;

        // Re-sync UI if it didn’t reflect the delete
        await this.page.reload();
        await this.waitForCartReady();
        await this.waitForCartRowsStable();

        if (failures >= 2) break; // keep it non-blocking
      }
    }

    const after = await deletes.count();

    return after;
  }

  async deleteItemFromCart(
    productName: string,
    which: 'first' | 'last' = 'first'
  ): Promise<void> {
    const rows = this.page.locator('#tbodyid > tr');
    const matchingRows = rows.filter({ hasText: productName });

    // Wait for at least one matching row to exist/appear
    await expect
      .poll(async () => await matchingRows.count(), { timeout: 15000 })
      .toBeGreaterThan(0);

    const beforeMatch = await matchingRows.count();
    const beforeTotal = await rows.count();

    const rowToDelete = which === 'last' ? matchingRows.last() : matchingRows.first();

    // DemoBlaze uses a "Delete" link
    await rowToDelete.getByRole('link', { name: /delete/i }).click();

    // Wait for the specific row to be removed
    //await rowToDelete.waitFor({ state: 'detached', timeout: 15000 });

    // Only assert the count decreases to avoid flakiness
    await expect.poll(() => rows.count(), { timeout: 15000 }).toBeLessThan(beforeTotal);
    await expect.poll(() => matchingRows.count(), { timeout: 15000 }).toBeLessThan(beforeMatch);
  }

}