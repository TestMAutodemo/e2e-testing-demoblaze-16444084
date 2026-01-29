import { test } from '@playwright/test';
import { StorePage } from '../pages/store.page';
import { CartPage } from '../pages/cart.page';
import { LoginPage } from '../pages/login.page';
import { existingUserData, itemToRemove } from '../utils/test-data/testData'
import { HomePage } from '../pages/home.page';



test('Add and remove cart items', async ({ page }) => {


  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const storePage = new StorePage(page);
  const cartPage = new CartPage(page);

  const user = existingUserData();

  //login as existing user
  await homePage.load();
  await homePage.goToLogin();
  await loginPage.login(user.username, user.password);

  // Clear cart (best effort) to avoid flaky leftovers
  await storePage.goToCart();
  await cartPage.clearCart();
  await cartPage.goToStore();
  await storePage.verifyPage();


  const item = itemToRemove();
  // Add item then remove it from cart
  await storePage.addItemToCart(item.productName);
  await storePage.goToCart();
  await cartPage.waitForCartReady();
  await cartPage.waitForCartRowsStable();
  await cartPage.waitForCartToHaveAtLeast(1);
  await cartPage.deleteItemFromCart(item.productName)
});
