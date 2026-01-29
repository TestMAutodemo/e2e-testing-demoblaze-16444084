import { Page, expect, test } from '@playwright/test';
import { StorePage } from '../pages/store.page';
import { CartPage } from '../pages/cart.page';
import { LoginPage } from '../pages/login.page';
import { newUser, payment, existingUserData, itemToRemove} from '../utils/test-data/testData.ts'
import { CheckoutPage } from '../pages/checkout.page.ts';


export async function loginAsNewUser(page: Page) {
  const store = new StorePage(page);
  const loginPage = new LoginPage(page);

  const user = newUser();

  await loginPage.load();
 


  return user;
}

export async function loginAsExistingUser(page: Page) {
  const loginPage = new LoginPage(page);
  

  const user = existingUserData();

  await loginPage.load();



  return user;
}

async function resetCartAndGoToStore(page: Page) {
  const store = new StorePage(page);
  const cart = new CartPage(page);
  await store.goToCart();
  await cart.clearCart();
  await cart.goToStore();
  await store.verifyPage();

  return { store, cart };
}

export async function prepareCartAndVerifyTotal(page: Page, products: string[]) {
  const { store, cart } = await resetCartAndGoToStore(page);

  const paymentDetails = payment();
  const checkoutModal = new CheckoutPage(page);

  await store.addItemsToCart(products);
  await store.goToCart();

  await cart.verifyPage();
  const order = await checkoutModal.placeOrderAndPay(paymentDetails);

  expect(order.id).toBeTruthy();
  expect(Number(order.amount)).toBeGreaterThan(0);

  return order;
}

export async function addAndRemoveCartItems(page: Page) {
  
  const { store, cart } = await resetCartAndGoToStore(page);
  const itemToRemoveDetails = itemToRemove();
  
  await store.addItemToCart(itemToRemoveDetails.cartitem);
  await store.goToCart();
  
  await cart.waitForCartReady();
  await cart.waitForCartRowsStable();
  await cart.waitForCartToHaveAtLeast(1);

  await cart.deleteItemFromCart(itemToRemoveDetails.cartitem);
}

export async function verifyCartItemAndTotalPrices(page: Page, products: string[]) {
  const { store, cart } = await resetCartAndGoToStore(page);
 
  await store.addItemsToCart(products);
  await store.goToCart();
  await cart.waitForCartReady();
  await cart.waitForCartToHaveAtLeast(1);
  await cart.verifyTotalPriceMatchesItems();
}