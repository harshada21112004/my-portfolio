
const express = require("express");
const router = express.Router();

const { adminLogin } = require("../controllers/authController");

// Admin login API
router.post("/login", adminLogin);

module.exports = router;
