import jwt from "jsonwebtoken";
import { env } from "../../config/env.service.js";

export const generateToken = (user) => {
  const token = jwt.sign({ id: user._id }, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRES_IN,
  });
  return token;
};
