import jwt from "jsonwebtoken";
import { UserModel } from "../models/user.model.js";
import { AsyncHandler } from "../utils/AsyncHandler.js";
import ApiError from "../utils/ApiError.js";
const verifyJWT = AsyncHandler(async (req, res, next) => {
    const token = req.body?.accessToken || req.cookies?.accessToken || req.header("Authorization");
    if (!token) {
        return res.status(401).json({ message: "Unauthorized - No token provided" });
    }
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET);
    const user = await UserModel.findById(decodedToken.id).select("-password -refreshToken");
    if (!user) {
        throw new ApiError(401, "Unauthorised access");
    }
    req.user = user;
    next();
});
export { verifyJWT };