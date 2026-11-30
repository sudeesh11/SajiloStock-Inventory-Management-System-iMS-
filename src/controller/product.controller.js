import productModel from "../models/product.model.js";
import categoryModel from "../models/category.model.js";

export async function createProduct(req, res) {

    //frontend send data to server
    const data = req.body;

    if (!data.name || !data.category || !data.quantity || !data.price) {
        return res.status(400).json({ message: "Every fields are required" });
    }
    const categoryId = data.category;

    const category = await categoryModel.findById(categoryId);

    if (!category) {
        return res.status(404).json({ message: "Category not found" });
    }

    //business logic
    const updatedName = `SajiloStock: ${data.name}`;

    //save data
    const Product = await productModel.create({
        name: updatedName,
        description: data.description,
        category: categoryId,
        quantity: data.quantity,
        price: data.price
    })

    if (!Product) {
        return res.status(500).json({ message: "Internal server error" })
    }

    return res.status(201).json({
        message: "Product created successfully",
        data: Product
    })
}

export async function getProducts(req, res) {
    console.log("Request data:, req.query");// {page:1, perPage:10}
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 10;
    console.log("Page: ", page, " and perPage: ", perPage);

    //offset calculate
    const offset = (page - 1) * perPage;

    const Product = await productModel.find().skip(offset).limit(perPage).sort({ createdAt: -1 }).populate("category", "name"); //typeof offset and perPage must be number

    const totalProducts = await productModel.countDocuments();

    const totalPages = Math.ceil(totalProducts / perPage);

    console.log("Request ID:", req["request-id"]);
    return res.status(200).json({
        message: "Product fetched successfully",
        data: Product,
        pagination: {
            totalProducts,
            totalPages,
            currentPage: page,
            perPage
        }
    })
}

export async function getOneProduct(req, res) {
    const Product = await productModel.findById(req.params.id).populate("category", "name");

    if (!Product) {
        return res.status(404).json({ message: "Product not found" })
    }

    return res.status(200).json({
        message: "Product fetched successfully",
        data: Product
    })
}

export async function updateProduct(req, res) {
    const data = req.body;
    const productId = req.params;

    if (data.category) {
        const category = await categoryModel.findById(data.category);

        if (!category) {
            return res.status(404).json({
                message: "Category not found"
            })
        }
    }
    const Product = await productModel.findByIdAndUpdate(productId.id, {
        name: data.name,
        description: data.description,
        category: data.category,
        quantity: data.quantity,
        price: data.price
    }, {
        returnDocument: "after"
    })

    if (!Product) {
        return res.status(404).json({ message: "Product not found" })
    }

    return res.status(200).json({
        message: "Product updated successfully",
        data: Product
    })
}

export async function deleteProduct(req, res) {
    const productId = req.params;

    const Product = await productModel.findByIdAndDelete(productId.id)

    if (!Product) {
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