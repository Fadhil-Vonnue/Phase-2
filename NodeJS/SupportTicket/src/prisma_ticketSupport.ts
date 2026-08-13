import { readFile, writeFile } from "node:fs/promises";
import { send, title } from "node:process";
import { prisma } from "./lib/prisma";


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
        console.log(res);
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
        await addToDB(data);
        return true;
    } catch (err) {
        if (err instanceof Error) return { status: 500, send: err.message };
        else return { status: 500, send: "INTERNAL SERVER ERROR" };
    }
}
export async function createCustomer(name: string) {
    try {
        const res = await prisma.customers.create({
            data: {
                name,
            },
        });
        console.log(res);
        return true;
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
        console.log(res);
        return true;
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
export async function viewTicket(id: number) {
    try {
        const dataArr = await readFromDB();
        if (dataArr !== undefined && dataArr) {
            const data = dataArr.filter((el) => el.ticket_id === id)[0];
            if (data) return { status: 200, body: data };
            else return { status: 204, body: [] };
        } else if (dataArr === undefined) {
            return { status: 204, body: [] };
        } else {
            return { status: 500, send: "Internal server error" };
        }
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Failed to View Ticket" };
    }
}
export async function assign(id: number, assigneeID: number) {
    try {
        const res = await prisma.assignments.update({
            where: { assignment_id: id },
            data: {
                user_id: assigneeID,
            },
        });
        console.log(res);
        return true;
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Failed to Assign Ticket" };
    }
}
export async function updateStatus(
    id: number,
    status: "pending" | "completed"
) {
    try {
        const res = await prisma.tickets.update({
            where: { ticket_id: id },
            data: {
                status,
            },
        });
        console.log(res);
        return true;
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
        console.log(res);
        return { status: 200, send: res };
    } catch (err) {
        console.error(err);
        return { status: 500, send: "Failed to delete task" };
    }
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
