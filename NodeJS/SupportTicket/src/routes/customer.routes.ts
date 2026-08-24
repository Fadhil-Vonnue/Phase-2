import { Router } from "express";

import * as controller from "../repository/customer.repository.js";
import { authenticate } from "../middleware/auth.js";
export const customerRouter = Router();

customerRouter.post("/create", controller.postCustomerHandler);
