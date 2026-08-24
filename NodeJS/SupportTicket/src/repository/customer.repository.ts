import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "../prisma_ticketSupport.js";
import bcrypt from "bcrypt";
import { logger } from "../server.js";
export async function postCustomerHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        if (data && "name" in data && "email" in data && "password" in data) {
            const hash = await bcrypt.hash(data.password, 10);
            data.password = hash;
            const result = await ticketModule.createCustomer(data);
            typeof result.send === "string"
                ? logger.warn(result.send, {
                      requestID: req.id,
                      statusCode: result.status,
                      userID: req.user?.id,
                  })
                : logger.info("Created customer successfully", {
                      requestID: req.id,
                      statusCode: 200,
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
