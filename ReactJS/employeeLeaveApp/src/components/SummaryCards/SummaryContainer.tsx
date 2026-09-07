import "./SummaryContainer.css";
import SummaryCard from "../SummaryCard/SummaryCard";
import type { leaveCard } from "../../utils/types";
function SummaryContainer({ leaveList }: { leaveList: leaveCard[] }) {
    let annualLeave = 0;
    let sickLeave = 0;
    let studyLeave = 0;
    leaveList.map((el) => {
        if (el.leaveType === "ANNUAL LEAVE" && el.leaveStatus === "Approved")
            annualLeave += 1;
        else if (el.leaveType === "SICK LEAVE" && el.leaveStatus === "Approved")
            sickLeave += 1;
        else if (
            el.leaveType === "STUDY LEAVE" &&
            el.leaveStatus === "Approved"
        )
            studyLeave += 1;
        return;
    });
    return (
        <>
            <div className="summaryContainer">
                <SummaryCard
                    leavePercentage={Math.floor((annualLeave / 20) * 100)}
                    leaveType="ANNUAL"
                    leavesLeft={20 - annualLeave}
                    totalLeaves={20}
                    leavesTaken={annualLeave}
                />
                <SummaryCard
                    leavePercentage={Math.floor((sickLeave / 7) * 100)}
                    leaveType="SICK "
                    leavesLeft={7 - sickLeave}
                    totalLeaves={7}
                    leavesTaken={sickLeave}
                />
                <SummaryCard
                    leavePercentage={Math.floor((studyLeave / 3) * 100)}
                    leaveType="STUDY"
                    leavesLeft={3 - studyLeave}
                    totalLeaves={3}
                    leavesTaken={studyLeave}
                />
            </div>
        </>
    );
}

export default SummaryContainer;
