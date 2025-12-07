# Skillo Social Media - Test Automation Suite

## Project Overview

This project contains a full set of automated UI tests for the **Skillo Social Media** application:  
[http://training.skillo-bg.com:4300/posts/all]

The suite is built with **Playwright (JavaScript)** and validates core user flows such as registration, login, logout, and post creation. Tests are organized using the **Page Object Model (POM)** to keep them clean, maintainable, and scalable.

## 🎯 Project Purpose

The automation suite was created to:

- Ensure critical user flows (registration, login, logout, posting) work reliably.
- Catch regressions early in the development cycle.
- Provide fast feedback to developers and QA teams.
- Reduce manual testing effort by automating repetitive scenarios.

## 🛠️ Technologies Used

- **Playwright** – browser automation framework
- **JavaScript (ES6+)**
- **Node.js** – runtime environment
- **npm** – package manager
- **Git** – version control
- **VS Code** – recommended IDE

## 🚀 Prerequisites

Before running the tests, ensure you have the following installed:

- Node.js (>= 18.x recommended)
- npm installed
- Git installed
- Playwright browsers installed (`npx playwright install`)

## 🚀 Installation & Setup

```bash
#  Clone the repository
git clone: https://github.com/denchotko/skillo-automation-course

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install

## 🚀 Running tests
# Run all tests
npx playwright test

# Run a specific test file
npx playwright test tests/login.spec.js

# Run tests in debug mode

# Debug a single test file*
npx playwright test tests/login.spec.js --debug

##Run tests by grep
npx playwright test --grep "logout" --debug


## 📁 Project Structure
```

skillo-automation-project/
│
├── .vscode/ # VS Code workspace settings
│ ├── extensions.json # Recommended extensions
│ └── settings.json # Workspace settings
│
├── pages/ # Page Object Model classes
│ ├── HomePage.js # Home/Posts page object
│ ├── LoginPage.js # Login page object
│ ├── NewPostPage.js # New post creation page object
│ ├── ProfilePage.js # User profile page object
│ └── RegistrationPage.js # Registration page object
|
├── test-data/ # Static test data (JSON, images, etc.)
│ ├── explosion.jpeg # Sample image for private post creation
│ ├──JackRussell.jpg # Sample image for public post creation
│ ├──test-data.js # User test data (optional)

│
├── tests/ # Test specifications & test-only code
│ ├── fixtures/ # Custom Playwright fixtures (extended test)
│ │ └── authenticate.js # Example auth/session fixture
| │── home.spec.js # Home test displays recent posts
│ ├── login.spec.js # Login tests
│ ├── logout.spec.js # Logout tests
│ └── newPost.spec.js # New post tests
│ ├── registration.spec.js # Registration tests
|
├── test-cases/ # Static test data (JSON, images, etc.)
| |── home-test.md # Manual test case documentation for homepage
│ |── login-test.md # Manual test case documentation for login
| |── logout-test.md # Manual test case documentation for logout
| |── new-post-test.md # Manual test case documentation for new post creation
| |── registration-test.md # Manual test case documentation for registration
│
├── .gitignore # Git ignore file
├── eslint.config.mjs # ESLint configuration
├── package.json # NPM dependencies
├── playwright.config.js # Playwright configuration (timeouts, browsers, baseURL)
└── README.md # Project documentation

## 📝 Explanation

- **.vscode/** → Editor configuration to ensure consistent development environment.
- **pages/** → Implements the Page Object Model (POM). Each file encapsulates selectors and methods for a specific page.
- **test-data/** → Holds static assets (images, JSON, helper functions) used in tests.
- **tests/** → Contains all automated test specifications. Organized by feature. Includes `fixtures/` for reusable Playwright contexts.
- **test-cases/** → Markdown files describing manual test cases. Useful for traceability and documentation.
- **eslint.config.mjs** → Enforces code quality and style.
- **package.json** → Lists dependencies and npm scripts.
- **playwright.config.js** → Central Playwright settings (browser, baseURL, retries, reporters).
- **README.md** → Documentation for project purpose, setup, and usage.

## Test Cases

This section contains various test cases for different functionalities. Please referеr to the `tests-cases` for detailed test cases.

## 🧪 Test Scenarios

### Registration Tests: Validate that a new user can register successfully with valid credentials and required fields.

### Login Tests: Cover positive login (valid credentials) and negative login (invalid credentials).

### Logout Tests: Ensure that logout works and the user is redirected to the login page.

### New Post Tests:

** Case A **: Verify that a newly created post appears in the profile list.

** Case B **: Verify that the post modal shows full content (username, caption, image, visibility).

⚠️ Known issue: Modal sometimes shows mismatched captions (e.g., public vs. private swapped).

## 📊 Test Coverage

**Total test cases**: 17

| Feature      | Test Cases | Positive | Negative |
| ------------ | ---------- | -------- | -------- |
| Home         | 2          | 2        | 0        |
| Login        | 4          | 1        | 3        |
| Logout       | 2          | 2        | 2        |
| Registration | 5          | 1        | 4        |
| New Post     | 4          | 4        | 0        |
| **Totals**   | **17**     | **10**   | **7**    |

> Note: Data‑driven tests are counted per data set. For example, the `newPost.spec.js` file runs the same logic with both public and private posts, which are counted as two separate test cases.

## 🏗️ Architecture

**Page Object Model (POM)**: Each page (Login, Profile, NewPost, etc.) has its own class with locators and methods.
**Fixtures**: Shared contexts like authenticated sessions.

We extend Playwright’s base test with two custom fixtures:

- `loggedInPage`: provides an authenticated `page` object.
- `user`: exposes the active user object to tests.

Note: the `user` fixture is defined as `async ({}, use) => { ... }`.
The empty `{}` means this fixture does not depend on any other built‑in fixtures.
We only use the `use` callback to hand over the `activeUser` object.

**Test Data:**Static files separated from test logic.
**Specs**: Clean test files that only call POM methods.

## 🐛 Troubleshooting

**Case B in newPost.spec.js**:

# Problems: When opening the modal, the caption sometimes mismatches (expected “Happy dog”, received “My private post caption”).

**Description**

1.  Visibility mismatch at creation

- Posts sometimes ended up in the wrong filter (Public vs Private).

- Root cause: fragile toggle logic in NewPostPage.setVisibility().

2. Modal intercepting filter clicks\*\*

- When the modal was still open, clicks on filter buttons were blocked.

- Error: “element intercepts pointer events”.

3. Missing helper

- assertPostCardVisible() was called in the spec but not defined in ProfilePage.js.

- Error: “TypeError: … is not a function”.

4. BeforeEach cleanup

- deleteAllPosts() sometimes left residual posts or modal open, causing later tests to fail.

- Needed robust modal closing and toast confirmation.

# Debugging attempts:

- Filtering .gallery-item by caption → caption not present in card.

- Filtering by image src → mismatch because uploaded file path differs from rendered URL.

- Clicking last card (nth(count-1)) → modal shows different post.

Next steps:

#Inspect DOM structure of gallery vs. modal.

- Consider adding unique identifiers (postId) to test data.

- Use modal assertions (expect(modalTitle).toContainText(c.caption)) as the main check.

- Close modal before interacting with filter buttons to avoid click interception.

## 🔮 Future Improvements

(Optional) Ideas for expanding the test suite.

## 👤 Author

My Name: Denitsa Mihaylova
[My GitHub Profile:denchotko]

## 📄 License

(Optional) MIT License or mention it's for educational purposes

```

```
