import { test, expect } from '@playwright/test';
import { ShopPage } from '../pageobjects/ShopPage';
import phones from '../testdata/phones.json';

type Phone = { phone: string };
const list: Phone[] = phones;

for (const data of list) {
  test('buy ' + data.phone, async ({ page }) => {
    const shop = new ShopPage(page);
    await shop.goTo();
    await shop.addToCart(data.phone);
    await expect(shop.checkout).toContainText('Checkout ( 1 )');
  });
}
