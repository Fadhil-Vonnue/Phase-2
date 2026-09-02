import { type Request, type Response, type NextFunction } from "express";
import { type AuthenticatedUser } from "./types.ts";
import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.ts";
import { verify } from "node:crypto";
import bcrypt from "bcrypt";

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
        const headers = req.headers;
        const auth = headers.authorization;
        if (!auth) {
            return res.status(401).json({ message: "Authentication required" });
        }
        const token = auth.split("Bearer ")[1];
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) {
            res.status(500).json({ message: "JWT secret is not defined" });
            return;
        }
        const decoded = jwt.verify(token, JWT_SECRET) as {
            id: number;
            email: string;
            name: string;
        };
        const user = await prisma.users.findUnique({
            where: { email: decoded.email },
        });
        if (user === null || user === undefined) {
            return res.status(401).send("Invalid User");
        }
        const authUser = {
            email: user.email,
            name: user.name,
            role: user.role,
            phone: user.phone,
            location: user.location,
            joined: user.joined,
            department: user.department,
            avatar: user.avatar,
        };
        req.user = authUser as AuthenticatedUser;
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

        res.status(500).json({ message: "Server error during authentication" });
        return;
    }
}
