import productModel from "../models/product.model.js";
import stockModel from "../models/stock.model.js";
import mongoose from "mongoose";

export async function stockIn(req, res) {
    const { productId, quantity } = req.body;

    if (!productId) {
        return res.status(400).json({ message: "Product ID is required" })
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({ message: "Quantity must be positive integer" })
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    const product = await productModel.findById(productId).session(session);

    if (!product) {
        await session.abortTransaction();
        await session.endSession();
        return res.status(404).json({ message: "Product not found" })
    }

    const updatedQuantity = product.quantity + quantity;

    product.quantity = updatedQuantity;
    await product.save({ session });

    const [Stock] = await stockModel.create([{
        product: product._id,
        type: "STOCK_IN",
        quantity: quantity,
        createdBy: req.user._id
    }], { session });


    if (!Stock) {
        await session.abortTransaction();
        await session.endSession();
        return res.status(500).json({ message: "Internal server error" })
    }

    await session.commitTransaction();
    await session.endSession();

    return res.status(201).json({
        message: "Stock added successfully",
        data: Stock
    })
}


export async function stockOut(req, res) {
    const { productId, quantity } = req.body;

    if (!productId) {
        return res.status(400).json({ message: "Product ID is required" })
    }

    if (!Number.isInteger(quantity) || quantity <= 0) {
        return res.status(400).json({ message: "Quantity must be positive integer" })
    }

    const session = await mongoose.startSession();
    session.startTransaction();

    const product = await productModel.findById(productId).session(session);

    if (!product) {
        await session.abortTransaction();
        await session.endSession();
        return res.status(404).json({ message: "Product not found" })
    }

    if (product.quantity < quantity) {
        await session.abortTransaction();
        await session.endSession();
        return res.status(400).json({ message: "Not enough stock quantity available" })
    }
    const updatedQuantity = product.quantity - quantity;

    product.quantity = updatedQuantity;
    await product.save({ session });

    const [Stock] = await stockModel.create([{
        product: product._id,
        type: "STOCK_OUT",
        quantity: quantity,
        createdBy: req.user._id
    }], { session })

    if (!Stock) {
        await session.abortTransaction();
        await session.endSession();
        return res.status(500).json({ message: "Internal server error" })
    }

    await session.commitTransaction();
    await session.endSession();
    return res.status(201).json({
        message: "Stock deducted successfully",
        data: Stock
    })
}