import { test, expect } from "./fixtures/authenticate.js";
import { LoginPage } from "../pages/LoginPage.js";

test("Successful login with valid credentials", async ({ loggedInPage }) => {
  await expect(loggedInPage).toHaveURL("/posts/all");
});

test("Unsuccessful login with invalid credentials", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  // supply some invalid credentials directly
  await loginPage.login("wrongUser", "wrongPassword");
  await loginPage.assertUnsuccessfulLogin();
});

test("Empty form submission", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.assertEmptyForm();
});

test("Navigate to registration page", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.navigateToRegistration();
});
