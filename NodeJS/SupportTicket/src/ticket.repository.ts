import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "./prisma_ticketSupport.js";
import { AuthenticatedUser } from "./types.js";
export async function canView(user: AuthenticatedUser) {
    const result = await ticketModule.findUserByID(user.role, user.id);
    if (result === null || result === undefined) return false;
    else return true;
}
export async function getTicketsHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        if (req.params.id !== undefined) {
            const result = await ticketModule.viewTicket(
                req.user as AuthenticatedUser,
                Number(req.params.id)
            );
            res.status(result.status).send(result.body);
        } else {
            if (ticketModule.isValidQueryParams(req)) {
                const whereClause: {
                    cust_id?: number;
                    status?: string;
                    assignee?: number;
                    search?: string;
                    priority?: string;
                    title?: Object;
                    assignments?: object;
                } = {};
                if (req.user?.role === "CUSTOMER")
                    whereClause.cust_id = Number(req.user.id);
                if (req.query.assignee)
                    whereClause.assignments = {
                        some: { user_id: Number(req.query.assignee) },
                    };
                if (req.user?.role === "AGENT")
                    whereClause.assignments = {
                        some: { user_id: Number(req.user.id) },
                    };
                if (req.query.status)
                    whereClause.status = String(req.query.status);
                // whereClause.assignee = String(req.query.assignee);
                if (req.query.priority)
                    whereClause.priority = String(req.query.priority);
                if (req.query.search)
                    whereClause.title = {
                        contains: String(req.query.search),
                        mode: "insensitive",
                    };
                const result = await ticketModule.getTicket(
                    Number(req.query.page),
                    Number(req.query.pageSize),
                    String(req.query.sortField),
                    String(req.query.sortdirection),
                    whereClause
                );
                console.log(result);
                res.status(200).send(result);
            } else {
                res.status(400).send("BAD REQUEST");
            }
        }
    } catch (err) {
        next(err);
    }
}
export async function postTicketHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        if (
            data &&
            "ticket_desc" in data &&
            "title" in data &&
            "priority" in data
        ) {
            const result = await ticketModule.createTicket(data);
            if (result.bool === true) res.status(200).send(result.send);
            else res.status(result.status).send(result.send);
        } else {
            res.status(400).send("Bad Request");
        }
    } catch (err) {
        next(err);
    }
}
export async function updateTicketStatusHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        if (
            req.params.id !== undefined &&
            !Number.isNaN(Number(req.params.id))
        ) {
            if (data.status !== undefined) {
                const result = await ticketModule.updateStatus(
                    req.user as AuthenticatedUser,
                    Number(req.params.id),
                    data.status
                );
                if (result.bool === true) res.status(200).send(result.send);
                else res.status(403).send(result.send);
            } else {
            }
        } else {
            res.status(400).send("Bad Request");
        }
    } catch (err) {
        next(err);
    }
}
export async function updateAssigneeHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        if (
            req.params.id !== undefined &&
            !Number.isNaN(Number(req.params.id))
        ) {
            if (data.assignee !== undefined) {
                const result = await ticketModule.assign(
                    req.user as AuthenticatedUser,
                    Number(req.params.id),
                    data.assignee
                );
                if (result.bool === true)
                    res.status(result.status).send(result.res);
                else res.status(result.status).send(result.res);
            } else {
            }
        } else {
            res.status(400).send("Bad Request");
        }
    } catch (err) {
        next(err);
    }
}
export async function deleteTicketHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        if (req.user?.role === "ADMIN") {
            if (
                req.params.id !== undefined &&
                !Number.isNaN(Number(req.params.id))
            ) {
                const result = await ticketModule.deleteTask(
                    Number(req.params.id)
                );
                res.status(result.status).send(result.send);
            } else {
                res.status(500).send("Bad Request");
            }
        } else res.status(403).send("Forbidden");
    } catch (err) {
        next(err);
    }
}
