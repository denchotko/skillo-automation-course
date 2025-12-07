import { test, expect } from "./fixtures/authenticate.js";
import { RegistrationPage } from "../pages/RegistrationPage.js";
import { shortUniqueUser, invalidUsers } from "../test-data/testData.js";

test.describe("Registration UI flow", () => {
  let registrationPage;

  test.beforeEach(async ({ loggedInPage }) => {
    registrationPage = new RegistrationPage(loggedInPage);
    await registrationPage.open();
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

