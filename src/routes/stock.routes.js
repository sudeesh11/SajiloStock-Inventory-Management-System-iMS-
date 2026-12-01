import { Router } from "express";
import { stockIn, stockOut } from "../controller/stock.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const stockRoutes = Router();

stockRoutes.post("/in", authMiddleware, stockIn);
stockRoutes.post("/out", authMiddleware, stockOut);

export default stockRoutes;