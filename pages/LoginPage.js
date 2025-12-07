import { expect } from "@playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = "/users/login"; // relative to baseURL

    // Define locators
    this.usernameOrEmailInput = page.locator("#defaultLoginFormUsername");
    this.passwordInput = page.locator("#defaultLoginFormPassword");
    this.signInButton = page.locator("#sign-in-button");
    this.errorMessage = page.locator(".toast-message");
    this.registerLink = page.locator("a[href='/users/register']");

        // Logout arrow icon (target the <i> element or its parent <a>)
    this.logoutButton = page.locator("li.nav-item a.nav-link i.fas.fa-sign-out-alt");
  }
  
  async open() {
    await this.page.goto(this.url);
  }

  async login(usernameOrEmail, password) {
    await this.usernameOrEmailInput.fill(usernameOrEmail);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }

  async assertSuccessfulLogin() {
    await expect(this.page).toHaveURL(/\/posts\/all$/);
  }

  async assertUnsuccessfulLogin() {
    await expect(this.errorMessage).toContainText("Wrong username or password");
    await expect(this.page).toHaveURL("/users/login");
  }

  async assertEmptyForm() {
    await this.usernameOrEmailInput.clear();
    await this.passwordInput.clear();
    await expect(this.signInButton).toBeDisabled();
    await expect(this.page).toHaveURL(/\/users\/login$/);
  }

  async navigateToRegistration() {
    await this.registerLink.click();
    await expect(this.page).toHaveURL(/\/users\/register$/);
  }
    async logout() {
    await this.logoutButton.click();
    // Assert redirected back to login page
    await expect(this.page).toHaveURL(/\/users\/login$/);
    await expect(this.usernameOrEmailInput).toBeVisible();
  }
}
