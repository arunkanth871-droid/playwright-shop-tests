import { test, expect } from '@playwright/test';
import { ShopPage } from '../pageobjects/ShopPage';

test('add one phone', async ({ page }) => {
  const shop = new ShopPage(page);

  await shop.goTo();
  await shop.addToCart('Blackberry');
  await expect(shop.checkout).toContainText('Checkout ( 1 )');
});
test('add two phones', async ({ page }) => {
  const shop = new ShopPage(page);

  await shop.goTo();
  await shop.addToCart('Blackberry');
  await shop.addToCart('Nokia Edge');
  await expect(shop.checkout).toContainText('Checkout ( 3 )');
});