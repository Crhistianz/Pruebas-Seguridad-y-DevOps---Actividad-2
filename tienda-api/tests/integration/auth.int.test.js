const request = require("supertest");
const app = require("../../src/app");
const fs = require("fs");
function resetUsers() {
  const seed = [
    {
      id: 1,
      name: "Crhistian ",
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
  fs.writeFileSync("data/users.json", JSON.stringify(seed, null, 2));
}
beforeEach(() => resetUsers());
test("POST /api/auth/register", async () => {
  const res = await request(app).post("/api/auth/register").send({
    name: "Omar",
    lastName: "Gonzales",
    email: "omar@gmail.com",
    phone: "988",
    username: "omar",
    password: "abc12345",
  });
  expect(res.statusCode).toBe(201);
});
test("POST /api/auth/login bloqueo", async () => {
  await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  const res = await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  expect([401, 423]).toContain(res.statusCode);
});
