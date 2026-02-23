const Attendance = require("../models/attendance");
const dayjs = require("dayjs");


  const LATE_LIMIT = "09:15:00";

const handleAttendance = async (employee_id, type) => {
  const today = dayjs().format("YYYY-MM-DD");
  const now = dayjs().format("HH:mm:ss");

  const record = await Attendance.findOne({
    where: { employee_id, date: today }
  });

  if (type === "IN") {
    if (record && record.time_in) {
      throw new Error("Already checked in today");
    }

    const isLate = now > LATE_LIMIT;

    const data = {
      employee_id,
      date: today,
      time_in: now
    };

    let result;

    if (!record) {
      result = await Attendance.create(data);
    } else {
      record.time_in = now;
      result = await record.save();
    }
console.log(isLate);

    return { result, isLate };
  }

  if (type === "OUT") {
    if (!record || !record.time_in) {
      throw new Error("Cannot checkout before checkin");
    }

    if (record.time_out) {
      throw new Error("Already checked out today");
    }

    record.time_out = now;
    await record.save();

    return { isLate: false };
  }

  throw new Error("Invalid attendance type");
};

module.exports = { handleAttendance };

