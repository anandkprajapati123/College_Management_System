const express = require("express");
const router = express.Router();

const {
  applyForDrive,
  getApplications,
  updateApplicationStatus,
} = require("../controllers/applicationController");

router.post("/apply", applyForDrive);
router.get("/", getApplications);
router.put("/:id/status", updateApplicationStatus);

module.exports = router;
