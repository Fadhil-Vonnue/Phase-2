import SideLink from "../SideLinks/sideLink";
import "./sidebar.css";
function SideBar() {
    return (
        <>
            <div className="sideBar">
                <SideLink params="Login" />
                <SideLink params="Projects" />
                <SideLink params="Issues" />
                <SideLink params="Profile" />
            </div>
        </>
    );
}

export default SideBar;
