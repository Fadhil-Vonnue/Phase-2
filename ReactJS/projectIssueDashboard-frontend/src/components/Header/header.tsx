import "./header.css";
import Avatar from "../Avatar/avatar";
import { useContext } from "react";
import { AuthContext } from "../../AuthContext";
function Header() {
    const context = useContext(AuthContext);
    return (
        <>
            <div className="header">
                <div className="titleContainer">
                    <h1>DashBoard</h1>
                </div>
                <div className="headerflex">
                    <Avatar />
                    <img
                        width={50}
                        onClick={() => context?.logout()}
                        src="./src/assets/logout.svg"
                        alt=""
                    />
                </div>
            </div>
        </>
    );
}

export default Header;
