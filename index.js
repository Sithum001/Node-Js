require("dotenv").config();
const express= require('express');
const db = require('./Config/db');
//const studentController = require("./Controllers/student.controller");
const teacherContoller = require("./Controllers/teacher.controller");
const studentRoutes = require("./Routes/student.routes");


db();

 server =express();
 server.use(express.json())

 const PORT =process.env.PORT;
 server.get("/api",(req,res)=>{
    res.json({
            message:"This is my First Api",
            status:"Success"
    });
 });


 server.use("/api/student",studentRoutes)
 /*server.post("/api/student/add",studentController.addStudent)

 server.get("/api/student/fetch",studentController.getAllData)

 server.get("/api/student/fetchById",studentController.findsById)

 sever .post("/api/teacher/add",teacherContoller.addTeacher)

 sever.get("/api/teacher/getData",teacherContoller.getAllData)

 sever.get("/api/teacher/getById",teacherContoller.byId)

 */

 server.listen(PORT,()=>{
    console.log(`sever is running on  the Port ${PORT}`);
 })

