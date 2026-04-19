const express = require("express");
const router = express.Router();
const healthController = require("../controllers/health");

// Define routes and attach controllers
router.get("/", healthController.getRoot);
router.get("/health", healthController.getHealth);

module.exports = router;
