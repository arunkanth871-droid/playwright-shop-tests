import type { Locator, Page } from '@playwright/test';

export class ShopPage {

  // New in TypeScript: say what kind of thing each one is
  page: Page;
  products: Locator;
  checkout: Locator;

  // Things on the page
  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('app-card');
    this.checkout = page.getByText('Checkout (');
  }

  // Things you can do on the page
  async goTo() {
    await this.page.goto('https://rahulshettyacademy.com/angularpractice/shop');
  }

  async addToCart(name: string) {
    await this.products.filter({ hasText: name }).getByRole('button').click();
  }
}
