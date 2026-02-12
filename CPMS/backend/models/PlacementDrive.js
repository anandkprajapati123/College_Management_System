const mongoose = require("mongoose");

const placementDriveSchema = new mongoose.Schema(
  {
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    eligibleBranches: [
      {
        type: String,
      },
    ],
    minCGPA: {
      type: Number,
      required: true,
    },
    batch: {
      type: Number,
      required: true,
    },
    lastDate: {
      type: Date,
      required: true,
    },
    status: {
      type: String,
      enum: ["active", "closed"],
      default: "active",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("PlacementDrive", placementDriveSchema);
