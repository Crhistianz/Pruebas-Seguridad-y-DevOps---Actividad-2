const router = require("express").Router();
const { registerCtrl, loginCtrl } = require("../controllers/auth.controller");
router.post("/register", registerCtrl);
router.post("/login", loginCtrl);
module.exports = router;
