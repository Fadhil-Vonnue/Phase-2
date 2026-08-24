import { Router } from "express";
import * as controller from "../repository/categories.repository.js";
import { authenticate } from "../middleware/auth.js";

export const categoryRouter = Router();
categoryRouter.use(authenticate);
categoryRouter.post("/create", controller.postCategoryHandler);
