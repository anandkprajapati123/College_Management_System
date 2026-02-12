const PlacementDrive = require("../models/PlacementDrive");

// Create Drive
exports.createDrive = async (req, res) => {
  try {
    const drive = await PlacementDrive.create(req.body);
    res.status(201).json(drive);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Get All Drives (with company populated)
exports.getDrives = async (req, res) => {
  try {
    const drives = await PlacementDrive.find().populate("company");
    res.json(drives);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
