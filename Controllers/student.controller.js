const studentModel = require("../Models/student.model")

exports.addStudent = async(req,res) =>{

    const data = req.body;
    try {
        const student = studentModel(data);
        await student.save();
        res.json({
            Message:"Student added successfully",
            StudentID:student._id
        })

    } catch (error) {
        res.json({
            Error:error
        })
    }
}

exports.getAllData =async(req,res)=>{
 
    try {
        const student=await studentModel.find();
        res.json({
            Message:"Fetch All data successfully",
            students:student
        })
    } catch (error) {
        res.json({
            Error:error
        })
    }
}

exports.findsById =async (req,res) => {
    const id=req.body.id;
    try {
        const student = await studentModel.findById(id);
        res.json({
            Message:"Fetch data by id",
            students:student
        })
    } catch (error) {
        res.json({
            Error:error
        })
    }
    
}

exports.getStudent = async (req,res) =>{
    try {
        const response = await studentModel.find();
        res.json({
            Data:response
        })
    } catch (error) {
        res.json({
            Error:error
        })
    }
}

exports.deleteStudent = async(req,res)=>{
    const data= req.params.id;
    try {
        const  result=await  studentModel.findByIdAndDelete(data)
        res.json({
            Data:result
        })

    } catch (error) {
        res.json({
            Error:error
        })
    }
}

exports.updateStudent =async(req,res)=>{
    const data=req.body;
    const id = req.params.id;
    try {
        const result =await studentModel.findByIdAndUpdate(id,data);
        res.json({
                Data:result
        })
    } catch (error) {
        res.json({
            Error:error
        })
    }
}

