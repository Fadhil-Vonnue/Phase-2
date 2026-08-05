import { readFile, writeFile } from "node:fs/promises";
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
    } catch (err) {
        console.error(err);
    }
}
export async function listTickets() {
    try {
        const ticketArr = await readFromFile();
        if (ticketArr !== undefined && ticketArr) {
            for (let ticket of ticketArr) console.log(ticket);
        } else {
            console.log([]);
        }
    } catch (err) {
        console.error(err);
    }
}
export async function viewTicket(id: number) {
    const dataArr = await readFromFile();
    if (dataArr !== undefined && dataArr) {
        const data = dataArr.filter((el) => el.id === id)[0];
        if (data) console.log(data);
        else console.log([]);
    } else if (dataArr === undefined) {
        console.log([]);
    } else {
        console.log([]);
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
    } else {
        console.log("COULDNT ASSIGN");
    }
}
export async function deleteTask(id: number) {
    const dataArr = await readFromFile();
    if (dataArr !== undefined && dataArr) {
        const newDataArr = dataArr.filter((data) => data.id !== id);
        if (newDataArr.length !== dataArr.length)
            await writeToFile({ tickets: newDataArr });
        else {
            console.log("NOT FOUND");
        }
    } else {
        console.log("COULDNT DELETE");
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
const ticket: TicketInput = {
    title: "BUG",
    priority: "Medium",
    description: "BUG IN MY PC",
};
await createTicket(ticket);
await listTickets();
await viewTicket(111);
await assign(102, "Rahul");
await listTickets();
await deleteTask(102);
await listTickets();
