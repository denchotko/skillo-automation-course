# Login test

This document covers the specified test cases for successful login.
**ID: TC-Login-001**
**Description**: Successful login
**Preconditions**:

- User has a valid account with correct username and password.
- Login page is accessible.
  **Test steps**:

1.  Navigate to the login page.
2.  Enter valid username and password.
3.  Submit the login form.
    **Expected Result**:

- User is redirected to /posts/all.
- The page URL matches /posts/all.

**ID: TC-Login-002**
**Description**: Navigate to registration page after log in
**Preconditions**:Verify that a user can successfully navigate from the login page to the registration page.
**Test steps**:

1. Open the login page.
2. Click the "Register" link/button.
   **Expected Result**:

- User is redirected to /users/register.
- Registration form is visible.

**ID: TC-Login-003**
**Description**: Unsuccessful login with invalid credentials
**Preconditions**:

- User does not have an account with the provided credentials.
- Login page is accessible.
  **Test steps**:

1. Navigate to the login page.
2. Enter invalid username and password.
3. Submit the login form.
   **Expected Result**:

- Login attempt fails.
- Error message or unsuccessful login indicator is displayed.

**ID: TC-Login-004**
**Description**: Empty form submission
**Preconditions**:

- Login page is accessible.
  **Test steps**:

1.  Navigate to the login page.
2.  Leave username and password fields empty.
3.  Submit the login form.
    **Expected Result**:

- Login attempt fails.
- Validation error message is displayed (e.g., “Username and password required”).

