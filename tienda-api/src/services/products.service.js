const { readJSON } = require("../utils/filedb");
const PRODUCTS_PATH = "data/products.json";
function getByCategory(category) {
  const items = (readJSON(PRODUCTS_PATH) || []).filter(
    (p) => p.category === category
  );
  return items.filter(
    (p) =>
      typeof p.stock === "number" &&
      p.stock > 0 &&
      typeof p.price === "number" &&
      p.price > 0 &&
      p.category
  );
}
module.exports = { getByCategory };
