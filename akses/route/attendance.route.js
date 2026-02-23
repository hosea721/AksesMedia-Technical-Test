const express = require("express");
const router = express.Router();
const controller = require("../controller/attendance.controller");

router.post("/attendance", controller.postAttendance);
router.get("/attendance/report", controller.getReport);

module.exports = router;