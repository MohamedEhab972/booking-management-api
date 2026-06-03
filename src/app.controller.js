import express from "express";
import { connectDB } from "./database/connection.js";
import authRouter from "./modules/auth/auth.controller.js";
import bookingRouter from "./modules/booking/booking.controller.js";
import { globalErrorHandler } from "./utils/ApiError.js";
import { env } from "../config/env.service.js";

export const bootstrap = () => {
  const app = express();
  app.use(express.json());
  connectDB();
  app.use("/auth", authRouter);
  app.use("/api/bookings", bookingRouter);
  app.use(globalErrorHandler);
  app.listen(env.PORT, () => {
    console.log(`Server is running on port ${env.PORT}`);
  });
};
