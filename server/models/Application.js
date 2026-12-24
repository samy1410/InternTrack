const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    companyName: {
      type: String,
      required: true,
      trim: true
    },

    jobTitle: {
      type: String,
      required: true,
      trim: true
    },

    category: {
      type: String,
      default: "Other"
    },

    location: {
      type: String,
      default: ""
    },

    workMode: {
      type: String,
      enum: ["Remote", "Hybrid", "On-site"],
      default: "Remote"
    },

    applicationDate: {
      type: Date,
      default: Date.now
    },

    applicationLink: {
      type: String,
      default: ""
    },

    status: {
      type: String,
      enum: [
        "Applied",
        "Under Review",
        "Interview",
        "Offer",
        "Rejected",
        "Withdrawn"
      ],
      default: "Applied"
    },

    notes: {
      type: String,
      default: ""
    },

    interviewDate: {
      type: Date,
      default: null
    },

    followUpDate: {
      type: Date,
      default: null
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Application", applicationSchema);