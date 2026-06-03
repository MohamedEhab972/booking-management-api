import { generateHash, comparePassword } from "../../utils/Hash.js";
import { generateToken } from "../../utils/token.js";
import { userModel } from "../../database/models/User.model.js";
import {
  BadRequestException,
  NotFoundException,
  UnauthorizedException,
} from "../../utils/ApiError.js";

export const Register = async (data) => {
  const { password, email, fullName } = data;
  if (!password || !email || !fullName) {
    BadRequestException({ message: "fullName, email and password are required" });
  }

  const existUser = await userModel.findOne({ email });
  if (existUser) {
    BadRequestException({ message: "User already exists" });
  }

  const hashedPassword = await generateHash(password);
  const user = await userModel.create({ fullName, email, password: hashedPassword });
  return { message: "user created successfully", data: user };
};

export const loginUser = async (data) => {
  const { email, password } = data;
  const user = await userModel.findOne({ email });
  if (!user) {
    NotFoundException({ message: "User not found" });
  }
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    UnauthorizedException({ message: "Invalid credentials" });
  }
  const token = generateToken(user);
  return { message: "Login success", token };
};
