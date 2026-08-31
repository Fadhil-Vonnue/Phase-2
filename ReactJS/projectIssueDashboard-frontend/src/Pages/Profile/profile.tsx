import "./profile.css";
function Profile() {
    return (
        <>
            <div className="profilePage">
                <h1>Profile</h1>
                <hr />
                <div className="profileInfo">
                    <div className="profileAvatar">
                        <div className="avatarContainer">
                            <img
                                src="./src/assets/charamam.png"
                                alt=""
                                className="charamam"
                            />
                            <img
                                width={200}
                                src="https://ca.slack-edge.com/TDJC5NQJ3-U0B7RQ8FHPE-fdffba925417-192"
                                alt=""
                                className="profileImg"
                            />
                        </div>
                    </div>
                    <div className="profileData"></div>
                </div>
            </div>
        </>
    );
}

export default Profile;
