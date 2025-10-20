const fs = require("fs");
const path = require("path");

function readJSON(relPath) {
  const full = path.join(__dirname, "..", "..", relPath);
  if (!fs.existsSync(full)) return null;
  const raw = fs.readFileSync(full, "utf-8");
  return JSON.parse(raw || "null");
}
function writeJSON(relPath, data) {
  const full = path.join(__dirname, "..", "..", relPath);
  fs.writeFileSync(full, JSON.stringify(data, null, 2), "utf-8");
}
module.exports = { readJSON, writeJSON };
