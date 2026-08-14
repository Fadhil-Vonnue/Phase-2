import express, { Response, Request, NextFunction } from "express";
import * as ticketModule from "./prisma_ticketSupport";

export const app = express();
app.use(express.json());

app.get(
    "/tickets{/:id}",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            if (
                req.params.id === undefined &&
                Object.keys(req.query).length === 0
            ) {
                const result = await ticketModule.listTickets();
                res.status(result.status).send(result.body);
            } else if (Object.keys(req.query).length > 0) {
                if (ticketModule.isValidQueryParams(req)) {
                    const whereClause: {
                        status?: string;
                        assignee?: number;
                        search?: string;
                        priority?: string;
                        title?: Object;
                        assignments?: object;
                    } = {};
                    if (req.query.assignee)
                        whereClause.assignments = {
                            some: { user_id: Number(req.query.assignee) },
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
            } else {
                const result = await ticketModule.viewTicket(
                    Number(req.params.id)
                );
                res.status(result.status).send(result.body);
            }
        } catch (err) {
            next(err);
        }
    }
);
app.post(
    "/tickets",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = req.body;
            if (
                data &&
                "ticket_desc" in data &&
                "title" in data &&
                "priority" in data
            ) {
                const result = await ticketModule.createTicket(data);
                if (result === true) res.status(200).send("Successfully Added");
                else res.status(result.status).send(result.send);
            } else {
                res.status(400).send("Bad Request");
            }
        } catch (err) {
            next(err);
        }
    }
);
app.post(
    "/customers",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = req.body;
            if (data && "name" in data) {
                const result = await ticketModule.createCustomer(data.name);
                if (result) res.status(200).send("Successfully Added");
                else res.status(500).send("Internal server error");
            } else {
                res.status(400).send("Bad Request");
            }
        } catch (err) {
            next(err);
        }
    }
);
app.post(
    "/categories",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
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
        } catch (err) {
            next(err);
        }
    }
);
app.patch(
    "/tickets/status/:id",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = req.body;
            if (
                req.params.id !== undefined &&
                !Number.isNaN(Number(req.params.id))
            ) {
                if (data.status !== undefined) {
                    const result = await ticketModule.updateStatus(
                        Number(req.params.id),
                        data.status
                    );
                    if (result === true)
                        res.status(200).send("Successfully updated");
                    else res.status(result.status).send(result.send);
                } else {
                }
            } else {
                res.status(400).send("Bad Request");
            }
        } catch (err) {
            next(err);
        }
    }
);
app.patch(
    "/tickets/assign/:id",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const data = req.body;
            if (
                req.params.id !== undefined &&
                !Number.isNaN(Number(req.params.id))
            ) {
                if (data.assignee !== undefined) {
                    const result = await ticketModule.assign(
                        Number(req.params.id),
                        data.assignee
                    );
                    if (result === true)
                        res.status(200).send("Successfully Assigned");
                    else res.status(result.status).send(result.send);
                } else {
                }
            } else {
                res.status(400).send("Bad Request");
            }
        } catch (err) {
            next(err);
        }
    }
);
app.delete(
    "/tickets/:id",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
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
        } catch (err) {
            next(err);
        }
    }
);

app.use(onNotFound);
app.use(errorHandler);

function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    res.status(500).send(`${err}Bad Request`);
}
function onNotFound(req: Request, res: Response, next: NextFunction) {
    res.status(404).send("PAGE NOT FOUND");
}

if (process.env.NODE_ENV !== "test") {
    app.listen(8080);
}
