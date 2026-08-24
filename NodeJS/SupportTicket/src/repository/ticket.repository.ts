import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "../prisma_ticketSupport.js";
import { AuthenticatedUser } from "../types.js";
import { logger } from "../server.js";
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
        console.log(req.sanitizedQuery, req);
        if (req.params.id !== undefined) {
            if (Number.isNaN(Number(req.params.id)))
                return res.status(400).send("BAD REQUEST DAA");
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
                if (req.sanitizedQuery.assignee)
                    whereClause.assignments = {
                        some: { user_id: Number(req.sanitizedQuery.assignee) },
                    };
                if (req.user?.role === "AGENT")
                    whereClause.assignments = {
                        some: { user_id: Number(req.user.id) },
                    };
                if (req.sanitizedQuery.status)
                    whereClause.status = String(req.sanitizedQuery.status);
                // whereClause.assignee = String(req.sanitizedQuery.assignee);
                if (req.sanitizedQuery.priority)
                    whereClause.priority = String(req.sanitizedQuery.priority);
                if (req.sanitizedQuery.search)
                    whereClause.title = {
                        contains: String(req.sanitizedQuery.search),
                        mode: "insensitive",
                    };
                const result = await ticketModule.getTicket(
                    Number(req.sanitizedQuery.page),
                    Number(req.sanitizedQuery.pageSize),
                    String(req.sanitizedQuery.sortField),
                    String(req.sanitizedQuery.sortdirection),
                    whereClause
                );
                logger.info("tickets fetched successfully", {
                    requestID: req.id,
                    statusCode: 200,
                    userID: req.user?.id,
                });
                res.status(200).send(result);
            } else {
                res.status(400).send("BAD REQUEST");
                logger.warn("BAD REQUEST", {
                    requestID: req.id,
                    statusCode: 400,
                    userID: req.user?.id,
                });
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
            if (result.bool === true) {
                logger.info("ticket created successfully", {
                    requestID: req.id,
                    statusCode: 200,
                    userID: req.user?.id,
                });
                res.status(200).send(result.send);
            } else {
                if (typeof result.send === "string")
                    logger.warn(result.send, {
                        requestID: req.id,
                        statusCode: result.status,
                        userID: req.user?.id,
                    });
                res.status(result.status).send(result.send);
            }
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
        if (req.params.id !== undefined) {
            if (Number.isNaN(Number(req.params.id)))
                res.status(400).send("BAD REQUEST");
            if (data.status !== undefined) {
                const result = await ticketModule.updateStatus(
                    req.user as AuthenticatedUser,
                    Number(req.params.id),
                    data.status
                );
                if (result.bool === true) {
                    logger.info("status successfully", {
                        requestID: req.id,
                        statusCode: 200,
                        userID: req.user?.id,
                    });
                    res.status(200).send(result.send);
                } else {
                    logger.warn(
                        typeof result.send === "string"
                            ? result.send
                            : "Forbidden",
                        {
                            requestID: req.id,
                            statusCode: 403,
                            userID: req.user?.id,
                        }
                    );
                    res.status(403).send(result.send);
                }
            }
        } else {
            logger.warn("BAD REQUEST", {
                requestID: req.id,
                statusCode: 400,
                userID: req.user?.id,
            });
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
        if (req.params.id !== undefined) {
            if (Number.isNaN(Number(req.params.id)))
                return res.status(400).send("BAD REQUEST");
            if (data.assignee !== undefined) {
                const result = await ticketModule.assign(
                    req.user as AuthenticatedUser,
                    Number(req.params.id),
                    data.assignee
                );
                if (result.bool === true) {
                    logger.info("status successfully", {
                        requestID: req.id,
                        statusCode: 200,
                        userID: req.user?.id,
                    });
                    res.status(result.status).send(result.res);
                } else {
                    logger.warn(
                        typeof result.res === "string"
                            ? result.res
                            : "Forbidden",
                        {
                            requestID: req.id,
                            statusCode: 403,
                            userID: req.user?.id,
                        }
                    );
                    res.status(result.status).send(result.res);
                }
            }
        } else {
            logger.warn("BAD REQUEST", {
                requestID: req.id,
                statusCode: 400,
                userID: req.user?.id,
            });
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
            if (req.params.id !== undefined) {
                if (Number.isNaN(Number(req.params.id)))
                    return res.status(400).send("BAD REQUEST");
                const result = await ticketModule.deleteTask(
                    Number(req.params.id)
                );
                typeof result.send === "string"
                    ? logger.warn(result.send, {
                          requestID: req.id,
                          statusCode: 500,
                          userID: req.user?.id,
                      })
                    : logger.info("Deleted ticket successfully", {
                          requestID: req.id,
                          statusCode: 200,
                          userID: req.user?.id,
                      });
                res.status(result.status).send(result.send);
            } else {
                logger.warn("BAD REQUEST", {
                    requestID: req.id,
                    statusCode: 400,
                    userID: req.user?.id,
                });
                res.status(500).send("Bad Request");
            }
        } else {
            logger.warn("Forbidden", {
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
