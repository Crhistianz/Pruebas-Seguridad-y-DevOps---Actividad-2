const router = require("express").Router();
const { listByCategoryCtrl } = require("../controllers/products.controller");
router.get("/", listByCategoryCtrl);
module.exports = router;
