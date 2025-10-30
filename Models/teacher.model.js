const mongoose = require("mongoose")

const db = mongoose.connection.useDb("InformationDB");

const teachersSchema = new mongoose.Schema({
    tchrName : String,
    tchrAge:Number,
    tchrGender:String,
    tchrGrade:Number,
    tchrAddress:String
})

const teacherModel= db.model("teacher",teachersSchema);

module.exports=teacherModel;

