export declare function readFromFile(filepath?: string): Promise<Ticket[] | undefined | false>;
export declare function writeToFile(data: Record<string, Ticket[] | undefined>, filepath?: string, option?: string): Promise<void>;
export declare function createTicket(ticket: TicketInput): Promise<boolean>;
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
    send: string;
    body?: undefined;
}>;
export declare function assign(id: number, assignee: string): Promise<boolean>;
export declare function updateStatus(id: number, status: "Pending" | "Completed"): Promise<boolean>;
export declare function deleteTask(id: number): Promise<{
    status: number;
    send: string;
}>;
type TicketInput = Omit<Ticket, "id" | "status" | "assignee">;
export type Ticket = {
    id: number;
    title: string;
    description: string;
    status: "Pending" | "Completed";
    priority: "High" | "Medium" | "Low";
    assignee: string;
};
export {};
