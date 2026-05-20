const express = require("express");

const protect = require("../middleware/authMiddleware");

const {
    createResource,
    getResources,
    deleteResource
} = require("../controllers/resourceController");

const upload = require("../middleware/uploadMiddleware");

const router = express.Router();


// CREATE RESOURCE WITH FILE
router.post("/", protect, upload.single("file"), createResource);


// GET ALL RESOURCES
router.get("/", getResources);


// DELETE RESOURCE
router.delete("/:id", protect, deleteResource);

module.exports = router;