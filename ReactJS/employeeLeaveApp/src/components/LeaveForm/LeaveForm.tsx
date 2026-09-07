import "./LeaveForm.css";
import { type leaveCard } from "../../utils/types";
import { useState } from "react";
import { validateForm } from "../../utils/formValidate";
function LeaveForm({
    leaveList,
    setLeaveList,
}: {
    leaveList: leaveCard[];
    setLeaveList: (args: leaveCard[]) => void;
}) {
  
    function handleForm(e: React.SubmitEvent) {
        e.preventDefault();
        const startDate = new Date(formData.leaveStartDate).getTime();
        const endDate = new Date(formData.leaveEndDate).getTime();
        const valid = validateForm(formData);
        if (valid) {
            const leaveDuration =
                Math.abs(endDate - startDate) / (1000 * 60 * 60 * 24) + 1;
            const newData = { ...formData, leaveDuration };
            setFormData(newData);
            setLeaveList([...leaveList, newData]);
            setFormData({
                leaveType: "",
                leaveDuration: 0,
                leaveEndDate: "",
                leaveStartDate: "",
                leaveStatus: "Pending",
                leaveDesc: "",
            });
        }
    }
    const [formData, setFormData] = useState<leaveCard>({
        leaveType: "",
        leaveDuration: 0,
        leaveEndDate: "",
        leaveStartDate: "",
        leaveStatus: "Pending",
        leaveDesc: "",
    });
    return (
        <>
            <div className="leaveForm">
                <div className="leaveFormHeader">
                    <div className="leaveFormImg">
                        <img src="./src/assets/form.svg" alt="" />
                    </div>
                    <div className="leaveFormHeaderText">
                        <div>Request Leave</div>
                        <div>Submit a new leave application</div>
                    </div>
                </div>

                <div className="mainLeaveForm">
                    <form id="leaveForm" onSubmit={handleForm} action="">
                        <div className="inputFields">
                            <label htmlFor="leaveType">LEAVE TYPE</label>
                            <div className="inputField">
                                <input
                                    onChange={(e) =>
                                        setFormData({
                                            ...formData,
                                            leaveType: e.currentTarget.value,
                                        })
                                    }
                                    value={formData.leaveType}
                                    id="leaveType"
                                    name="leaveType"
                                    type="text"
                                />
                            </div>
                        </div>
                        <div className="inputFields">
                            <label htmlFor="">DURATION</label>
                            <div className="flex">
                                <div className="inputField">
                                    <label htmlFor="leaveStartDate">
                                        Start Date
                                    </label>
                                    <input
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                leaveStartDate:
                                                    e.currentTarget.value,
                                            })
                                        }
                                        value={formData.leaveStartDate}
                                        id="leaveStartDate"
                                        name="leaveStartDatee"
                                        type="date"
                                    />
                                </div>
                                <div className="inputField">
                                    <label htmlFor="leaveEndDate">
                                        End Date
                                    </label>
                                    <input
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                leaveEndDate:
                                                    e.currentTarget.value,
                                            })
                                        }
                                        value={formData.leaveEndDate}
                                        id="leaveEndDate"
                                        name="leaveEndDatee"
                                        type="date"
                                    />
                                </div>
                            </div>
                            <div className="inputFields">
                                <label htmlFor="leaveReason">
                                    REASON FOR ABSENCE
                                </label>
                                <div className="inputField">
                                    <textarea
                                        onChange={(e) =>
                                            setFormData({
                                                ...formData,
                                                leaveDesc:
                                                    e.currentTarget.value,
                                            })
                                        }
                                        value={formData.leaveDesc}
                                        placeholder="Briefly describe the reason for your leave request…"
                                        id="leaveReason"
                                        name="leaveReason"
                                    />
                                </div>
                            </div>
                        </div>
                        <input type="submit" />
                        <div className="formInfo">
                            Requests are reviewed within 2 business days. You'll
                            be notified by email.
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

export default LeaveForm;
