import type { Locator, Page } from '@playwright/test';

export class ShopPage {
  readonly products: Locator;
  readonly checkout: Locator;

  constructor(private readonly page: Page) {
    this.products = page.locator('app-card');
    this.checkout = page.getByText('Checkout (');
  }

  async goTo(): Promise<void> {
    await this.page.goto('https://rahulshettyacademy.com/angularpractice/shop');
  }

  async addToCart(name: string): Promise<void> {
    await this.products.filter({ hasText: name }).getByRole('button').click();
  }
}
