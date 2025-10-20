/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  collectCoverage: true,
  coverageDirectory: "coverage",
  collectCoverageFrom: ["src/**/*.js", "!src/server.js"],
  coverageReporters: ["text", "lcov", "json", "clover"],
  testMatch: ["**/tests/**/*.test.js", "**/tests/**/*.int.test.js"],
};
