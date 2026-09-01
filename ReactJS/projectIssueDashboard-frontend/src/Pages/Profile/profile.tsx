import useDocumentTitle from "../../utils/useDocumentTitle";
import "./profile.css";

function Profile() {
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
                                src="https://ca.slack-edge.com/TDJC5NQJ3-U0B7RQ8FHPE-fdffba925417-192"
                                alt="Profile"
                                className="profileImg"
                            />
                        </div>
                    </div>

                    <div className="profileData">
                        <h2>Benison Abraham</h2>
                        <p className="profileRole">Frontend Developer</p>

                        <div className="profileDetails">
                            <div>
                                <span>Name</span>
                                <p>Benison Abraham</p>
                            </div>

                            <div>
                                <span>Email</span>
                                <p>beniston@gmeail.com</p>
                            </div>

                            <div>
                                <span>Phone</span>
                                <p>+91 98124 43223</p>
                            </div>

                            <div>
                                <span>Location</span>
                                <p>Kozhikode, Kerala</p>
                            </div>

                            <div>
                                <span>Joined</span>
                                <p>June 2026</p>
                            </div>

                            <div>
                                <span>Department</span>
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
