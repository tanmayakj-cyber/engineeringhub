const Resource = require("../models/Resource");
const validateResourceQuality = require("../utils/validation");

// CREATE RESOURCE
const createResource = async (req, res) => {

    try {

        const {
            title,
            description,
            subject,
            semester,
            uploadedBy,
            tags
        } = req.body;

        // CONVERT TAGS STRING TO ARRAY
        const tagArray = tags
            ? tags.split(",")
            : [];

        // SMART VALIDATION
        const quality = validateResourceQuality(
            title,
            description,
            tagArray
        );

        const resource = await Resource.create({

            title,
            description,
            subject,
            semester,
            uploadedBy,

            tags: tagArray,

            quality,

            fileUrl: req.file.path
        });

        res.status(201).json({

            message: "Resource Added Successfully",

            quality,

            resource
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });
    }
};


// GET ALL RESOURCES
const getResources = async (req, res) => {

    try {

        const resources = await Resource.find();

        res.status(200).json(resources);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};


// DELETE RESOURCE
const deleteResource = async (req, res) => {

    try {

        await Resource.findByIdAndDelete(req.params.id);

        res.status(200).json({
            message: "Resource Deleted"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    createResource,
    getResources,
    deleteResource
};