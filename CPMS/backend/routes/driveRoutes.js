const express = require("express");
const router = express.Router();
const {
  createDrive,
  getDrives,
} = require("../controllers/driveController");

router.post("/", createDrive);
router.get("/", getDrives);

module.exports = router;
