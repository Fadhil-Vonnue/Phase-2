export type Role = "ADMIN" | "AGENT" | "USER";

export interface AuthenticatedUser {
    id: number;
    email: string;
    role: Role;
}
