# Logout test

This document covers specified test cases for successful logout.
**ID: TC-Logout-001** User can log out successfully
**Description**: Verify that a logged-in user can log out and is redirected back to the login page.
**Preconditions**:

- User is logged in with valid credentials.
- Homepage or another authenticated page is accessible.
  **Test steps**:

1. From a logged-in session, trigger the logout action.
2. Observe the page redirection.
3. Check that the login form is displayed.

**Expected Result**:

- User is redirected to /users/login.
- Username/email input field is visible.

**ID: TC-Logout-002**
**Description**: User is redirected to login after logout
**Preconditions**:

- User is logged in with valid credentials.
- Homepage or another authenticated page is accessible.
  **Test steps**:

1. From a logged-in session, trigger the logout action.
2. Check the login form fields and button state.

**Expected Result**:

- Username/email input field is visible.
- Password input field is visible.
- Sign-in button is disabled until credentials are provided.
