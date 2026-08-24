import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "../prisma_ticketSupport.js";
import bcrypt from "bcrypt";
import { logger } from "../server.js";
export async function createUserHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        if (req.user!.role === "ADMIN") {
            const data = req.body;
            if (ticketModule.isValidUser(data)) {
                const hash = await bcrypt.hash(data.password, 10);
                data.password = hash;
                const result = await ticketModule.createUser(data);
                typeof result.send === "string"
                    ? logger.info(result.send, {
                          requestID: req.id,
                          statusCode: result.status,
                          userID: req.user?.id,
                      })
                    : logger.warn("Internal server error", {
                          requestID: req.id,
                          statusCode: 500,
                          userID: req.user?.id,
                      });
                res.status(result.status).send(result.send);
            } else {
                logger.warn("Bad Request", {
                    requestID: req.id,
                    statusCode: 400,
                    userID: req.user?.id,
                });
                res.status(400).send("Bad Request");
            }
        } else {
            logger.warn("Forbidden", {
                requestID: req.id,
                statusCode: 403,
                userID: req.user?.id,
            });
            res.status(403).send("Forbidden: Not an admin");
        }
    } catch (err) {
        next(err);
    }
}
