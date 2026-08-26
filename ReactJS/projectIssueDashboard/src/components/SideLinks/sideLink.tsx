import "./sideLink.css";
function SideLink({ params }: { params: string }) {
    return (
        <>
            <div className="sideBarLink">
                <img src="/src/assets/home.svg" className="svg" alt="nothing" />
                <span className="sideBarText">{params}</span>
            </div>
        </>
    );
}

export default SideLink;
