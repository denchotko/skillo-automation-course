# Home page test

This document outlines the test cases covers homepage displays recent posts.
**ID: TC -001**
**Description**: Verify that the homepage displays recent posts to unauthenticathed users.
**PrerequisPreconditionsites**:

- User is not logged in.
- Homepage is accessible.
  **Test Steps**

1. Navigate to the homepage.
2. Wait until post titles are visible.
3. Retrieve all post titles displayed.
   **Expected Result**:

- At least one post title is visible.
- The list of titles has a length greater than 0.
  **ID TC - 002**
  **Description**: Login link is hidden after login.
  **Preconditions**
- User is not logged in.
- Homepage is accessible.
  **Test Steps**

1. Navigate to the homepage as a logged-in user.
2. Check the navigation bar for the "Login" link.
   **Expected Result**:

- The "Login" link does not exist in the navigation bar.
- Locator count for "Login" is 0.
