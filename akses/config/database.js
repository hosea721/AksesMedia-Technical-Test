const { Sequelize } = require("sequelize");

const sequelize = new Sequelize("attendance_db", "postgres", "123", {
  host: "localhost",
  dialect: "postgres",
});

module.exports = sequelize;