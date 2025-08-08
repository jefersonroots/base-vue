import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:3000",
    supportFile: false,
    specPattern: "cypress/e2e/**/*.spec.js",
  },

  component: {
    devServer: {
      framework: "vue",
      bundler: "webpack",
    },
  },
});
