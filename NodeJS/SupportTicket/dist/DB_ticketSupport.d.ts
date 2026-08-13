import { Client } from "pg";
export declare const client: Client;
export declare function readFromDB(): Promise<Ticket[] | undefined | false>;
export declare function addToDB(data: TicketInput): Promise<void>;
export declare function createTicket(ticket: TicketInput): Promise<true | {
    status: number;
    send: string;
}>;
export declare function createCustomer(name: string): Promise<true | {
    status: number;
    send: string | undefined;
}>;
export declare function createCategories(category: string): Promise<true | {
    status: number;
    send: unknown;
}>;
export declare function listTickets(): Promise<{
    status: number;
    body: Ticket[];
    send?: undefined;
} | {
    status: number;
    send: string;
    body?: undefined;
}>;
export declare function viewTicket(id: number): Promise<{
    status: number;
    body: Ticket;
    send?: undefined;
} | {
    status: number;
    body: never[];
    send?: undefined;
} | {
    status: number;
    send: string | undefined;
    body?: undefined;
}>;
export declare function assign(id: number, assigneeID: number): Promise<true | {
    status: number;
    send: string | undefined;
}>;
export declare function updateStatus(id: number, status: "pending" | "completed"): Promise<true | {
    status: number;
    send: string | undefined;
}>;
export declare function deleteTask(id: number): Promise<{
    status: number;
    send: import("pg").QueryResult<any>;
} | {
    status: number;
    send: string | undefined;
}>;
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
export {};
