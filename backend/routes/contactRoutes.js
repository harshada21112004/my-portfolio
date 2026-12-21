
const express = require("express");
const router = express.Router();

const { createMessage } = require("../controllers/contactController");

// POST - Submit contact message
router.post("/", createMessage);

module.exports = router;
