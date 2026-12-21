
const Message = require("../models/Message");

// Get all contact messages
const getMessages = async (req, res) => {
    try {
        const messages = await Message.find()
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            total: messages.length,
            messages
        });

    } catch (error) {
        console.error("Get Messages Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to fetch messages."
        });
    }
};

// Mark message as read
const markMessageAsRead = async (req, res) => {
    try {
        const { id } = req.params;

        const updatedMessage = await Message.findByIdAndUpdate(
            id,
            { isRead: true },
            { new: true, runValidators: true }
        );

        if (!updatedMessage) {
            return res.status(404).json({
                success: false,
                message: "Message not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Message marked as read.",
            data: updatedMessage
        });

    } catch (error) {
        console.error("Mark Read Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to update message."
        });
    }
};

// Delete a contact message
const deleteMessage = async (req, res) => {
    try {
        const { id } = req.params;

        const deletedMessage = await Message.findByIdAndDelete(id);

        if (!deletedMessage) {
            return res.status(404).json({
                success: false,
                message: "Message not found."
            });
        }

        res.status(200).json({
            success: true,
            message: "Message deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Message Error:", error.message);

        res.status(500).json({
            success: false,
            message: "Unable to delete message."
        });
    }
};

module.exports = {
    getMessages,
    markMessageAsRead,
    deleteMessage
};
