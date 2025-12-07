//Utility to generate a short unique user (for random runs)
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
  id: "10063",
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

// Post cases for public/private scenarios
export const postCases = [
  {
    name: "Create PUBLIC post and verify",
    file: "test-data/JackRussell.jpg",
    caption: "Happy dog",
    visibility: "public",
    expectedFile: "JackRussell.jpg",
    expectedVisibility: "Public",
  },
  {
    name: "Create PRIVATE post and verify",
    file: "test-data/explosion.jpeg",
    caption: "My private post caption",
    visibility: "private",
    expectedFile: "explosion.jpeg",
    expectedVisibility: "Private",
  },
];
