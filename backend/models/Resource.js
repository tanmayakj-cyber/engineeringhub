const mongoose = require("mongoose");

const resourceSchema = new mongoose.Schema({

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        required: true
    },

    subject: {
        type: String,
        required: true
    },

    semester: {
        type: String,
        required: true
    },

    tags: {
        type: [String],
        default: []
    },

    quality: {
        type: String,
        default: "average"
    },

    fileUrl: {
        type: String,
        required: true
    },

    uploadedBy: {
        type: String
    }

}, { timestamps: true });

module.exports = mongoose.model("Resource", resourceSchema);