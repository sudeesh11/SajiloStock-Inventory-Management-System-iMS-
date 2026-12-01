import { Router } from "express";
import { createUser, loginUser } from "../controller/user.controller.js";

const userRoutes = Router();

userRoutes.post("/register", createUser);
userRoutes.post("/login", loginUser);

export default userRoutes;