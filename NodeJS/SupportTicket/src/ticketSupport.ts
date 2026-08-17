import { readFile, writeFile } from "node:fs/promises";
import { send, title } from "node:process";
import dotenv from "dotenv";
dotenv.config();
import { Pool, Client, DatabaseError } from "pg";
console.log(process.env.DB_HOST);
const { DB_HOST, DB_DATABASE, DB_PORT, DB_USER, DB_PASSWORD } = process.env;
export const client = new Client({
    host: DB_HOST,
    database: DB_DATABASE,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
});

await client.connect();
console.log(await client.query("SET search_path TO supportticket"));
console.log(await client.query("SELECT * FROM tickets"));

export async function readFromDB(): Promise<Ticket[] | undefined | false> {
    try {
        const res = await client.query("SELECT * FROM tickets");
        return res.rows;
    } catch (err) {
        console.error(err);
        return false;
    }
}

export async function addToDB(data: TicketInput) {
    try {
        const query = {
            text: "INSERT INTO tickets(title,ticket_desc,priority,status,cust_id,category_id) VALUES ($1,$2,$3,$4,$5,$6) RETURNING * ",
            values: [
                data.title,
                data.description,
                data.priority,
                "pending",
                data.customer_id,
                data.category_id,
            ],
        };
        const res = await client.query(query);
        console.log(res);
    } catch (err) {
        if (err instanceof DatabaseError) {
            throw new Error(err.detail);
        }
    }
}
export async function createTicket(ticket: TicketInput) {
    try {
        const data: TicketInput = {
            title: ticket.title,
            description: ticket.description,
            priority: ticket.priority,
            category_id: ticket.category_id,
            customer_id: ticket.customer_id,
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
        const query = {
            text: "INSERT INTO customers(name) VALUES ($1) RETURNING * ",
            values: [name],
        };
        const res = await client.query(query);
        console.log(res);
        return true;
    } catch (err) {
        console.error(err);
        if (err instanceof DatabaseError)
            return { status: 500, send: err.detail };
        else return { status: 500, send: "Internal server error" };
    }
}
export async function createCategories(category: string) {
    try {
        const query = {
            text: "INSERT INTO categories(category) VALUES ($1) RETURNING * ",
            values: [category],
        };
        const res = await client.query(query);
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
        if (err instanceof DatabaseError)
            return { status: 500, send: err.detail };
        else return { status: 500, send: "Internal server error" };
    }
}
export async function assign(id: number, assigneeID: number) {
    try {
        const res = await client.query({
            text: "INSERT INTO assignments VALUES($1,$2)",
            values: [id, assigneeID],
        });
        console.log(res);
        return true;
    } catch (err) {
        console.error(err);
        if (err instanceof DatabaseError)
            return { status: 500, send: err.detail };
        else return { status: 500, send: "Internal server error" };
    }
}
export async function updateStatus(
    id: number,
    status: "pending" | "completed"
) {
    try {
        const res = await client.query({
            text: "UPDATE tickets SET status = $1 WHERE ticket_id=$2 ",
            values: [status, id],
        });
        console.log(res);
        return true;
    } catch (err) {
        console.error(err);
        if (err instanceof DatabaseError)
            return { status: 500, send: err.detail };
        else return { status: 500, send: "Internal server error" };
    }
}
export async function deleteTask(id: number) {
    try {
        const res = await client.query({
            text: " DELETE FROM tickets WHERE ticket_id=$1 ",
            values: [id],
        });
        console.log(res);
        return { status: 200, send: res };
    } catch (err) {
        console.error(err);
        if (err instanceof DatabaseError)
            return { status: 500, send: err.detail };
        else return { status: 500, send: "Internal server error" };
    }
}
type TicketInput = Omit<Ticket, "ticket_id" | "status">;
export type Ticket = {
    ticket_id: number;
    title: string;
    description: string;
    status: "pending" | "completed";
    priority: "High" | "Medium" | "Low";
    category_id: number;
    customer_id: number;
};
