import { Router } from "express";
import { createCategory, deleteCategory, getCategory, getOneCategory, updateCategory } from "../controller/category.controller.js";

const categoryRoutes = Router();

categoryRoutes.post("/", createCategory);
categoryRoutes.get("/", getCategory);
categoryRoutes.get("/:id", getOneCategory);
categoryRoutes.patch("/:id", updateCategory);
categoryRoutes.delete("/:id", deleteCategory);

export default categoryRoutes;
