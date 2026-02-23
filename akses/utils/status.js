function getAttendanceStatus(timeIn, timeOut) {
  const LATE_LIMIT = "09:15:00";

  if (!timeIn) return "Tidak Hadir";
  if (!timeOut) return "Tidak Lengkap";
  if (timeIn > LATE_LIMIT) return "Terlambat";

  return "Hadir";
}

module.exports = getAttendanceStatus;