const express = require("express");
const cors = require("cors"); // tambahkan ini

const sequelize = require("./config/database");
const attendanceRoutes = require("./route/attendance.route");

const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
  })
);
app.use(express.json());
app.use(attendanceRoutes);

sequelize.sync().then(() => {
  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
});