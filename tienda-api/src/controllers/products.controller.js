const { getByCategory } = require("../services/products.service");
function listByCategoryCtrl(req, res) {
  const { category } = req.query;
  if (!category)
    return res.status(400).json({ message: "category is required" });
  const items = getByCategory(category);
  return res.status(200).json(items);
}
module.exports = { listByCategoryCtrl };
