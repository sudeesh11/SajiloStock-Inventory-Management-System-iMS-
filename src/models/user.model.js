import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    }, password: {
        type: String,
        required: true
    }, fullName: {
        type: String,
        required: true
    }, role: {
        type: String,
        default: "user",
        enum: ["user", "admin", "super-admin"]
    }
}, { timestamps: true })

const userModel = mongoose.model("User", userSchema);
export default userModel;
