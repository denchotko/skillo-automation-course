import { test, expect } from "./fixtures/authenticate.js";
import { LoginPage } from "../pages/LoginPage.js";

test("User can log out successfully", async ({ loggedInPage }) => {
  const loginPage = new LoginPage(loggedInPage);

  // Perform logout
  await loginPage.logout();

  // Assert redirected back to login page
  await expect(loggedInPage).toHaveURL("/users/login");
  await expect(loginPage.usernameOrEmailInput).toBeVisible();
});

test("User is redirected to login after logout", async ({ loggedInPage }) => {
  const loginPage = new LoginPage(loggedInPage);

  await loginPage.logout();

  // Verify login form is visible again
  await expect(loginPage.usernameOrEmailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.signInButton).toBeDisabled();
});
