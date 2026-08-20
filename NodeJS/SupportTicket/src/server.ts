import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "./prisma_ticketSupport.js";
import * as ticketService from "./ticket.repository.js";
import * as customerService from "./customer.repository.js";

export const app = express();
import { ticketRouter } from "./ticket.routes.js";
import { userRouter } from "./user.routes.js";
import { customerRouter } from "./customer.routes.js";
import { categoryRouter } from "./categories.routes.js";
app.use(express.json());

export async function loginUserHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        const user = req.user;
        if (
            data &&
            "email" in data &&
            data.email !== undefined &&
            "password" in data &&
            data.password !== undefined &&
            "role" in data &&
            data.role !== undefined
        ) {
            const result = await ticketModule.validateUser(data);
            res.status(result.status).send(result.send);
        } else {
            res.status(400).send("Bad Request");
        }
    } catch (err) {
        next(err);
    }
}

app.use("/tickets", ticketRouter);
app.use("/customers", customerRouter);
app.post("/login", loginUserHandler);
app.use("/user", userRouter);
app.use("/categories", categoryRouter);

app.use(onNotFound);
app.use(errorHandler);

function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    res.status(500).send(`${err}Bad Request`);
}
function onNotFound(req: Request, res: Response, next: NextFunction) {
    console.log(req.params, req.path, req.originalUrl);
    res.status(404).send("PAGE NOT FOUND");
}

if (process.env.NODE_ENV !== "test") {
    app.listen(8080);
}
