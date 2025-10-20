const request = require("supertest");
const app = require("../../src/app");
test("GET /api/products?category=bebidas", async () => {
  const res = await request(app)
    .get("/api/products")
    .query({ category: "bebidas" });
  expect(res.statusCode).toBe(200);
  expect(
    res.body.every(
      (p) => p.category === "bebidas" && p.stock > 0 && p.price > 0
    )
  ).toBe(true);
});
test("GET /api/products sin category -> 400", async () => {
  const res = await request(app).get("/api/products");
  expect(res.statusCode).toBe(400);
});
