import mongoose from "mongoose";

const connectDB = async () =>{
    try {
        const connectInstance = await mongoose.connect(process.env.MONGODB_URI);
        console.log("database connected ...")
    } catch (error) {
        console.log("database connection error \n", error? error.message : error);
    }
}

export default connectDB