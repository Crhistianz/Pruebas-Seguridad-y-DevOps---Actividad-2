const { getByCategory } = require("../../src/services/products.service");
test("getByCategory aplica filtros", () => {
  const items = getByCategory("bebidas");
  expect(
    items.every((p) => p.category === "bebidas" && p.stock > 0 && p.price > 0)
  ).toBe(true);
});
