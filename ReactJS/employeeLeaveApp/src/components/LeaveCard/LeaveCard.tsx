import "./LeaveCard.css";
import Badge from "../Badge/Badge";
function LeaveCard({
    leaveType,
    leaveDuration,
    leaveStartDate,
    leaveEndDate,
    leaveStatus,
}: {
    leaveType: string;
    leaveDuration: number;
    leaveStartDate: string;
    leaveEndDate: string;
    leaveStatus: string;
}) {
    return (
        <>
            <div className="leaveCard">
                <div className="leaveCardColumn">
                    <div className="colorBand"></div>
                    {leaveType}
                </div>
                <div className="leaveCardColumn">
                    {leaveStartDate}
                    <img width={16} src="./src/assets/arrow.svg" alt="" />
                    {leaveEndDate}
                </div>
                <div className="leaveCardColumn">{leaveDuration} days</div>
                <div className="leaveCardColumn">
                    <Badge status={leaveStatus} />
                </div>
            </div>
        </>
    );
}

export default LeaveCard;
