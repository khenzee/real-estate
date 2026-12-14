import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name:{
            type: String,
            required: true,
            trim: true
        },
        email :{
            type: String,
            required: true,
            trim: true,
            unique: true
        },
        password: {
            type: String,
            required: true,
            unique: true,
            select: false,
            min: 6
        },
        role: {
            type: String,
            enum: ["admin", "agent"],
        },
        phone: {
            type: String,
        },
        profileImage: {
            type: String
        },
        isActive: {
            type: Boolean
        }
    },
    {
        timestamps: true
    }
)

const User =mongoose.model("User", userSchema)
export default User