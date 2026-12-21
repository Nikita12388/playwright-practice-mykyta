import { type Locator, type Page } from '@playwright/test';

// The navigation bar at the top of every page.
// It is not used in tests directly: each page object creates it and exposes it as `header`.
export class HeaderFragment {
  readonly homeLink: Locator;
  readonly signInLink: Locator;
  // Button with the logged-in user's name (for example, "Jane Doe"). Visible only after login.
  readonly userMenu: Locator;

  constructor(page: Page) {
    this.homeLink = page.getByTestId('nav-home');
    this.signInLink = page.getByTestId('nav-sign-in');
    this.userMenu = page.getByTestId('nav-menu');
  }

  async clickSignIn(): Promise<void> {
    await this.signInLink.click();
  }
}
