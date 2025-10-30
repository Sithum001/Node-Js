const mongoose =require('mongoose')

const db = mongoose.connection.useDb("InformationDB");

const studentSchema = new mongoose.Schema({
    stuName : String,
    stuAge:Number,
    stuGender:String,
    stuGrade:Number,
    stuAddress:String
    
})

const studentModel = db.model("student",studentSchema)

module.exports =studentModel;
