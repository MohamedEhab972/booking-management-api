import { Router } from "express";
import { loginUser, Register } from "./auth.service.js";
import { asyncHandler } from "../../utils/asyncHandler.js";

const router = Router();

router.post("/register", asyncHandler(async (req, res) => {
  const result = await Register(req.body);
  res.status(201).json(result);
}));

router.post("/login", asyncHandler(async (req, res) => {
  const result = await loginUser(req.body);
  res.status(200).json(result);
}));

export default router;
