import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router";
function AuthProvider({ children }: { children: React.ReactNode }) {
    const [userData, setUserData] = useState(null);
    const [isLoading, setLoading] = useState(true);
    const navigate = useNavigate();
    function login(token: string, rememberMe?: boolean) {
        if (rememberMe) localStorage.setItem("token", token);
        sessionStorage.setItem("token", token);
    }
    function logout() {
        sessionStorage.removeItem("token");
        localStorage.removeItem("token");
        navigate("/login");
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
            .catch(() => console.log("HEHEHEH"))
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
