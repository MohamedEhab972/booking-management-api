import jwt from "jsonwebtoken";
import { UnauthorizedException } from "../utils/ApiError.js";
import { env } from "../../config/env.service.js";

export const auth = (req, res, next) => {
  try {
    const { authorization } = req.headers;
    if (!authorization) {
      return UnauthorizedException({ message: "Unauthorized" });
    }
    const verifiedToken = jwt.verify(authorization, env.JWT_SECRET);
    req.user = verifiedToken;
    next();
  } catch (err) {
    next(err);
  }
};
