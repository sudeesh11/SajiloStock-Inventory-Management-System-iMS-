import mongoose from "mongoose";

const stockSchema = new mongoose.Schema({
    product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product",
        required: true
    },
    type: {
        type: String,
        required: true,
        enum: ["STOCK_IN", "STOCK_OUT"]
    },
    quantity: {
        type: Number,
        min: 1,
        required: true
    },
    createdBy:
    {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }
}, {
    timestamps: true
})

const stockModel = mongoose.model("Stock", stockSchema);
export default stockModel;
