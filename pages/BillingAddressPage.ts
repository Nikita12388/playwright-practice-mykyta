import { type Locator, type Page } from '@playwright/test';
import { HeaderFragment } from './fragments/HeaderFragment';

type MissingAddressFields = {
  country: string;
  postalCode: string;
  houseNumber: string;
  state: string;
};

// Checkout step 3 - Billing Address.
// Street and city are filled in from the user's profile; the other fields are empty.
export class BillingAddressPage {
  readonly page: Page;
  readonly header: HeaderFragment;
  readonly countrySelect: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNumberInput: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly proceedToCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderFragment(page);
    this.countrySelect = page.getByTestId('country');
    this.postalCodeInput = page.getByTestId('postal_code');
    this.houseNumberInput = page.getByTestId('house_number');
    this.streetInput = page.getByTestId('street');
    this.cityInput = page.getByTestId('city');
    this.stateInput = page.getByTestId('state');
    this.proceedToCheckoutButton = page.getByTestId('proceed-3');
  }

  // Fills in the fields that are empty in the profile.
  // Note: after country, postcode and house number are entered, the site looks up the address
  // and may overwrite street, city and state on its own. Any filled-in values are accepted.
  async fillMissingFields(address: MissingAddressFields): Promise<void> {
    await this.countrySelect.selectOption({ label: address.country });
    await this.postalCodeInput.fill(address.postalCode);
    await this.houseNumberInput.fill(address.houseNumber);
    await this.stateInput.fill(address.state);
  }

  async proceedToCheckout(): Promise<void> {
    await this.proceedToCheckoutButton.click();
  }
}
