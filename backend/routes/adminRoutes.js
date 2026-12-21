
const express = require("express");
const router = express.Router();

const protectAdmin = require("../middleware/authMiddleware");

const {
    getMessages,
    markMessageAsRead,
    deleteMessage
} = require("../controllers/adminController");

// Get all messages
router.get("/messages", protectAdmin, getMessages);

// Mark message as read
router.patch(
    "/messages/:id/read",
    protectAdmin,
    markMessageAsRead
);

// Delete message
router.delete("/messages/:id", protectAdmin, deleteMessage);

module.exports = router;
