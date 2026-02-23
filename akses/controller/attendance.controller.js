const attendanceService = require("../service/attadance");
const Attendance = require("../models/attendance");
const Employee = require("../models/employee");
const { Op } = require("sequelize");
exports.postAttendance = async (req, res) => {
 try {
    const { employee_id, type } = req.body;

    const result = await attendanceService.handleAttendance(
      employee_id,
      type
    );

    let message = "Success";

    if (type === "IN" && result.isLate === true) {
      message = "Success - Terlambat";
    }

    res.json({ message });

  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

exports.getReport = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const whereCondition = {};

    if (startDate && endDate) {
      whereCondition.date = {
        [Op.between]: [startDate, endDate],
      };
    }

    const data = await Attendance.findAll({
      where: whereCondition,
      attributes: ["employee_id", "date", "time_in", "time_out"],
      include: [
        {
          model: Employee,
          attributes: ["name", "email"],
        },
      ],
      order: [["date", "ASC"]],
    });

    res.json(data);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Gagal mengambil report" });
  }
};