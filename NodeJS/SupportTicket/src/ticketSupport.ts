import { readFile, writeFile } from "node:fs/promises";
import { send } from "node:process";
export async function readFromFile(
    filepath: string = "tickets.json"
): Promise<Ticket[] | undefined | false> {
    try {
        const res = await readFile(filepath, "utf-8");
        const data = await JSON.parse(res);
        return data.tickets;
    } catch (err) {
        console.error(err);
        return false;
    }
}
export async function writeToFile(
    data: Record<string, Ticket[] | undefined>,
    filepath: string = "tickets.json",
    option: string = "utf-8"
) {
    try {
        await writeFile(filepath, JSON.stringify(data), "utf-8");
    } catch (err) {
        console.error(err);
    }
}
export async function createTicket(ticket: TicketInput) {
    try {
        let dataArr = await readFromFile();
        let data;
        let maxID = 100;
        if (dataArr !== undefined && dataArr) {
            data = { tickets: dataArr };
            dataArr.map((el) => {
                maxID = Math.max(maxID, el.id ? el.id : 0);
            });
            const ticket1: Ticket = {
                ...ticket,
                assignee: "none",
                status: "Pending",
                id: maxID + 1,
            };
            dataArr.push(ticket1);
            await writeToFile(data);
        } else if (dataArr === undefined) {
            data = { tickets: dataArr };
            const ticket1: Ticket = {
                ...ticket,
                assignee: "none",
                status: "Pending",
                id: maxID,
            };
            data = { tickets: [ticket1] };
        } else {
            await writeToFile({ tickets: [] });
        }
        return true;
    } catch (err) {
        console.error(err);
        return false;
    }
}
export async function listTickets() {
    try {
        const ticketArr = await readFromFile();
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
    const dataArr = await readFromFile();
    if (dataArr !== undefined && dataArr) {
        const data = dataArr.filter((el) => el.id === id)[0];
        if (data) return { status: 200, body: data };
        else return { status: 204, body: [] };
    } else if (dataArr === undefined) {
        return { status: 204, body: [] };
    } else {
        return { status: 500, send: "Internal server error" };
    }
}
export async function assign(id: number, assignee: string) {
    const dataArr = await readFromFile();
    if (dataArr !== undefined && dataArr) {
        dataArr.map((data) => {
            if (data.id === id) {
                data.assignee = assignee;
            }
            return data;
        });
        await writeToFile({ tickets: dataArr });
        return true;
    } else {
        console.log("COULDNT ASSIGN");
        return false;
    }
}
export async function updateStatus(
    id: number,
    status: "Pending" | "Completed"
) {
    const dataArr = await readFromFile();
    if (dataArr !== undefined && dataArr) {
        dataArr.map((data) => {
            if (data.id === id) {
                data.status = status;
            }
            return data;
        });
        await writeToFile({ tickets: dataArr });
        return true;
    } else {
        console.log("COULDNT ASSIGN");
        return false;
    }
}
export async function deleteTask(id: number) {
    const dataArr = await readFromFile();
    if (dataArr !== undefined && dataArr) {
        const newDataArr = dataArr.filter((data) => data.id !== id);
        if (newDataArr.length !== dataArr.length) {
            await writeToFile({ tickets: newDataArr });
            return { status: 200, send: "Successfull Delete" };
        } else {
            console.log("NOT FOUND");
            return { status: 204, send: "Invalid ID" };
        }
    } else {
        console.log("COULDNT DELETE");
        return { status: 500, send: "COULDNT DELETE" };
    }
}
type TicketInput = Omit<Ticket, "id" | "status" | "assignee">;
export type Ticket = {
    id: number;
    title: string;
    description: string;
    status: "Pending" | "Completed";
    priority: "High" | "Medium" | "Low";
    assignee: string;
};
