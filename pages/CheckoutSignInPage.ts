import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

// Checkout step 2 - Sign in.
// A guest sees a login form here; a logged-in user sees only a message and the "Proceed to checkout" button.
export class CheckoutSignInPage {
  readonly page: Page;
  readonly header: HeaderFragment;
  // "Hello Jane Doe, you are already logged in. You can proceed to checkout."
  // The message has no data-test attribute, so it is found by its text.
  readonly alreadyLoggedInMessage: Locator;
  // Login form fields, shown only to a guest.
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.alreadyLoggedInMessage = page.getByText('you are already logged in');
    this.emailInput = page.getByTestId('email');
    this.passwordInput = page.getByTestId('password');
    this.proceedToCheckoutButton = page.getByTestId('proceed-2');
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}
