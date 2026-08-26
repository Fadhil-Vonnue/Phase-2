import "./header.css";
import Avatar from "../Avatar/avatar";
function Header() {
    return (
        <>
            <div className="header">
                <div className="titleContainer">
                    <h1>DashBoard</h1>
                </div>
                <Avatar />
            </div>
        </>
    );
}

export default Header;
