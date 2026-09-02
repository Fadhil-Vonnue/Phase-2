import { AuthContext } from "../../AuthContext";
import "./avatar.css";
import { useContext } from "react";
function Avatar() {
    const userData = useContext(AuthContext);
    return (
        <>
            <div className="avatarDiv">
                <img
                    width={50}
                    src={userData?.userData?.avatar}
                    alt=""
                    className="avatar"
                />
            </div>
        </>
    );
}

export default Avatar;
