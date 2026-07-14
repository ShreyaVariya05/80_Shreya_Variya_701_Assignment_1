const attendance = require("./index");

console.log("Attendance Percentage:", attendance.getPercentage(45, 50) + "%");

console.log("Classes Needed for 75%:", attendance.classesNeeded(45, 50, 75));

console.log("Classes Can Miss:", attendance.classesCanMiss(45, 50, 75));
