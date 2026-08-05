export declare function readFromFile(filepath?: string): Promise<Ticket[] | undefined | false>;
export declare function writeToFile(data: Record<string, Ticket[] | undefined>, filepath?: string, option?: string): Promise<void>;
export declare function createTicket(ticket: TicketInput): Promise<void>;
export declare function listTickets(): Promise<void>;
export declare function viewTicket(id: number): Promise<void>;
export declare function assign(id: number, assignee: string): Promise<void>;
export declare function deleteTask(id: number): Promise<void>;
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
