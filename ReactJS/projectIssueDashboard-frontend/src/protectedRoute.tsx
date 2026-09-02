import { useContext } from "react";
import { AuthContext } from "./AuthContext";
import { Navigate, Outlet } from "react-router";
import Loading from "./components/Loading";
function ProtectedRoute() {
    const userData = useContext(AuthContext);
    if (userData?.isLoading) return <Loading />;
    if (!userData?.userData) {
        console.log("TRUEEE");
        return <Navigate to="/login" />;
    }
    return <Outlet />;
}
export default ProtectedRoute;
