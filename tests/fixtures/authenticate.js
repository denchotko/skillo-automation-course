import { test as base, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage.js";
import { loginUser, shortUniqueUser } from "../../test-data/testData.js";

// Decide which user to use based on environment variable
const useRandomUser = process.env.RANDOM_USER === "true";
const activeUser = useRandomUser ? shortUniqueUser() : loginUser;

export const test = base.extend({
  loggedInPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.open();
    await loginPage.login(loginUser.username, activeUser.password);
    await loginPage.assertSuccessfulLogin();

    // hand over the authenticated page
    await use(page);
  },

  // 👇 expose the logged-in user details to tests
  // The `user` fixture doesn’t depend on any other built-in fixtures,
  // so we destructure an empty object `({})`.
  // Playwright passes `use` to expose the fixture value to tests.
  user: async ({}, use) => {
    await use(activeUser);
  },
});

export { expect };
