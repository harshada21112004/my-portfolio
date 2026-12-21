
const express = require("express");
const router = express.Router();

const protectAdmin = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    addProject,
    getProjects,
    updateProject,
    deleteProject
} = require("../controllers/projectController");

// Public route - Anyone can view projects
router.get("/", getProjects);

// Protected routes - Only admin can manage projects
router.post("/", protectAdmin, upload.single("image"), addProject);
router.put(
    "/:id",
    protectAdmin,
    upload.single("image"),
    updateProject
);
router.delete("/:id", protectAdmin, deleteProject);

module.exports = router;
