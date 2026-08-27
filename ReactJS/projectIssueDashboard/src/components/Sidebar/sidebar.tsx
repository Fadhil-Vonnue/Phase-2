import SideLink from "../SideLinks/sideLink";
import "./sidebar.css";
function SideBar() {
    return (
        <>
            <div className="sideBar">
                <SideLink params="home" />
                <SideLink params="Projects" />
                <SideLink params="Issues" />
                <SideLink params="Profile" />
            </div>
        </>
    );
}

export default SideBar;
