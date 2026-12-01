
// controller --> two argument(request,response)
// middleware --> three argument(request, response, next)

// //controller and middleware

// -userle afno header token poathaucha
// -token lai decrypt garne
// -payload lai verify garne (check if existing user or not)
// -user valid bhaye next() jane natra najane

import jwt from "jsonwebtoken";
import { Env } from "../config/env.config.js";
import userModel from "../models/user.model.js";

// Authorization: Bearer <token>
export async function authMiddleware(req, res, next) {

    const bearerToken = req.headers.authorization;

    if (!bearerToken) {
        return res.status(401).json({ message: "Autherization token is required" });
    }

    const [scheme, token] = bearerToken.split(" "); // array destructuring

    if (scheme !== "Bearer" || !token) {
        return res.status(401).json({ message: "Invalid authorization format" });
    }

    const decodedPayload = jwt.verify(token, Env.jwtSecretKey);

    const user = await userModel.findById(decodedPayload._id);

    if (!user) {
        return res.status(401).json({ message: "Unauthorized, user not found" });
    }

    //attach user to req.user
    req.user = {
        _id: user._id,
        email: user.email,
        role: user.role
    }    // not attachibg password for better security

    next();
}

