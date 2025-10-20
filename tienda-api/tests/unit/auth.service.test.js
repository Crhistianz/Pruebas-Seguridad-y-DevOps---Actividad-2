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
test("register crea usuario", async () => {
  const u = await createUser({
    name: "Omar",
    lastName: "Gonzales",
    email: "omar@gmail.com",
    phone: "988",
    username: "omar",
    password: "abc12345",
  });
  expect(u.username).toBe("omar");
});
test("register evita duplicados", async () => {
  await expect(
    createUser({
      name: "Crhistian",
      lastName: "Zea",
      email: "crhistian@example.com",
      phone: "999",
      username: "otro",
      password: "123456",
    })
  ).rejects.toThrow(/exists/);
});
test("login bloquea tras >3 fallos", async () => {
  await expect(
    login({ username: "crhistian", password: "x" })
  ).rejects.toThrow();
  await expect(
    login({ username: "crhistian", password: "x" })
  ).rejects.toThrow();
  await expect(
    login({ username: "crhistian", password: "x" })
  ).rejects.toThrow();
  await expect(login({ username: "crhistian", password: "x" })).rejects.toThrow(
    /blocked/
  );
});
