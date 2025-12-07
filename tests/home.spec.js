import { test, expect } from "./fixtures/authenticate.js";
import { HomePage } from "../pages/HomePage.js";

// 1. Public HomePage shows recent posts
test("Public HomePage shows recent posts", async ({ page }) => {
  const homePage = new HomePage(page);

  // Arrange
  await homePage.navigate();

  // Act
  await page.waitForSelector(homePage.postTitles, { state: "visible" });
  const titles = await homePage.getAllPostTitles();

  // Assert
  expect(titles.length).toBeGreaterThan(0);
});

// 4. Login link is hidden after login
test("Login link is hidden after login", async ({ loggedInPage }) => {
  const homePage = new HomePage(loggedInPage);
  await homePage.navigate();

  // Assert that the Login link does not exist in the nav bar
  const loginLink = loggedInPage.locator("nav >> text=Login");
  await expect(loginLink).toHaveCount(0);
});
