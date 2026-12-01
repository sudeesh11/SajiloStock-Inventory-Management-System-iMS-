import categoryModel from "../models/category.model.js";
import productModel from "../models/product.model.js";

export async function createCategory(req, res) {
    // frontend send data to server
    const data = req.body;

    if (typeof data.name !== "string" || !data.name.trim()) {
        return res.status(400).json({ message: "Category name is required" });
    }

    //save data
    const Category = await categoryModel.create({
        name: data.name,
        description: data.description
    })

    if (!Category) {
        return res.status(500).json({ message: "Internal server error " })
    }

    return res.status(201).json({
        message: "Category created successfully",
        data: Category
    })
}

export async function getCategory(req, res) {
    console.log("Request data:", req.query); //{page:1, perPage:10}
    const page = Number(req.query.page) || 1;
    const perPage = Number(req.query.perPage) || 10;
    console.log("Page: ", page, " and perPage: ", perPage);

    //offset calculate
    const offset = (page - 1) * perPage;

    const Category = await categoryModel.find().skip(offset).limit(perPage).sort({ createdAt: -1 }); //typeof offset and perPage must be number

    const totalCategory = await categoryModel.countDocuments();

    const totalPages = Math.ceil(totalCategory / perPage);

    return res.status(200).json({
        message: "Category fetched successfully",
        data: Category,
        pagination: {
            totalCategory,
            totalPages,
            currentPage: page,
            perPage
        }
    })
}

export async function getOneCategory(req, res) {
    const Category = await categoryModel.findById(req.params.id);

    if (!Category) {
        return res.status(404).json({ message: "Category not found" })
    }
    return res.status(200).json({
        message: "Category fetched successfully",
        data: Category
    })
}

export async function updateCategory(req, res) {
    const data = req.body;
    const categoryId = req.params;

    const Category = await categoryModel.findByIdAndUpdate(categoryId.id, {
        name: data.name,
        description: data.description
    }, {
        returnDocument: "after"
    })

    if (!Category) {
        return res.status(404).json({ message: "Category not found" })
    }

    return res.status(200).json({
        message: "Category updated successfully",
        data: Category
    })
}

export async function deleteCategory(req, res) {
    const categoryId = req.params;
    const Category = await categoryModel.findById(categoryId.id)

    if (!Category) {
        return res.status(404).json({ message: "Category not found" })
    }
    const categoryproductNumber = await productModel.countDocuments({ category: categoryId.id })
    if (categoryproductNumber > 0) {
        return res.status(400).json({
            message: "Cannot delete category because products are associated with it"
        })
    }
    await categoryModel.findByIdAndDelete(categoryId.id)


    return res.status(200).json({
        message: "Category deleted successfylly"
    })
}

