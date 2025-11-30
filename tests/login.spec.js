import { test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage.js";
import { loginUser } from "../test-data/testData.js";

test("Successful login with valid credentials", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(loginUser.username, loginUser.password);
  await loginPage.assertSuccessfulLogin();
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
