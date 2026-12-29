import { test, expect } from '@playwright/test';
import { ShopPage } from '../pageobjects/ShopPage';

const cartScenarios = [
  { name: 'add one phone', phones: ['Blackberry'], expectedCount: 1 },
  { name: 'add two phones', phones: ['Blackberry', 'Nokia Edge'], expectedCount: 2 },
];

for (const { name, phones, expectedCount } of cartScenarios) {
  test(name, async ({ page }) => {
    const shop = new ShopPage(page);

    await shop.goTo();
    for (const phone of phones) {
      await shop.addToCart(phone);
    }
    await expect(shop.checkout).toContainText(`Checkout ( ${expectedCount} )`);
  });
}