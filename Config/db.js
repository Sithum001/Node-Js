const mongoose = require("mongoose")

URI = process.env.MONGO_URI;

const connectDb = async()=>{
    try {
        await mongoose.connect(URI);
        console.log("MongoDB connected successfuly");
    } catch (error) {
        console.log(error);
    }
}

module.exports=connectDb;