import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

type CreditCardDetails = {
  number: string;
  expirationDate: string; // MM/YYYY, for example "03/2027"
  cvv: string;
  holderName: string;
};

// Checkout step 4 - Payment.
export class PaymentPage {
  readonly page: Page;
  readonly header: HeaderFragment;
  readonly paymentMethodSelect: Locator;
  readonly creditCardNumberInput: Locator;
  readonly expirationDateInput: Locator;
  readonly cvvInput: Locator;
  readonly cardHolderNameInput: Locator;
  // The button text is "Check payment" first and "Confirm" after the payment is checked.
  readonly confirmButton: Locator;
  // "Payment was successful", shown after the payment is checked.
  readonly paymentSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.paymentMethodSelect = page.getByTestId('payment-method');
    this.creditCardNumberInput = page.getByTestId('credit_card_number');
    this.expirationDateInput = page.getByTestId('expiration_date');
    this.cvvInput = page.getByTestId('cvv');
    this.cardHolderNameInput = page.getByTestId('card_holder_name');
    this.confirmButton = page.getByTestId('finish');
    this.paymentSuccessMessage = page.getByTestId('payment-success-message');
  }

  async payByCreditCard(card: CreditCardDetails): Promise<void> {
    await this.paymentMethodSelect.selectOption({ label: 'Credit Card' });
    await this.creditCardNumberInput.fill(card.number);
    await this.expirationDateInput.fill(card.expirationDate);
    await this.cvvInput.fill(card.cvv);
    await this.cardHolderNameInput.fill(card.holderName);
    await this.confirmButton.click();
  }
}
