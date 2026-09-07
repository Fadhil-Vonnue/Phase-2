import { type leaveCard } from "./types";
export function validateForm(formData: leaveCard) {
    const startDate = new Date(formData.leaveStartDate);
    const endDate = new Date(formData.leaveEndDate);
    if (startDate < endDate) {
        alert("END DATE CANT BE BEFORE START DATE");
        return false;
    }
    if (startDate < new Date()) {
        alert("Leave cannot be requested for today or previous dates");
        return false;
    }
    if (
        formData.leaveType === "" ||
        formData.leaveStartDate === "" ||
        formData.leaveEndDate === "" ||
        formData.leaveDesc === ""
    ) {
        alert("ALL FIELDS ARE REQUIRED");
        return false;
    }
}
