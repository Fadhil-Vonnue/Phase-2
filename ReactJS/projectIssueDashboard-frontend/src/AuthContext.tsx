import { createContext } from "react";

type UserData = {
    email: string;
    name: string;
    role?: string;
    phone?: string;
    location?: string;
    joined?: Date;
    department?: string;
    avatar?: string;
};

type AuthContextType = {
    userData: UserData | null;
    login: (token: string, userData: UserData, rememberMe?: boolean) => void;
    logout: () => void;
    isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType | null>(null);
