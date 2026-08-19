import { Router } from "express";

import * as controller from "./customer.repository.js";
import { authenticate } from "./middleware/auth.js";
export const customerRouter = Router();

customerRouter.post("/create", controller.postCustomerHandler);
