import { Outlet } from "react-router";
import SideBar from "./components/Sidebar/sidebar";
function MainLayout() {
    return (
        <>
            {/* // <main> */}
            <SideBar />
            <div className="mainContent">
                <Outlet />
            </div>
            {/* </main> */}
        </>
    );
}

export default MainLayout;
