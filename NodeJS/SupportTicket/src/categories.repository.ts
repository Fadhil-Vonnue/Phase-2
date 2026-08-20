import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "./prisma_ticketSupport.js";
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
                if (result) res.status(200).send("Successfully Added");
                else res.status(500).send("Internal server error");
            } else {
                res.status(400).send("Bad Request");
            }
        } else {
            res.status(403).send("Forbidden");
        }
    } catch (err) {
        next(err);
    }
}
