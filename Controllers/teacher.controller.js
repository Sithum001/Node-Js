
const teachersModel = require("../Models/teacher.model");

 exports.addTeacher = async(req,res)=>{

    const data= req.body;
    try {
        const teaher =teachersModel(data);
        await teacher.save();

        res.json({
            Message:"teacher added sucessfully",
            TeacherId:teacher._id
        })

    } catch (error) {
        res.json({
            Error:error
        })
    }
 }

 exports.getAllData = async(req,res)=>{

    try {
        const teacher = await teachersModel.find();
        res.json({
            Message:"data fetch successfully",
            Teachers:teacher
        })
      
        
    } catch (error) {
        res.json({
            Error:error
        })
    }
 }

 exports.byId = async(req,res)=>{
         const data = req.param.id;
    try {
        const teacherById = await teachersModel.findById();
        res.json({
            Message:"Retrive data by Id",
            Teachers:teacherById
        })
    } catch (error) {
        res.json({
            Error:error
        })
    }
 }