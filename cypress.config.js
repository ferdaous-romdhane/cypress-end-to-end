const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },

  env: {
    // Define environment variables for Cypress
      URL:"https://naveenautomationlabs.com/opencart/index.php?route=account/register"
  }
  
});
