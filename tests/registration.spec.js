import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { RegistrationPage } from "../pages/RegistrationPage.js";
import { shortUniqueUser, invalidUsers } from "../test-data/testData.js";

test.describe("Registration UI flow", () => {
  let loginPage;
  let registrationPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registrationPage = new RegistrationPage(page);

    await loginPage.open();
    await loginPage.navigateToRegistration();
  });

  // 🟢 Positive test (use a dynamically generated valid user)

  test("register successfully with valid data", async () => {
    const newUser = shortUniqueUser();

    await registrationPage.fillRegistrationForm(
      newUser.username,
      newUser.email,
      newUser.password,
      newUser.password,
      newUser.birthDate,
      newUser.publicInfo
    );

    await registrationPage.submitForm(true);
    await registrationPage.assertRegistrationSuccess();
  });

  // 🔴 Data-driven negative tests
  test.describe.parallel("invalid registrations", () => {
    for (const data of invalidUsers) {
      test(`fails when ${data.name}`, async () => {
        await registrationPage.fillRegistrationForm(
          data.username,
          data.email,
          data.password,
          data.confirmPassword ?? data.password,
          data.birthDate ?? "",
          data.publicInfo ?? ""
        );

        await expect(registrationPage.submitButton).toBeDisabled();
      });
    }
  });
});
