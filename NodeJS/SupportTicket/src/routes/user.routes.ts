import { Router } from "express";
import { authenticate } from "../middleware/auth.js";
import * as controller from "../repository/user.repository.js";

export const userRouter = Router();
userRouter.use(authenticate);
userRouter.post("/register", controller.createUserHandler);
