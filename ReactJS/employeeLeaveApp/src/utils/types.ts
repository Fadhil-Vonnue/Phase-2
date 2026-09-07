export interface leaveCard {
    leaveType: string;
    leaveDuration: number;
    leaveEndDate: string;
    leaveStartDate: string;
    leaveDesc: string;
    leaveStatus: "Approved" | "Pending" | "Rejected";
}
