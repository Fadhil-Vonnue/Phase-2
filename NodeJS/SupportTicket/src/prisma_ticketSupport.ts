import { readFile, writeFile } from "node:fs/promises";
import { send, title } from "node:process";
import { prisma } from "./lib/prisma.js";
import { type Request } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { logger } from "./server.js";
import { AuthenticatedUser } from "./types.js";
export async function readFromDB(): Promise<Ticket[] | undefined | false> {
    try {
        const res = await prisma.tickets.findMany();
        return res;
    } catch (err) {
        console.error(err);
        return false;
    }
}

export async function addToDB(data: TicketInput) {
    try {
        const res = await prisma.tickets.create({
            data: {
                title: data.title,
                ticket_desc: data.ticket_desc,
                priority: data.priority,
                status: "pending",
                cust_id: data.cust_id,
                category_id: data.category_id,
            },
        });
        let newdata = {
            ticket_id: res.ticket_id,
            title: data.title,
            ticket_desc: data.ticket_desc,
            priority: data.priority,
            status: "pending",
            cust_id: data.cust_id,
            category_id: data.category_id,
        };
        return newdata;
    } catch (err) {
        throw new Error("Failed to Create Ticket BRO");
    }
}
export async function createTicket(ticket: TicketInput) {
    try {
        const data: TicketInput = {
            title: ticket.title,
            ticket_desc: ticket.ticket_desc,
            priority: ticket.priority,
            category_id: ticket.category_id,
            cust_id: ticket.cust_id,
        };
        const res = await addToDB(data);
        return { bool: true, status: 200, send: res };
    } catch (err) {
        if (err instanceof Error) return { status: 500, send: err.message };
        else return { status: 500, send: "INTERNAL SERVER ERROR" };
    }
}
export async function createCustomer(datas: {
    name: string;
    email: string;
    password: string;
}) {
    try {
        const res = await prisma.customers.create({
            data: {
                name: datas.name,
                email: datas.email,
                password: datas.password,
            },
        });
        const token = await generateJWT({
            id: res.cust_id,
            name: res.name,
            email: res.email,
            role: "customer",
        });
        return {
            status: 200,
            send: { token, message: "Addes Successfully" },
        };
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Failed to Create Customer" };
    }
}
export async function createCategories(category: string) {
    try {
        const res = await prisma.categories.create({
            data: {
                category,
            },
        });
        return { status: 200, send: "SUCCESSFULLY ADDED" };
    } catch (err) {
        console.error(err);
        return { status: 500, send: err };
    }
}
export async function createUser(input: {
    name: string;
    password: string;
    email: string;
    role: string;
}) {
    try {
        const res = await prisma.users.create({
            data: {
                name: input.name,
                email: input.email,
                password: input.password,
                role: input.role,
            },
        });
        return { status: 200, send: "SUCCESSFULLY ADDED" };
    } catch (err) {
        console.error(err);
        return { status: 500, send: err };
    }
}
export async function listTickets() {
    try {
        const ticketArr = await readFromDB();
        if (ticketArr !== undefined && ticketArr) {
            return { status: 200, body: ticketArr };
        } else {
            return { status: 204, body: [] };
        }
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Internal server error" };
    }
}
// export async function viewTicket(user: AuthenticatedUser, id: number) {
//     try {
//         const dataArr = await readFromDB();
//         if (dataArr !== undefined && dataArr) {
//             const data = dataArr.filter((el) => el.ticket_id === id)[0];
//             if (data) return { status: 200, body: data };
//             else return { status: 204, body: [] };
//         } else if (dataArr === undefined) {
//             return { status: 204, body: [] };
//         } else {
//             return { status: 500, send: "Internal server error" };
//         }
//     } catch (err) {
//         console.error(err);
//         return { status: 500, send: "Failed to View Ticket" };
//     }
// }
export async function viewTicket(user: AuthenticatedUser, id: number) {
    try {
        const whereClause: {
            cust_id?: number;
            assignments?: object;
            ticket_id: number;
        } = {
            ticket_id: id,
        };
        if (user?.role === "CUSTOMER") whereClause.cust_id = Number(user.id);
        if (user?.role === "AGENT")
            whereClause.assignments = {
                some: { user_id: Number(user.id) },
            };
        const tickets = await prisma.tickets.findUnique({
            where: whereClause,
            include: { assignments: true },
        });
        if (tickets)
            return {
                status: 200,
                body: {
                    ticket_id: tickets.ticket_id,
                    title: tickets.title,
                    ticket_desc: tickets.ticket_desc,
                    priority: tickets.priority,
                    status: tickets.status,
                    cust_id: tickets.cust_id,
                    category_id: tickets.category_id,
                    created_at: tickets.created_at,
                },
            };
        else return { status: 403, body: [] };
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Failed to View Ticket" };
    }
}
export async function assign(
    user: AuthenticatedUser,
    id: number,
    assigneeID: number
) {
    try {
        if (user.role === "ADMIN") {
            const res = await prisma.assignments.create({
                data: {
                    ticket_id: id,
                    user_id: assigneeID,
                },
            });
            return { bool: true, res, status: 200 };
        } else
            return {
                bool: true,
                res: "Forbidden",
                status: 403,
            };
    } catch (err) {
        console.error(err);
        return { status: 500, res: "Failed to Assign Ticket" };
    }
}
export async function updateStatus(
    user: AuthenticatedUser,
    id: number,
    status: "pending" | "completed"
) {
    try {
        const whereClause: {
            cust_id?: number;
            assignments?: object;
            ticket_id: number;
        } = {
            ticket_id: id,
        };
        if (user?.role === "CUSTOMER") whereClause.cust_id = Number(user.id);
        if (user?.role === "AGENT")
            whereClause.assignments = {
                some: { user_id: Number(user.id) },
            };
        const res = await prisma.tickets.update({
            where: whereClause,
            data: {
                status,
            },
        });
        return { bool: true, send: res };
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Failed to Update status" };
    }
}
export async function deleteTask(id: number) {
    try {
        const res = await prisma.tickets.delete({
            where: { ticket_id: id },
        });
        return { status: 200, send: res };
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Failed to delete task" };
    }
}
export async function getTicket(
    page: number,
    pageSize: number,
    sortField: string,
    sortdirection: string,
    whereClause: {
        status?: string;
        assignee?: number;
        search?: string;
        priority?: string;
        title?: Object;
        assignments?: object;
    }
) {
    let newPage = Number.isNaN(page) ? 1 : page;
    let newPageSize = Number.isNaN(pageSize) ? 10 : pageSize;
    let orderBy: Record<string, string> = {};
    const fields = [
        "cust_id",
        "category_id",
        "title",
        "ticket_desc",
        "ticket_id",
    ];
    fields.includes(sortField.toLowerCase())
        ? (orderBy[sortField.toLowerCase()] =
              sortdirection.toLowerCase() !== "asc" ? "desc" : "asc")
        : (orderBy["ticket_id"] =
              sortdirection.toLowerCase() !== "asc" ? "desc" : "asc");
    const tickets = await prisma.tickets.findMany({
        skip: newPageSize * (newPage - 1),
        take: newPageSize,
        where: whereClause,
        orderBy,
        include: { assignments: true },
    });
    const totalItems = await prisma.tickets.count({
        where: whereClause,
    });
    return {
        data: tickets,
        metadats: {
            page: newPage,
            pageSize: newPageSize,
            totalItems,
            totalPages: Math.ceil(totalItems / newPageSize),
            orderBy: Object.keys(orderBy)[0],
            sortDirection:
                sortdirection.toLowerCase() !== "asc" ? "desc" : "asc",
        },
    };
}
type TicketInput = Omit<Ticket, "ticket_id" | "status" | "created_at">;
export type Ticket = {
    ticket_id: number;
    title: string;
    ticket_desc: string | null;
    status: string | null;
    priority: string | null;
    category_id: number;
    cust_id: number;
    created_at: Date | null;
};
function isValidStatus(status: string) {
    if (["open", "pending", "completed"].includes(status.toLowerCase()))
        return true;
    return false;
}
function isValidPriority(priority: string) {
    if (["high", "low", "medium"].includes(priority.toLowerCase())) return true;
    return false;
}

export function isValidQueryParams(req: Request) {
    let flag = true;
    if (req.query.status !== undefined)
        flag = isValidStatus(String(req.query.status));
    if (req.query.priority !== undefined)
        flag = isValidPriority(String(req.query.priority));
    return flag;
}

export function isValidUser(input: {
    name: string;
    password: string;
    email: string;
    role: string;
}) {
    let flag = true;
    if (input.name === undefined || input.name.length < 2) flag = false;
    if (
        input.email === undefined ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)
    )
        flag = false;
    if (input.password === undefined || input.password.length < 7) flag = false;
    if (input.role === undefined || input.role === "") flag = false;
    return flag;
}

export async function validateUser(data: {
    email: string;
    password: string;
    role: string;
}) {
    try {
        let res;
        let id, name, email, role;
        role = data.role;
        if (data.role === "AGENT" || data.role === "ADMIN") {
            res = await prisma.users.findUnique({
                where: { email: data.email },
            });
            id = res?.user_id;
            name = res?.name;
            email = res?.email;
        } else {
            res = await prisma.customers.findUnique({
                where: { email: data.email },
            });
            id = res?.cust_id;
            name = res?.name;
            email = res?.email;
        }
        if (res === null) return { status: 403, send: "Account doesnt exist" };
        const match = await bcrypt.compare(data.password, res.password);
        console.log(match, res.password, data.password);
        if (match && id && name && email && role) {
            const token = await generateJWT({ id, name, email, role });

            return {
                status: 200,
                send: { message: "Login successful", token },
            };
        } else {
            return { status: 403, send: "Password doesnt match" };
        }
    } catch (err) {
        return { status: 500, send: "Internal Server Error" };
    }
}

export async function generateJWT(user: {
    id: number;
    name: string;
    email: string;
    role: string;
}) {
    const JWT_SECRET = process.env.JWT_SECRET || "secret";
    const JWT_EXPIRY = process.env.JWT_EXPIRY || "1h";
    const token = jwt.sign(user, JWT_SECRET, {
        expiresIn: JWT_EXPIRY as any,
    });
    return token;
}

export async function findUserByID(role: string, id: number) {
    let res;
    let newid;
    console.log("INDIS", role);
    if (role === "AGENT" || role === "ADMIN") {
        res = await prisma.users.findUnique({
            where: { user_id: id },
        });
        newid = res?.user_id;
    } else if (role === "CUSTOMER") {
        console.log("CHECK CUSTOMER");
        res = await prisma.customers.findUnique({
            where: { cust_id: id },
        });
        newid = res?.cust_id;
    }
    console.log("OUT OF CUSTOMS", res);
    if (res === null || res === undefined) return res;
    else {
        return { ...res, id: newid };
    }
}
