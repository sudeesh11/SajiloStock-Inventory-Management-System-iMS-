import { Router } from "express";
import { createProduct, deleteProduct, getOneProduct, getProducts, updateProduct } from "../controller/product.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";
import { authorizeRoles } from "../middleware/role.middleware.js";

const productRoutes = Router();
productRoutes.use(authMiddleware)

productRoutes.post("/", createProduct);
productRoutes.get("/", getProducts);
productRoutes.get("/:id", getOneProduct);
productRoutes.patch("/:id", updateProduct);
productRoutes.delete("/:id", authorizeRoles("admin"), deleteProduct);

export default productRoutes;
