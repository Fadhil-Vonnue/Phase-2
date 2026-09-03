export interface AuthenticatedUser {
    email: string;
    name: String;
    role?: String;
    phone?: String;
    location?: String;
    joined?: Date;
    department?: String;
    avatar?: String;
}
