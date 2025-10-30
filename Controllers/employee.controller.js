const employeeModel = require("../Models/employee.model");

exports.addData=async(req,res)=>{
    const data = req.body;
    try {
       const employee = employeeModel(data);
       await  employee.save();
        res.json({
            Message:"",
            EmployeId:employee._id
        })
    } catch (error) {
        res.json({
            Error:error
        })
    }
}

exports.getData= async(req,res)=>{
    try {
     const employee =await employeeModel.find();
     res.json({
        Message:"",
        Employee:employee
     })
        
    } catch (error) {
        res.json({
            Error:error
        })
    }
}

exports.byId =async(req,res)=>{
    const data= req.body.id;
    const employee = await employeeModel.findById();
    res.json({
        Message:"",
        Employee:employee

    })
    try {
        
    } catch (error) {
        res.json({
            Error:error
        })
    }
}