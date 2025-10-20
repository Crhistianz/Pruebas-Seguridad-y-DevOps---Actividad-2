const { readJSON, writeJSON } = require("../../src/utils/filedb");
const fs = require("fs");

test("readJSON de ruta inexistente devuelve null", () => {
  expect(readJSON("data/no-existe.json")).toBeNull(); // cubre 6–8
});

test("writeJSON luego readJSON devuelve mismo objeto", () => {
  const tmpPath = "data/tmp.test.json";
  const data = { ok: true, items: [1, 2, 3] };
  writeJSON(tmpPath, data);
  const back = readJSON(tmpPath);
  expect(back).toEqual(data);
  fs.unlinkSync(tmpPath);
});
