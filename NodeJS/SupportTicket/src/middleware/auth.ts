import { NextFunction, Request, Response } from "express";
import { AuthenticatedUser } from "../types.js";
import { prisma } from "../lib/prisma.js";
import jwt from "jsonwebtoken";
import { findUserByID } from "../prisma_ticketSupport.js";

declare global {
    namespace Express {
        interface Request {
            user?: AuthenticatedUser;
        }
    }
}

export async function authenticate(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const header = req.headers;
        const auth = header.authorization;
        if (!auth)
            return res.status(401).json({ message: "Authentication required" });
        const token = auth.split("Bearer ")[1];
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) {
            res.status(500).json({ message: "JWT secret is not defined" });
            return;
        }

        const decoded = jwt.verify(token, JWT_SECRET) as {
            id: number;
            name: string;
            email: string;
            role: string;
        };
        const result = await findUserByID(decoded.role, Number(decoded.id));
        if (result === null || result === undefined) {
            return res.status(401).json({ message: "Invalid user" });
        }
        const authUser = {
            id: result.id,
            email: result.email,
            role: decoded.role,
        };
        req.user = authUser as AuthenticatedUser;
        console.log("JEJEJEJEJJE");
        next();
    } catch (error) {
        if (error instanceof jwt.TokenExpiredError) {
            res.status(401).json({ message: "Token expired" });
            return;
        }
        if (error instanceof jwt.JsonWebTokenError) {
            res.status(401).json({ message: "Invalid token" });
            return;
        }

        console.error("Authentication error:", error);
        res.status(500).json({ message: "Server error during authentication" });
        return;
    }
}
