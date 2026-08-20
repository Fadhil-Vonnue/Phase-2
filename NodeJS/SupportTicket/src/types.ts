export type Role = "ADMIN" | "AGENT" | "CUSTOMER";

export interface AuthenticatedUser {
    id: number;
    email: string;
    role: Role;
}
