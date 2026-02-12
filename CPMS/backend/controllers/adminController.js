const Student = require("../models/Student");
const PlacementDrive = require("../models/PlacementDrive");
const Application = require("../models/Application");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const totalDrives = await PlacementDrive.countDocuments();
    const totalApplications = await Application.countDocuments();
    const placedStudents = await Application.countDocuments({
      status: "Placed",
    });

    res.json({
      totalStudents,
      totalDrives,
      totalApplications,
      placedStudents,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
