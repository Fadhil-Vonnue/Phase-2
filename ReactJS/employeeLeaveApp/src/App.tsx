import Header from "./components/Header/header";
import "./App.css";
import SummaryContainer from "./components/SummaryCards/SummaryContainer.tsx";
import LeaveForm from "./components/LeaveForm/LeaveForm.tsx";
import LeaveHistory from "./components/LeaveHistory/LeaveHistory.tsx";
import { useState } from "react";
import { type leaveCard } from "./utils/types.ts";
import Filters from "./components/Filters/filters.tsx";
function App() {
    const leaveListHistory: leaveCard[] = [
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Approved",
            leaveDesc: "Annual leave for personal vacation.",
        },
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Pending",
            leaveDesc: "Annual leave requested for a family vacation.",
        },
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Rejected",
            leaveDesc: "Annual leave requested for personal reasons.",
        },
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Pending",
            leaveDesc: "Annual leave for a planned personal trip.",
        },
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Approved",
            leaveDesc: "Annual leave for rest and personal commitments.",
        },
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Pending",
            leaveDesc: "Annual leave for a family event.",
        },
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Rejected",
            leaveDesc: "Annual leave requested for personal travel.",
        },
        {
            leaveType: "ANNUAL LEAVE",
            leaveDuration: 5,
            leaveEndDate: "2026-07-18",
            leaveStartDate: "2026-07-14",
            leaveStatus: "Approved",
            leaveDesc: "Annual leave for a planned holiday.",
        },
    ];
    const [leaveList, setLeaveList] = useState(leaveListHistory);
    const [filterValues, setFilterValues] = useState({
        searchTerm: "",
        searchStatus: "",
        searchType: "",
        page: 1,
    });
    function filteredValues() {
        let data = leaveList;
        if (filterValues.searchTerm !== "")
            data = leaveList.filter((el) => {
                if (
                    el.leaveDesc
                        .toLowerCase()
                        .includes(filterValues.searchTerm.toLowerCase())
                ) {
                    return el;
                }
            });
        if (filterValues.searchType !== "")
            data = data.filter((el) => {
                if (el.leaveType === filterValues.searchType) return el;
            });
        if (filterValues.searchStatus !== "")
            data = data.filter((el) => {
                if (el.leaveStatus === filterValues.searchStatus) return el;
            });
        return {
            length: data.length,
            data: data.slice(
                (filterValues.page - 1) * 8,
                (filterValues.page - 1) * 8 + 8
            ),
        };
    }
    const { data, length } = filteredValues();

    return (
        <>
            <Header />
            <div className="mainContent">
                <div className="heroTitle">
                    <div>Leave Management</div>
                    <div>
                        Manage your leave requests and manage your remaining
                        allowances
                    </div>
                </div>
                <div className="mainContainer">
                    <div className="leftContent">
                        <SummaryContainer leaveList={leaveList} />
                        <Filters
                            filterValues={filterValues}
                            setFilterValues={setFilterValues}
                        />
                        <LeaveHistory
                            length={length}
                            setFilterValues={setFilterValues}
                            filterValues={filterValues}
                            leaveList={data}
                        />
                    </div>
                    <div className="rightContent">
                        <LeaveForm
                            setLeaveList={setLeaveList}
                            leaveList={leaveList}
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default App;
