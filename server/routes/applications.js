
const express = require("express");
const router = express.Router();

const Application = require("../models/Application");

// GET all applications + search + filter
router.get("/", async (req, res) => {
  try {
    const { status, search } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { companyName: { $regex: search, $options: "i" } },
        { jobTitle: { $regex: search, $options: "i" } }
      ];
    }

    const applications = await Application.find(filter)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET dashboard statistics
router.get("/stats", async (req, res) => {
  try {
    const applications = await Application.find();

    const stats = {
      total: applications.length,
      applied: applications.filter(app => app.status === "Applied").length,
      underReview: applications.filter(app => app.status === "Under Review").length,
      interviews: applications.filter(app => app.status === "Interview").length,
      offers: applications.filter(app => app.status === "Offer").length,
      rejected: applications.filter(app => app.status === "Rejected").length
    };

    res.status(200).json({
      success: true,
      data: stats
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// GET one application by ID
router.get("/:id", async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      data: application
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid application ID"
    });
  }
});

// CREATE an application
router.post("/", async (req, res) => {
  try {
    const application = await Application.create(req.body);

    res.status(201).json({
      success: true,
      message: "Application created successfully",
      data: application
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// UPDATE an application
router.put("/:id", async (req, res) => {
  try {
    const application = await Application.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Application updated successfully",
      data: application
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

// DELETE an application
router.delete("/:id", async (req, res) => {
  try {
    const application = await Application.findByIdAndDelete(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Application deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: "Invalid application ID"
    });
  }
});

module.exports = router;
