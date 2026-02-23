const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");
const Employee = require("./employee");

const Attendance = sequelize.define("Attendance", {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  employee_id: { type: DataTypes.INTEGER, allowNull: false },
  date: { type: DataTypes.DATEONLY, allowNull: false },
  time_in: { type: DataTypes.TIME },
  time_out: { type: DataTypes.TIME },
}, {
  tableName: "attendance",
  timestamps: false,
  indexes: [
    {
      unique: true,
      fields: ["employee_id", "date"],
    },
  ],
});

Attendance.belongsTo(Employee, { foreignKey: "employee_id" });

module.exports = Attendance;