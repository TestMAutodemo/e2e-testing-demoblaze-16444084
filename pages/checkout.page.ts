import { expect, Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly placeOrderBtn: Locator;
  // Modal
  readonly orderModal: Locator;
  readonly nameInput: Locator;
  readonly countryInput: Locator;
  readonly cityInput: Locator;
  readonly cardInput: Locator;
  readonly monthInput: Locator;
  readonly yearInput: Locator;
  readonly purchaseBtn: Locator;
  readonly closeBtn: Locator;

  // Success (SweetAlert)
  readonly successModal: Locator;
  readonly successTitle: Locator;
  readonly successText: Locator;
  readonly successOkBtn: Locator;
  readonly orderTotal:Locator;

  constructor(page: Page) {
    this.page = page;

    // Place order trigger
    this.placeOrderBtn = page.getByRole('button', { name: 'Place Order' });

    // Order modal
    this.orderModal = page.locator('#orderModal');
    this.nameInput = page.locator('#name');
    this.countryInput = page.locator('#country');
    this.cityInput = page.locator('#city');
    this.cardInput = page.locator('#card');
    this.monthInput = page.locator('#month');
    this.yearInput = page.locator('#year');

    this.purchaseBtn = page.getByRole('button', { name: 'Purchase' });
    this.closeBtn = page.locator('#orderModal').getByRole('button', { name: 'Close' });
    this.orderTotal = page.locator('#totalm');

    // SweetAlert success
  this.successModal = page.locator('.sweet-alert.showSweetAlert.visible');
  this.successText = this.successModal.locator('p.lead.text-muted');
  this.successTitle = this.successModal.getByRole('heading', {name: /thank you for your purchase!/i,});
  this.successOkBtn = this.successModal.getByRole('button', { name: /ok/i });
  }
 
   async placeOrderAndPay(details: {
    name: string;
    country?: string;
    city?: string;
    card: string;
    month?: string;
    year?: string;
  }): Promise<{ id: string; amount: number; rawText: string }> {
    // Open modal
    await this.placeOrderBtn.click();
    await expect(this.orderModal, 'Order modal should open').toBeVisible();

    // Fill required fields; optional fields only when provided
    await this.nameInput.fill(details.name);
    if (details.country) await this.countryInput.fill(details.country);
    if (details.city) await this.cityInput.fill(details.city);
    await this.cardInput.fill(details.card);
    if (details.month) await this.monthInput.fill(details.month);
    if (details.year) await this.yearInput.fill(details.year);
   // Total sometimes updates asynchronously inside the modal
  await expect.poll(
  async () => {
    const txt = (await this.orderTotal.innerText()).trim(); // e.g. "1150"
    const total = Number(txt.replace(/[^\d]/g, ''));
    return total;
  },
  { timeout: 15000, message: 'Waiting for order modal Total to be > 0' }
).toBeGreaterThan(0);
    // Purchase
    await this.purchaseBtn.click();


    // Verify success alert
    await expect(this.successModal, 'Success confirmation should appear').toBeVisible({ timeout: 15000 });
    await expect(this.successTitle).toHaveText(/thank you for your purchase!/i);
    
    
// Wait for SweetAlert text to finish rendering
await expect.poll(
  async () => {
    const t = await this.successText.innerText();
    const n = Number(t.match(/Amount:\s*(\d+)/i)?.[1]);
    return n;
  },
  {
    timeout: 15000,
    message: 'Waiting for success modal Amount to be > 0',
  }
).toBeGreaterThan(0);

 
    const text = await this.successText.innerText();
    const id = text.match(/Id:\s*(\d+)/)?.[1];
    const amount = Number(text.match(/Amount:\s*(\d+)/)?.[1]);

    expect(id, `Expected purchase Id in success text, got: ${text}`).toBeTruthy();
    expect(Number.isFinite(amount), `Expected numeric Amount in success text, got: ${text}`).toBeTruthy();
    expect(amount).toBeGreaterThan(0);
    
    // Close success modal
    await this.successOkBtn.click();
    await expect(this.successModal).toBeHidden();
  
    return { id:id!, amount, rawText: text };
  }
}



