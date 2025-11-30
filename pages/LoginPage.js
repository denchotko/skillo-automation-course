import { expect } from "@playwright/test";

export class LoginPage {
  constructor(page) {
    this.page = page;
    this.url = "/users/login"; // relative to baseURL

    // Define locators
    this.usernameOrEmailInput = page.locator("#usernameOrEmail");
    this.passwordInput = page.locator("#password");
    this.signInButton = page.locator("#sign-in-button");
    this.successMessage = page.locator("#success-message");
    this.errorMessage = page.locator("#error-message");
    this.registerLink = page.locator("a[href='/users/register']");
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
    await expect(this.successMessage).toContainText("Successful");
    await expect(this.page).toHaveURL("/posts/all");
  }

  async assertUnsuccessfulLogin() {
    await expect(this.errorMessage).toContainText("Wrong username or password");
    await expect(this.page).toHaveURL("/users/login");
  }

  async assertEmptyForm() {
    await this.usernameOrEmailInput.clear();
    await this.passwordInput.clear();
    await this.signInButton.click();
    await expect(this.page).toHaveURL(/\/login$/);
  }

  async navigateToRegistration() {
    await this.registerLink.click();
    await expect(this.page).toHaveURL(/\/users\/register$/);
  }
}
