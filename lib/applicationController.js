// application_controller.js

const ActionController = require("./actionController.js");

class ApplicationController extends ActionController {
  constructor(req, res) {
    super(req, res);

    // App-wide shared properties
    this.currentUser = null;
  }

  // --- Global Before Actions ---

  async authenticateUser() {
    // Example: set this.currentUser
  }

  async authorize() {
    // Example: check permissions
  }

  // --- Global Helpers ---

  currentUser() {
    // Return current user
  }

  loggedIn() {
    // Boolean if user is authenticated
  }

  // --- Error Handling Override ---

  handleError(error) {
    // App-wide error handling override
  }

  // --- CSRF / Security ---

  verifyCSRFToken() {
    // CSRF protection logic
  }

  // --- Strong Params (Rails-inspired) ---

  permit(params, allowedFields = []) {
    // Whitelist params
  }
}

module.exports = ApplicationController;
