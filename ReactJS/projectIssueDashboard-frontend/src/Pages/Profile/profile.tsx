import useDocumentTitle from "../../utils/useDocumentTitle";
import "./profile.css";
import { useContext } from "react";
import { AuthContext } from "../../AuthContext";
function Profile() {
    const userData = useContext(AuthContext);
    useDocumentTitle("Profile Page");
    return (
        <>
            <div className="profilePage">
                <h1>Profile</h1>
                <hr />

                <div className="profileInfo">
                    <div className="profileAvatar">
                        <div className="avatarContainer">
                            <img
                                width={200}
                                src={userData?.userData?.avatar}
                                className="profileImg"
                            />
                        </div>
                    </div>

                    <div className="profileData">
                        <h2>{userData?.userData?.name}</h2>
                        <p className="profileRole">
                            {userData?.userData?.role}
                        </p>

                        <div className="profileDetails">
                            <div>
                                <span>Name</span>
                                <p>{userData?.userData?.name}</p>
                            </div>

                            <div>
                                <span>Email</span>
                                <p>{userData?.userData?.email}</p>
                            </div>

                            <div>
                                <span>Phone</span>
                                <p>{userData?.userData?.phone}</p>
                            </div>

                            <div>
                                <span>Location</span>
                                <p>{userData?.userData?.location}</p>
                            </div>

                            <div>
                                <span>Joined</span>
                                <p>{userData?.userData?.location}</p>
                            </div>

                            <div>
                                <span>{userData?.userData?.department}</span>
                                <p>Trainee</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Profile;
