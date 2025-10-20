const request = require("supertest");
const app = require("../../src/app");
const fs = require("fs");

function resetUsers() {
  const seed = [
    {
      id: 1,
      name: "Crhistian",
      lastName: "Rojas",
      email: "crhistian@example.com",
      phone: "999999999",
      username: "crhistian",
      // hash dummy; da igual para el caso de fallos
      passwordHash:
        "$2a$10$PjQn9B7dG7P2w0c0UeQ6l.0W0X4wE4qfT8x5y5wz9z2q7oQ0lCwE2",
      failedAttempts: 0,
      blocked: false,
    },
  ];
  fs.writeFileSync("data/users.json", JSON.stringify(seed, null, 2));
}

beforeEach(() => resetUsers());

// Bloquea en el 4to intento y vuelve a rechazar con 423
test("LOGIN de cuenta bloqueada devuelve 423", async () => {
  // 3 intentos fallidos (todavía 401)
  await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });

  // 4to intento: se marca blocked=true y ya debe ser 423
  const res4 = await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  expect(res4.statusCode).toBe(423);

  // 5to intento: sigue bloqueada → 423
  const res5 = await request(app)
    .post("/api/auth/login")
    .send({ username: "crhistian", password: "x" });
  expect(res5.statusCode).toBe(423);
});
