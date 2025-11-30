// test-data/testData.js

export function shortUniqueUser() {
  const suffix = Math.floor(Math.random() * 10000); // up to 4 digits
  return {
    username: `user${suffix}`, // e.g. "user1234"
    email: `user${suffix}@example.com`,
    password: "ValidPassword123!",
    birthDate: "1990-01-01",
    publicInfo: "Hello world",
  };
}

// ✅ Fixed seeded account for login tests
export const loginUser = {
  username: "denim",
  email: "deniM@example.com",
  password: "Pass12345",
  birthDate: "1981-01-01",
  publicInfo: "Seeded account",
};

// 🔴 Invalid users
export const invalidUsers = [
  {
    name: "missing email",
    username: "user1",
    email: "",
    password: "ValidPassword123!",
    birthDate: "1990-01-01",
    expectedMessage: "Email is required",
  },
  {
    name: "weak password",
    username: "user2",
    email: "user2@example.com",
    password: "123",
    birthDate: "1990-01-01",
    expectedMessage: "Password too weak",
  },
  {
    name: "missing birthdate",
    username: "user3",
    email: "user3@example.com",
    password: "ValidPassword123!",
    birthDate: "",
    expectedMessage: "Birthdate is required",
  },
  {
    name: "passwords do not match",
    username: "user4",
    email: "user4@example.com",
    password: "ValidPassword123!",
    confirmPassword: "DifferentPassword456!",
    birthDate: "1990-01-01",
    expectedMessage: "Passwords do not match",
  },
];
