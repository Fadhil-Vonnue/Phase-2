import "./LeaveHistory.css";
import LeaveCard from "../LeaveCard/LeaveCard";
import { type leaveCard } from "../../utils/types";
function LeaveHistory({
    length,
    leaveList,
    filterValues,
    setFilterValues,
}: {
    length: number;
    filterValues: {
        searchTerm: string;
        searchStatus: string;
        searchType: string;
        page: number;
    };
    setFilterValues: (args: {
        searchTerm: string;
        searchStatus: string;
        searchType: string;
        page: number;
    }) => void;
    leaveList: leaveCard[];
}) {
    const list = leaveList.map((el) => {
        return (
            <LeaveCard
                leaveType={el.leaveType}
                leaveDuration={el.leaveDuration}
                leaveEndDate={el.leaveEndDate}
                leaveStartDate={el.leaveStartDate}
                leaveStatus={el.leaveStatus}
            />
        );
    });
    // console.log(
    //     filterValues.page,
    //     length,
    //     leaveList.length,
    //     leaveList,
    //     list.length
    // );
    return (
        <>
            <div className="leaveHistory">
                <div className="leaveHistoryTop">
                    <span>Leave History</span>
                    <span>FY 2026</span>
                </div>
                <div className="leaveHistoryColumns">
                    <span className="leaveHistoryColumn">LEAVE TYPE</span>
                    <span className="leaveHistoryColumn">REQUESTED DATES</span>
                    <span className="leaveHistoryColumn">TOTAL DAYS</span>
                    <span className="leaveHistoryColumn">STATUS</span>
                </div>

                {list.length === 0 ? <div>No Leaves</div> : list}
                <div className="leaveHistoryBottom">
                    <span>
                        Showing {(filterValues.page - 1) * 8 + leaveList.length}{" "}
                        of {length} records
                    </span>
                    <div className="changePages">
                        <button
                            onClick={() => {
                                if (filterValues.page - 1 !== 0)
                                    setFilterValues({
                                        ...filterValues,
                                        page: filterValues.page - 1,
                                    });
                            }}
                        >
                            <svg
                                width="3"
                                height="6"
                                viewBox="0 0 3 6"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M2.60796 5.23294H1.7216L4.20213e-06 2.67612V2.5909H0.971595L2.60796 5.23294ZM2.60796 -1.40667e-05L0.971595 2.64203H4.20213e-06V2.5568L1.7216 -1.40667e-05H2.60796Z"
                                    fill="#99A1AF"
                                />
                            </svg>
                        </button>
                        <div className="pageNo">{filterValues.page}</div>
                        <button
                            onClick={() => {
                                if (
                                    length -
                                        ((filterValues.page - 1) * 8 +
                                            leaveList.length) !==
                                    0
                                )
                                    setFilterValues({
                                        ...filterValues,
                                        page: filterValues.page + 1,
                                    });
                            }}
                        >
                            <svg
                                width="3"
                                height="6"
                                viewBox="0 0 3 6"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M4.20213e-06 5.23294L1.63637 2.5909H2.60796V2.67612L0.886368 5.23294H4.20213e-06ZM4.20213e-06 -1.40667e-05H0.886368L2.60796 2.5568V2.64203H1.63637L4.20213e-06 -1.40667e-05Z"
                                    fill="#99A1AF"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default LeaveHistory;
