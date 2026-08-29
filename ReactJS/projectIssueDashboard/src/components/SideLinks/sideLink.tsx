import "./sideLink.css";
// import { useNavigate } from "react-router";
import { NavLink } from "react-router";
function SideLink({ params }: { params: string }) {
    return (
        <>
            <NavLink
                to={`${params.toLowerCase()}`}
                id={`${params.toLowerCase()}-link`}
                className={({ isActive }) =>
                    isActive ? "sideBarLink active" : "sideBarLink"
                }
            >
                <img src="/src/assets/home.svg" className="svg" alt="nothing" />
                <span className="sideBarText">{params}</span>
            </NavLink>
        </>
    );
}

export default SideLink;
