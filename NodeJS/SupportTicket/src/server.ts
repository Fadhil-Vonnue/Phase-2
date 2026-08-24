import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "./prisma_ticketSupport.js";
import * as ticketService from "./repository/ticket.repository.js";
import * as customerService from "./repository/customer.repository.js";
import hpp from "hpp";
export const app = express();
import { ticketRouter } from "./routes/ticket.routes.js";
import { userRouter } from "./routes/user.routes.js";
import { customerRouter } from "./routes/customer.routes.js";
import { categoryRouter } from "./routes/categories.routes.js";
import qs from "qs";
import { ParsedQs } from "qs";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";
import cors from "cors";
import winston from "winston";
import { randomUUID } from "node:crypto";
import swaggerUi from "swagger-ui-express";
import { createRequire } from "module";
const require = createRequire(import.meta.url);
import swaggerDocument from "../swagger.json" with { type: "json" };
export const logger = winston.createLogger({
    level: "verbose",
    transports: [
        new winston.transports.Console(),
        new winston.transports.File({ filename: "application.log" }),
    ],
});
app.use((req, res, next) => {
    req.id = Array.isArray(req.headers["x-request-id"])
        ? req.headers["x-request-id"][0]
        : req.headers["x-request-id"] || randomUUID();
    next();
});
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
            id: string;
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
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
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
            typeof result.send === "string"
                ? result.status == 403
                    ? logger.warn(result.send, {
                          requestID: req.id,
                          message: result.send,
                          statusCode: result.status,
                          userID: req.user?.id,
                      })
                    : logger.error(result.send, {
                          requestID: req.id,
                          message: result.send,
                          statusCode: result.status,
                          userID: req.user?.id,
                      })
                : logger.info(result.send.message, {
                      requestID: req.id,
                      message: result.send.message,
                      statusCode: result.status,
                      userID: req.user?.id,
                  });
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
app.get("/health", (req, res, next) => {
    res.status(200).send("Ok");
});
app.use(onNotFound);
app.use(errorHandler);

function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    logger.error("Request Body is too large", {
        requestID: req.id,
        statusCode: 500,
        userID: req.user?.id,
    });
    res.status(500).send(`${err}Bad Request`);
}
function SizeerrorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    logger.error("Request Body is too large", {
        requestID: req.id,
        statusCode: 413,
        userID: req.user?.id,
    });
    res.status(413).send(`Request Body is too large`);
}
function onNotFound(req: Request, res: Response, next: NextFunction) {
    console.log(req.params, req.path, req.originalUrl);
    logger.error("PAGE NOT FOUND", {
        requestID: req.id,
        statusCode: 404,
        userID: req.user?.id,
    });
    res.status(404).send("PAGE NOT FOUND");
}

if (process.env.NODE_ENV !== "test") {
    app.listen(8080);
}
