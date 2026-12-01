import userModel from "../models/user.model.js";

export function authorizeRoles(...allowedRoles) {
    return (req, res, next) => {

        if (!req.user) {
            return res.status(401).json({ message: "Unauthorized, user not found" });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: "Forbidden, no required permissions" })
        }

        next()
    }
}

