import { expect, test } from '@playwright/test';
import { StorePage } from '../pages/store.page';
import { CartPage } from '../pages/cart.page';
import { LoginPage } from '../pages/login.page';
import { CheckoutPage } from '../pages/checkout.page';
import { newUser, payment, PRODUCTS } from '../utils/test-data/testData'
import { HomePage } from '../pages/home.page';
import { RegisterPage } from '../pages/register.page';




test('checkout - place order and purchase succeeds', async ({ page }) => {

  const homePage = new HomePage(page);
  const loginPage = new LoginPage(page);
  const registerPage = new RegisterPage(page);
  const storePage = new StorePage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page)

  //User is registered + logged in
  const user = newUser();
  await homePage.load();
  await homePage.gotoRegister();
  await registerPage.userRegistration(user.username, user.password);
  await homePage.goToLogin();
  await loginPage.login(user.username, user.password);
  await storePage.verifyPage();

  // User adds items to the cart, completes checkout, and verifies the order
  const paymentDetails = payment();
  await storePage.addItemsToCart(PRODUCTS.SMOKE);
  await storePage.goToCart();
  await cartPage.verifyPage();
  const order = await checkoutPage.placeOrderAndPay(paymentDetails);
  expect(order.id).toBeTruthy();
  expect(Number(order.amount)).toBeGreaterThan(0);


});


