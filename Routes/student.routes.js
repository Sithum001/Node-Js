const express =require("express");
const studentController = require("../Controllers/student.controller");

const router =express.Router()
router.get("/all",studentController.getStudent)
router.post("/add",studentController.addStudent)
router.delete("/delete/:id",studentController.deleteStudent)
router.patch("/update/:id",studentController.updateStudent)
module.exports =router;




