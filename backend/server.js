const express = require("express");
const cors = require("cors");

require("dotenv").config();

const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");
const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const projectRoutes = require("./routes/projectRoutes");
const app = express();

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://my-portfolio-five-brown-47.vercel.app"
    ]
}));

app.use(express.json({
    limit: "10kb"
}));
app.use("/api/contact", contactRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/projects", projectRoutes);

app.get("/", (req, res) => {
    res.send("Harshada Portfolio Backend is Running!");
});

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Backend API is working successfully!"
    });
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
};

startServer();