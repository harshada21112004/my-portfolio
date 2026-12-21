
const Project = require("../models/Project");
const cloudinary = require("../config/cloudinary");

// Add New Project

const addProject = async (req, res) => {
    try {
        const {
            title,
            description,
            technologies,
            githubLink,
        } = req.body;

        if (!title || !description || !technologies || !req.file) {
            return res.status(400).json({
                success: false,
                message: "Please fill all required fields and upload an image."
            });
        }

        const imageData = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

        const uploadedImage = await cloudinary.uploader.upload(
            imageData,
            {
                folder: "portfolio/projects",
                resource_type: "image"
            }
        );

        const project = await Project.create({
            title,
            description,
            technologies: technologies.split(",").map(item => item.trim()).filter(Boolean),
            image: uploadedImage.secure_url,
            githubLink,

        });

        res.status(201).json({
            success: true,
            message: "Project added successfully!",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get All Projects
const getProjects = async (req, res) => {
    try {
        const projects = await Project.find().sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            total: projects.length,
            projects
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Update Project

const updateProject = async (req, res) => {
    try {
        const {
            title,
            description,
            technologies,
            githubLink
        } = req.body;

        const updateData = {};

        if (title !== undefined) {
            updateData.title = title;
        }

        if (description !== undefined) {
            updateData.description = description;
        }

        if (githubLink !== undefined) {
            updateData.githubLink = githubLink;
        }

        if (technologies !== undefined) {
            updateData.technologies = Array.isArray(technologies)
                ? technologies
                : technologies.split(",").map((tech) => tech.trim()).filter(Boolean);
        }

        //updatedproject details
        if (req.file) {
            const imageData = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

            const uploadResult = await cloudinary.uploader.upload(
                imageData,
                {
                    folder: "portfolio/projects",
                    resource_type: "image"
                }
            );

            updateData.image = uploadResult.secure_url;
        }

        const project = await Project.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Project updated successfully!",
            project
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// Delete Project
const deleteProject = async (req, res) => {
    try {
        const project = await Project.findByIdAndDelete(
            req.params.id
        );

        if (!project) {
            return res.status(404).json({
                success: false,
                message: "Project not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Project deleted successfully!"
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = {
    addProject,
    getProjects,
    updateProject,
    deleteProject
};
