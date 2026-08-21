import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "./prisma_ticketSupport.js";
import * as ticketService from "./ticket.repository.js";
import * as customerService from "./customer.repository.js";
import hpp from "hpp";
export const app = express();
import { ticketRouter } from "./ticket.routes.js";
import { userRouter } from "./user.routes.js";
import { customerRouter } from "./customer.routes.js";
import { categoryRouter } from "./categories.routes.js";
import qs from "qs";
import { ParsedQs } from "qs";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import cors from "cors";

const limiter = rateLimit({
    windowMs: 60 * 1000,
    max: 50,
    message: "Too many requests, please try again later.",
    standardHeaders: true,
    legacyHeaders: false,
});
const loginLimiter = rateLimit({
    windowMs: 60 * 1000,
    max: 5,
    message: "Too many requests, please try again later.",
    standardHeaders: true,
    legacyHeaders: false,
});
app.use(cors());
app.use(helmet());
declare global {
    namespace Express {
        interface Request {
            sanitizedQuery: ParsedQs;
        }
    }
}

app.use(express.json({ limit: "1kb" }), SizeerrorHandler);
app.use((req, res, next) => {
    const queryCopy = qs.parse(qs.stringify(req.query));
    const dummyReq = { query: queryCopy } as Request;

    hpp()(dummyReq, res, () => {
        req.sanitizedQuery = dummyReq.query;
        next();
    });
});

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

app.use("/tickets", limiter, ticketRouter);
app.use("/customers", limiter, customerRouter);
app.post("/login", loginLimiter, loginUserHandler);
app.use("/user", limiter, userRouter);
app.use("/categories", limiter, categoryRouter);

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
function SizeerrorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    res.status(413).send(`Request Body is too large`);
}
function onNotFound(req: Request, res: Response, next: NextFunction) {
    console.log(req.params, req.path, req.originalUrl);
    res.status(404).send("PAGE NOT FOUND");
}

if (process.env.NODE_ENV !== "test") {
    app.listen(8080);
}
