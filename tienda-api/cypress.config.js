const { defineConfig } = require("cypress");
module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    defaultCommandTimeout: 6000,
    supportFile: "cypress/support/e2e.js",
  },
  video: false,
});
