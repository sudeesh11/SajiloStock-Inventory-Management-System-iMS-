import mongoose from "mongoose";

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        unique: true
    },
    description: {
        type: String
    }
},
    {
        timestamps: true
    })

const categoryModel = mongoose.model("Category", categorySchema);
export default categoryModel;
