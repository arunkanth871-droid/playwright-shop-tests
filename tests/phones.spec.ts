import { test, expect } from '@playwright/test';
import { ShopPage } from '../pageobjects/ShopPage';
import phones from '../testdata/phones.json';

test.describe('phone purchases', () => {
  test.beforeEach(async ({ page }) => {
    await new ShopPage(page).goTo();
  });

  for (const { phone } of phones) {
    test(`buy ${phone}`, async ({ page }) => {
      const shop = new ShopPage(page);
      await shop.addToCart(phone);
      await expect(shop.checkout).toContainText('Checkout ( 1 )');
    });
  }
});
