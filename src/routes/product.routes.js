import { Router } from "express";
import { createProduct, deleteProduct, getProducts, updateProduct } from "../controller/product.controller.js";

const productRoutes = Router();

productRoutes.post("/", createProduct);
productRoutes.get("/", getProducts);
productRoutes.patch("/:id", updateProduct);
productRoutes.delete("/:id", deleteProduct)

export default productRoutes;
