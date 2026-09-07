import "./Badge.css";
function Badge({ status }: { status: string }) {
    return (
        <>
            <div className={`badge ${status.toLowerCase()}`}>
                <div className="badgeDot"></div>
                <span>{status}</span>
            </div>
        </>
    );
}

export default Badge;
