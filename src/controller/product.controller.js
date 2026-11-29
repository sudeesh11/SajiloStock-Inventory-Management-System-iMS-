import productModel from "../models/product.model.js";

export async function createProduct(req, res) {

    //frontend send data to server
    const data = req.body;

    if (!data.name || !data.category || !data.quantity || !data.price) {
        return res.status(400).json({ message: "Every fields are required" });
    }

    //business logic
    const updatedName = `SajiloStock: ${data.name}`;

    //save data
    const product = await productModel.create({
        name: updatedName,
        description: data.description,
        category: data.category,
        quantity: data.quantity,
        price: data.price
    })

    if (!product) {
        return res.status(500).json({ message: "Internal server error" })
    }

    return res.status(201).json({
        message: "Product created successfully",
        data: product
    })
}

export async function getProducts(req, res) {
    console.log("Request data:, req.query");// {page:1, perPage:10}
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 10;
    console.log("Page: ", page, " and perPage: ", perPage);

    //offset calculate
    const offset = (page - 1) * perPage;

    const product = await productModel.find().skip(offset).limit(perPage).sort({ createdAt: -1 }); //typeof offset and perPage must be number

    const totalProducts = await productModel.countDocuments();

    const totalPages = Math.ceil(totalProducts / perPage);

    console.log("Request ID:", req["request-id"]);
    return res.status(200).json({
        message: "Product fetched successfully",
        data: product,
        pagination: {
            totalProducts,
            totalPages,
            currentPage: page,
            perPage
        }
    })
}

// async function getOneProduct(req, res) {
//     const product = await productModel.find({
//         productId
//     })

// }

export async function updateProduct(req, res) {
    const data = req.body;
    const productId = req.params;

    const product = await productModel.findByIdAndUpdate(productId.id, {
        name: data.name,
        description: data.description,
        category: data.category,
        quantity: data.quantity,
        price: data.price
    }, {
        returnDocument: "after"
    })

    if (!product) {
        return res.status(404).json({ message: "Product not found" })
    }

    return res.status(200).json({
        message: "Product fetched successfully",
        data: product
    })
}

export async function deleteProduct(req, res) {
    const productId = req.params;

    const product = await productModel.findByIdAndDelete(productId.id)

    if (!product) {
        return res.status(404).json({ message: "Product not found" })
    }

    return res.status(200).json({
        message: "Product deleted successfully"
    })
}
/*
//populate garne

export async function getMyTodos(req, res) {
    const todo = await todoModel.find({ userId: req.user._id }).populate("userId");
    console.log("Request ID:", req["request-id"]);
    return res.status(200).json({
        message: "Todo fetched successfully",
        data: todo
    })
}
*/