const { createUser, login } = require("../../src/services/auth.service");
const { writeFileSync } = require("fs");

function resetUsers() {
  const seed = [
    {
      id: 1,
      name: "Crhistian",
      lastName: "Zea",
      email: "crhistian@example.com",
      phone: "999999999",
      username: "crhistian",
      passwordHash:
        "$2a$10$PjQn9B7dG7P2w0c0UeQ6l.0W0X4wE4qfT8x5y5wz9z2q7oQ0lCwE2",
      failedAttempts: 0,
      blocked: false,
    },
  ];
  writeFileSync("data/users.json", JSON.stringify(seed, null, 2));
}

beforeEach(() => resetUsers());

test("createUser lanza error si faltan campos (Missing required fields)", async () => {
  await expect(
    createUser({
      name: "X",
      lastName: "Y",
      email: "x@y.com",
      phone: "999",
      username: "x", // falta password
    })
  ).rejects.toThrow(/Missing required fields/); // cubre línea 24
});

test("login incrementa failedAttempts y bloquea (>3)", async () => {
  await expect(
    login({ username: "crhistian", password: "bad" })
  ).rejects.toThrow();
  await expect(
    login({ username: "crhistian", password: "bad" })
  ).rejects.toThrow();
  await expect(
    login({ username: "crhistian", password: "bad" })
  ).rejects.toThrow();
  await expect(
    login({ username: "crhistian", password: "bad" })
  ).rejects.toThrow(/blocked/); // cubre 63–65
});
