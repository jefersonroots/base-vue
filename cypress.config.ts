const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    supportFile: false,
    specPattern: "cypress/e2e/**/*.cy.js",
  },

  component: {
    devServer: {
      framework: "vue",
      bundler: "webpack",
    },
    supportFile: "cypress/support/component.js",
    specPattern: 'cypress/component/**/*.cy.{js,jsx,ts,tsx}',
  },
});