import { test} from '@playwright/test';
import { StorePage } from '../pages/store.page';
import { CartPage } from '../pages/cart.page';
import { LoginPage } from '../pages/login.page';
import { existingUserData, PRODUCTS } from '../utils/test-data/testData'
import { HomePage } from '../pages/home.page';



test('Cart total equals sum of item prices', async ({ page }) => {

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const storePage = new StorePage(page);
  const cartPage = new CartPage(page)

  const user = existingUserData();
  
// Login as existing user
  await homePage.load();
  await homePage.goToLogin();
  await loginPage.login(user.username, user.password);

  // Clear cart (best effort) to avoid flaky leftovers
  await storePage.goToCart();
  await cartPage.clearCart();
  await cartPage.goToStore();
  await storePage.verifyPage();

  // Add items and verify total
  await storePage.addItemsToCart(PRODUCTS.SMOKE);
  await storePage.goToCart();
  await cartPage.verifyPage();
  await cartPage.waitForCartReady();
  await cartPage.waitForCartToHaveAtLeast(1);
  await cartPage.verifyTotalPriceMatchesItems();


});
