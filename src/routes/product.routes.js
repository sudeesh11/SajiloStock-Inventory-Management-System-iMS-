import { Router } from "express";
import { createProduct, deleteProduct, getOneProduct, getProducts, updateProduct } from "../controller/product.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const productRoutes = Router();
productRoutes.use(authMiddleware)

productRoutes.post("/", createProduct);
productRoutes.get("/", getProducts);
productRoutes.get("/:id", getOneProduct);
productRoutes.patch("/:id", updateProduct);
productRoutes.delete("/:id", deleteProduct);

export default productRoutes;
