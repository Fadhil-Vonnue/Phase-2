import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "./prisma_ticketSupport.js";
import bcrypt from "bcrypt";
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
                res.status(result.status).send(result.send);
            } else {
                res.status(400).send("Bad Request");
            }
        } else res.status(403).send("Forbidden: Not an admin");
    } catch (err) {
        next(err);
    }
}
