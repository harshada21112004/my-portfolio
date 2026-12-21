
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            required: true,
            trim: true
        },
        technologies: {
            type: [String],
            required: true
        },
        image: {
            type: String,
            required: true
        },
        githubLink: {
            type: String,
            default: ""
        },

    },
    { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema);
