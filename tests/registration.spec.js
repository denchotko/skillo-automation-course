import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { RegistrationPage } from "../pages/RegistrationPage.js";
import { validUser, invalidUsers } from "../test-data/testData.js";

test.describe("Registration UI flow", () => {
  let loginPage;
  let registrationPage;

  // ✅ beforeEach: always start from login page and navigate to registration
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registrationPage = new RegistrationPage(page);

    await loginPage.open();
    await loginPage.navigateToRegistration(); // go to registration page
  });

  // 🟢 Positive test
  test("register successfully with valid data", async () => {
    await registrationPage.fillRegistrationForm(
      validUser.username,
      validUser.email,
      validUser.password,
      validUser.password, // confirmPassword
      validUser.birthDate, // e.g. "1981-01-01"
      validUser.publicInfo
    );

    console.log(await registrationPage.submitButton.getAttribute("disabled"));

    await registrationPage.submitFormPositive();
    await registrationPage.assertRegistrationSuccess();
  });

  // 🔴 Data-driven negative tests
  for (const data of invalidUsers) {
    test(`registration fails when ${data.name}`, async () => {
      await registrationPage.fillRegistrationForm(
        data.username,
        data.email,
        data.password,
        data.confirmPassword ?? data.password, // confirmPassword
        data.birthDate ?? "", // birthDate
        data.publicInfo ?? "" // publicInfo
      );
      await registrationPage.submitFormNegative();
      await registrationPage.assertRegistrationFailure(data.expectedMessage);
    });
  }
});
