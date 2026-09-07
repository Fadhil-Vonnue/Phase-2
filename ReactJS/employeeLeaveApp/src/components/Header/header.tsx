import "./Header.css";
function Header() {
    return (
        <>
            <header className="header">
                <div className="headerLeft">
                    <div className="logoBox">
                        <img src="./src/assets/logo.svg" alt="" />
                    </div>
                    <div className="title">LeaveTrack</div>
                </div>
                <div className="headerRight">
                    <div className="profileImg">
                        <img src="./src/assets/profile.svg" alt="" />
                    </div>
                    <div className="profileName">
                        <span>Jack Daniels</span>
                        <span>Product Designer</span>
                    </div>
                </div>
            </header>
        </>
    );
}

export default Header;
