const Application = require("../models/Application");
const Student = require("../models/Student");
const PlacementDrive = require("../models/PlacementDrive");

// APPLY FOR DRIVE
exports.applyForDrive = async (req, res) => {
  try {
    const { studentId, driveId } = req.body;

    // 1️⃣ Fetch student & drive
    const student = await Student.findById(studentId);
    const drive = await PlacementDrive.findById(driveId);

    if (!student || !drive) {
      return res.status(404).json({ message: "Student or Drive not found" });
    }

    // 2️⃣ Check already applied
    const alreadyApplied = await Application.findOne({
      student: studentId,
      drive: driveId,
    });

    if (alreadyApplied) {
      return res.status(400).json({ message: "Already applied for this drive" });
    }

    // 3️⃣ Eligibility check
    if (!drive.eligibleBranches.includes(student.branch)) {
      return res.status(400).json({
        message: "Student branch not eligible",
      });
    }

    if (student.cgpa < drive.minCGPA) {
      return res.status(400).json({
        message: "CGPA does not meet eligibility criteria",
      });
    }

    // 4️⃣ Apply
    const application = await Application.create({
      student: studentId,
      drive: driveId,
    });

    res.status(201).json({
      message: "Applied successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL APPLICATIONS
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find()
      .populate("student")
      .populate({
        path: "drive",
        populate: { path: "company" },
      });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};



// UPDATE APPLICATION STATUS (ADMIN)
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const validStatus = ["Applied", "Shortlisted", "Rejected", "Placed"];

    if (!validStatus.includes(status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
      .populate("student")
      .populate({
        path: "drive",
        populate: { path: "company" },
      });

    if (!application) {
      return res.status(404).json({ message: "Application not found" });
    }

    res.json({
      message: "Status updated successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
