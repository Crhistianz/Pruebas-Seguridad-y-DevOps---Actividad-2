const bcrypt = require("bcryptjs");
const { readJSON, writeJSON } = require("../utils/filedb");
const USERS_PATH = "data/users.json";

function getUsers() {
  return readJSON(USERS_PATH) || [];
}
function saveUsers(users) {
  writeJSON(USERS_PATH, users);
}
function isDuplicate({ email, username }) {
  return getUsers().some((u) => u.email === email || u.username === username);
}

async function createUser({
  name,
  lastName,
  email,
  phone,
  username,
  password,
}) {
  if (!name || !lastName || !email || !phone || !username || !password) {
    throw new Error("Missing required fields");
  }
  if (isDuplicate({ email, username })) throw new Error("User already exists");
  const passwordHash = await bcrypt.hash(password, 10);
  const users = getUsers();
  const newUser = {
    id: users.length ? Math.max(...users.map((u) => u.id)) + 1 : 1,
    name,
    lastName,
    email,
    phone,
    username,
    passwordHash,
    failedAttempts: 0,
    blocked: false,
  };
  users.push(newUser);
  saveUsers(users);
  return { id: newUser.id, username: newUser.username, email: newUser.email };
}

async function login({ username, password }) {
  if (!username || !password) throw new Error("Missing credentials");
  const users = getUsers();
  const user = users.find(
    (u) => u.username === username || u.email === username
  );
  if (!user) throw new Error("Invalid credentials");
  if (user.blocked) throw new Error("Account blocked");

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    user.failedAttempts = (user.failedAttempts || 0) + 1;
    if (user.failedAttempts > 3) {
      user.blocked = true;
    }
    saveUsers(users);
    throw new Error(user.blocked ? "Account blocked" : "Invalid credentials");
  }
  user.failedAttempts = 0;
  saveUsers(users);
  return { username: user.username, email: user.email, blocked: user.blocked };
}
module.exports = { createUser, login };
