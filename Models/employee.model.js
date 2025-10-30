const mongoose = require("mongoose");

const db = mongoose.connection.useDb("InformationDB")

const employeeschema = new mongoose.Schema({
    empName : String,
    empAge:Number,
    empGender:String,
    empAddress:String
})

const employee = db.model("employee",employeeschema)

module.exports = employee;