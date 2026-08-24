import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "../prisma_ticketSupport.js";
import { logger } from "../server.js";
export async function postCategoryHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        if (req.user!.role === "ADMIN") {
            const data = req.body;
            if (data && "category" in data) {
                const result = await ticketModule.createCategories(
                    data.category
                );
                if (result) {
                    logger.info("successfully added category", {
                        requestID: req.id,
                        statusCode: 200,
                        userID: req.user?.id,
                    });
                    res.status(200).send("Successfully Added");
                } else {
                    logger.info("Internal server error", {
                        requestID: req.id,
                        statusCode: 500,
                        userID: req.user?.id,
                    });
                    res.status(500).send("Internal server error");
                }
            } else {
                logger.info("Bad Request", {
                    requestID: req.id,
                    statusCode: 400,
                    userID: req.user?.id,
                });
                res.status(400).send("Bad Request");
            }
        } else {
            logger.info("Forbidden", {
                requestID: req.id,
                statusCode: 403,
                userID: req.user?.id,
            });
            res.status(403).send("Forbidden");
        }
    } catch (err) {
        next(err);
    }
}
