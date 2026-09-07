import "./SummaryCard.css";
function SummaryCard({
    leaveType,
    totalLeaves,
    leavesTaken,
    leavesLeft,
    leavePercentage,
}: {
    leaveType: string;
    totalLeaves: number;
    leavesTaken: number;
    leavesLeft: number;
    leavePercentage: number;
}) {
    return (
        <>
            <div className="summaryCard">
                <div className="summaryTop">
                    <span className="leaveType">{leaveType} LEAVE</span>
                    <div className="leaveLeft">{leavesLeft} left</div>
                </div>
                <div className="summaryMid">
                    <div className="leaveCount">
                        <span>{leavesTaken}</span>
                        <span>/{totalLeaves}</span>
                    </div>
                    <div>Days used</div>
                </div>
                <div className="progressBar">
                    <div
                        style={{ width: `${leavePercentage}%` }}
                        className="leaveProgress"
                    ></div>
                </div>
                <div className="progressDesc">
                    {leavePercentage}% of allowance used
                </div>
            </div>
        </>
    );
}

export default SummaryCard;
