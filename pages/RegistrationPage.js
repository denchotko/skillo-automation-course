import { expect } from "@playwright/test";

export class RegistrationPage {
  constructor(page) {
    this.page = page;
    this.url = "/users/register";

    this.userNameInput = page.locator('[formcontrolname="username"]');
    this.emailInput = page.locator('[formcontrolname="email"]');
    this.passwordInput = page.locator('[formcontrolname="password"]');
    this.confirmPasswordInput = page.locator(
      '[formcontrolname="confirmPassword"]'
    );
    this.birthDateInput = page.locator('[formcontrolname="birthDate"]');
    this.publicInfoInput = page.locator('[formcontrolname="publicInfo"]');
    this.submitButton = page.locator("#sign-in-button");

    this.successMessage = page.getByRole("alertdialog", {
      name: "Successful register!",
    });
    this.errorMessage = page.getByRole("alertdialog", {
      name: "Registration failed!",
    });
  }

  async fillRegistrationForm(
    userName,
    email,
    password,
    confirmPassword = password,
    birthDate = "",
    publicInfo = ""
  ) {
    await this.userNameInput.fill(userName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(confirmPassword);

    if (birthDate) {
      await this.birthDateInput.fill(birthDate);
    }
    if (publicInfo) {
      await this.publicInfoInput.fill(publicInfo);
    }
  }

  // ✅ For valid data
  async submitFormPositive() {
    // trigger Angular validation by blurring last field
    await this.publicInfoInput.press("Tab");

    await this.submitButton.waitFor({ state: "visible" });
    await expect(this.submitButton).toBeEnabled({ timeout: 10000 });
    await this.submitButton.click();
  }

  // ✅ For invalid data
  async submitFormNegative() {
    await this.submitButton.waitFor({ state: "visible" });
    await expect(this.submitButton).toBeDisabled();
    // optional: trial click just to confirm it's not clickable
    await this.submitButton.click({ trial: true });
  }

  async assertRegistrationSuccess() {
    await expect(this.successMessage).toBeVisible();
    await expect(this.page).toHaveURL("/posts/all");
  }

  async assertRegistrationFailure(expectedMessage) {
    await expect(this.errorMessage).toContainText(expectedMessage);
    await expect(this.page).toHaveURL("/users/register");
  }
}
