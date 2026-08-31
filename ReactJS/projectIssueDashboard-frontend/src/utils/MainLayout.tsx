import { Outlet } from "react-router";
import SideBar from "../components/Sidebar/sidebar";
function MainLayout() {
    return (
        <>
            <SideBar />
            <div className="mainContent">
                <Outlet />
            </div>
        </>
    );
}

export default MainLayout;
