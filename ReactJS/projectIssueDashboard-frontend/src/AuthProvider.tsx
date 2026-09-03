import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router";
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
function AuthProvider({ children }: { children: React.ReactNode }) {
    const [userData, setUserData] = useState<UserData | null>(null);
    const [isLoading, setLoading] = useState(true);
    const navigate = useNavigate();
    function login(token: string, userData: UserData, rememberMe?: boolean) {
        if (rememberMe) localStorage.setItem("token", token);
        sessionStorage.setItem("token", token);
        setUserData(userData);
    }
    function logout() {
        sessionStorage.removeItem("token");
        localStorage.removeItem("token");
        navigate("/login");
        setUserData(null);
    }
    useEffect(() => {
        const token =
            sessionStorage.getItem("token") || localStorage.getItem("token");
        fetch(`${import.meta.env.VITE_URL}/user`, {
            headers: { Authorization: `Bearer ${token}` },
        })
            .then((res) => {
                if (!res.ok) throw new Error();
                return res.json();
            })
            .then((data) => {
                setUserData(data);
            })
            .catch(() => {
                setUserData(null);
            })
            .finally(() => setLoading(false));
    }, []);
    return (
        <>
            <AuthContext
                value={{ userData: userData, login, logout, isLoading }}
            >
                {children}
            </AuthContext>
        </>
    );
}

export default AuthProvider;
