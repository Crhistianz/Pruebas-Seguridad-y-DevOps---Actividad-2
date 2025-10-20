const { createUser, login } = require("../services/auth.service");
async function registerCtrl(req, res) {
  try {
    const result = await createUser(req.body);
    return res.status(201).json({ message: "User created", user: result });
  } catch (err) {
    const msg = err.message || "Error";
    const code = msg.includes("exists") ? 409 : 400;
    return res.status(code).json({ message: msg });
  }
}
async function loginCtrl(req, res) {
  try {
    const result = await login(req.body);
    return res.status(200).json({ message: "Login OK", user: result });
  } catch (err) {
    const msg = err.message || "Error";
    const code = msg.includes("blocked") ? 423 : 401;
    return res.status(code).json({ message: msg });
  }
}
module.exports = { registerCtrl, loginCtrl };
