
const Message = require("../models/Message");

const createMessage = async (req, res) => {
    try {
        let { name, email, subject, message } = req.body;

        // Check required fields
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        // Remove unnecessary spaces
        name = name.trim();
        email = email.trim().toLowerCase();
        subject = subject.trim();
        message = message.trim();

        // Check empty values
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: "Fields cannot be empty."
            });
        }

        // Email validation
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid email address."
            });
        }

        // Length validation
        if (name.length > 100 || subject.length > 150 || message.length > 2000) {
            return res.status(400).json({
                success: false,
                message: "One or more fields exceed the allowed length."
            });
        }

        // Save message
        const newMessage = await Message.create({
            name,
            email,
            subject,
            message
        });

        return res.status(201).json({
            success: true,
            message: "Your message has been sent successfully!",
            data: {
                id: newMessage._id,
                name: newMessage.name,
                email: newMessage.email
            }
        });

    } catch (error) {
        console.error("Contact API Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Something went wrong. Please try again."
        });
    }
};

module.exports = { createMessage };
