// user create
// -- user bata email psw fullname ligne 
// -- validate garne 
// -- email duplication check db ma
// -- password lai hash garne
// -- db ma save garne
// -- user created successfully

import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import userModel from "../models/user.model.js"
import { Env } from "../config/env.config.js"

export async function createUser(req, res) {
    const { email, password, fullName, role } = req.body;

    if (!email || !fullName || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const regexExpression = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/; // email: sudeeshacharya@gmail.com
    if (regexExpression.test(email) === false) {
        return res.status(400).json({ message: "Invalid email format" })
    }

    const existingUser = await userModel.findOne({ email: email })
    if (existingUser) {
        return res.status(400).json({ message: "User already exists, please try again with another email" })
    }

    // const salt = await bcrypt.genSalt(10);
    // const hash = bcrypt.hashSync(password, salt)
    const hashedPassword = bcrypt.hashSync(password, 10);
    const user = await userModel.create({
        email: email,
        fullName: fullName,
        password: hashedPassword,
        role: role
    })

    if (!user) {
        return res.status(500).json({ message: "Internal server error" })
    }

    return res.status(201).json({ message: "User created successfully" })
}


// login feature
// -- user bata email,password line
// -- validate garne
// -- email already exists or not check
// -- password hash garera db snga match garne
// -- mero credintial ko jwt token(encrypted method) generate
// -- match bhaye login successful vanera pathaune, error response

export async function loginUser(req, res) {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const user = await userModel.findOne({ email: email });
    if (!user) {
        return res.status(404).json({ message: "User not found, please register first" });
    }

    const isPasswordMatch = bcrypt.compareSync(password, user.password);
    if (!isPasswordMatch) {
        return res.status(401).json({ message: "Invalid password, please try again" });
    }


    const payload = {
        _id: user._id,
        email: user.email,
        fullName: user.fullName,
        role: user.role
    }
    const token = jwt.sign(payload, Env.jwtSecretKey, { expiresIn: "3d" });

    return res.status(200).json({
        message: "Login successful",
        accessToken: token
    })
}
