# Registration Test

This document outlines the test cases covering registration functionality in the application. The tests validate both positive and negative scenarios to ensure the registration process works as expected.

**ID: TC -Register-001**
**Description**:Verify that a new user can register successfully with valid credentials and required fields.
**Precondition**:

- Registration page is accessible.
- User does not already exist in the system.
  **Steps**:

1. Navigate to /users/register.
2. Fill in username, email, password, confirm password, and optional fields (birthDate, publicInfo).
3. Submit the form.
   **Expected Result**

- Registration succeeds.
- Success message is displayed.
- User is redirected to /posts.

**ID: TC -Register-002+: Invalid registrations (data-driven)**
**Description**: Verify that registration fails when invalid data is provided.
**Precondition**: Registration page is accessible.
**Steps**:

1. Navigate to /users/register.
2. Fill in the form with invalid data (from dataset).
3. Attempt to submit the form.
   **Expected Result**:

- Submit button remains disabled.
- User stays on /users/register.

**Covered Scenarios (from invalidUsers dataset)**

- **TC-Register-002a**: Fails when missing email
- **TC-Register-002b**: Fails when weak password
- **TC-Register-002c**: Fails when missing birthdate
- **TC-Register-002d**: Fails when passwords do not match
