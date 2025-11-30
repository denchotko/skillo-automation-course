export const validUser = {
  username: "user1",
  email: "user1@example.com",
  password: "ValidPassword123!",
  birthDate: "1981-01-01",
};

export const invalidUsers = [
  {
    name: "missing email",
    username: "user2",
    email: "",
    password: "ValidPassword123!",
    birthDate: "1990-01-01",
    expectedMessage: "Email is required",
  },
  {
    name: "weak password",
    username: "user3",
    email: "user2@example.com",
    password: "123",
    birthDate: "1990-01-01",
    expectedMessage: "Password too weak",
  },
  {
    name: "missing birthdate",
    username: "user4",
    email: "user3@example.com",
    password: "ValidPassword123!",
    birthDate: "",
    expectedMessage: "Birthdate is required",
  },
  {
    name: "passwords do not match",
    username: "user5",
    email: "user4@example.com",
    password: "ValidPassword123!",
    confirmPassword: "DifferentPassword456!", // 👈 mismatch
    birthDate: "1990-01-01",
    expectedMessage: "Passwords do not match",
  },
];
