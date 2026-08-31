import "./issueModal.css";
import * as z from "zod";
import { IssueZod } from "../../utils/types";
import { useState } from "react";
import { type Issue, type IssueInput } from "../../utils/types";

type IssueErrors = Partial<
    Record<keyof z.infer<typeof IssueZod>, { errors: string[] }>
>;

function IssueModal({
    formData,
    setFormData,
    issueList,
    setIssueList,
}: {
    formData: IssueInput;
    setFormData: (newIssue: IssueInput) => void;
    issueList: Issue[];
    setIssueList: (newIssue: Issue[]) => void;
}) {
    function closeModal() {
        const modal = document.querySelector(".issueModal") as HTMLElement;
        modal!.style.display = "none";
        document.body.style.overflow = "visible";
    }
    const [errorObject, setErrorObject] = useState<IssueErrors>({});
    async function submitForm(e: React.SubmitEvent) {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const formDatas = new FormData(form);
        const formValues = Object.fromEntries(
            formDatas.entries()
        ) as unknown as IssueInput;
        let maxId = 0;
        function validateForm(formValue: IssueInput) {
            const result = IssueZod.safeParse(formValue);
            return result;
        }
        issueList.map((el) => {
            if (el.id > maxId) maxId = el.id;
        });
        const newIssue1: IssueInput = {
            id: maxId + 1,
            priority: formValues.priority,
            status: "Active",
            date: String(formValues.date),
            desc: formValues.desc,
            labels: formValues.labels,
            assignee: formValues.assignee,
            title: formValues.title,
            project: formValues.project,
        };

        const res = validateForm(newIssue1);
        if (!res.success) {
            const errorTree = z.treeifyError(res.error);
            if (!(formData.edit && errorTree.properties?.date)) {
                setErrorObject(errorTree.properties || {});
                console.log(errorTree);
                return;
            }
        }

        fetch("http://localhost:3000/issues/create", {
            method: "POST",
            body: JSON.stringify({
                ...newIssue1,
                labels: formValues.labels.split(","),
                id: formData.edit ? formData.id : newIssue1.id,
            }),
            headers: { "Content-Type": "application/json" },
        }).then((res) => {
            console.log(res);
            console.log("CREATED");
        });
        console.log(formData);
        if (!formData.edit === true) {
            const newIssue: Issue = {
                id: maxId + 1,
                priority: formValues.priority,
                status: "Active",
                date: String(formValues.date),
                desc: formValues.desc,
                labels: formValues.labels.toUpperCase().split(","),
                assignee: formValues.assignee,
                title: formValues.title,
                project: formValues.project,
                edit: false,
            };

            const newList = structuredClone(issueList);
            newList.push(newIssue);
            setIssueList(newList);
        } else {
            const newList = issueList.map((el) => {
                if (el.id === formData.id) {
                    return { ...formData, labels: formData.labels.split(",") };
                }
                return el;
            });

            setFormData({ ...formData, edit: false });
            setIssueList(newList);
        }
        closeModal();
        setErrorObject({});
    }
    function formHandle(
        e: React.ChangeEvent<
            HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
        >
    ) {
        const dataElement = e.target as HTMLInputElement;
        const key = dataElement.id.split("-")[1];
        const value = dataElement.value;
        setFormData({ ...formData, [key]: value });
    }
    return (
        <>
            <div className="issueModal">
                <button className="closeModal" onClick={closeModal}>
                    X
                </button>
                <div className="issueForm">
                    <form onSubmit={submitForm}>
                        {/* <label htmlFor="id">Project ID</label>
                    <input
                        value={formData.id}
                        type="number"
                        name="id"
                        id="issue-id"
                        onChange={formHandle}
                    /> */}
                        <label htmlFor="issue-title">Title</label>
                        <input
                            value={formData.title}
                            type="text"
                            name="title"
                            id="issue-title"
                            onChange={formHandle}
                        />
                        {errorObject.title && (
                            <span className="errorField">
                                {errorObject.title.errors[0]}
                            </span>
                        )}
                        <label htmlFor="issue-project">Project</label>
                        <input
                            value={formData.project}
                            type="text"
                            name="project"
                            id="issue-project"
                            onChange={formHandle}
                        />
                        {errorObject.project && (
                            <span className="errorField">
                                {errorObject.project.errors[0]}
                            </span>
                        )}
                        <label htmlFor="issue-assignee">Assignee</label>
                        <input
                            value={formData.assignee}
                            type="text"
                            name="assignee"
                            id="issue-assignee"
                            onChange={formHandle}
                        />
                        {errorObject.assignee && (
                            <span className="errorField">
                                {errorObject.assignee.errors[0]}
                            </span>
                        )}
                        <label htmlFor="priority">Priority</label>
                        <select
                            value={formData.priority}
                            name="priority"
                            id="issue-priority"
                            onChange={formHandle}
                        >
                            <option value="high">High</option>
                            <option value="medium" selected>
                                Medium
                            </option>
                            <option value="low">Low</option>
                        </select>
                        {errorObject.priority && (
                            <span className="errorField">
                                {errorObject.priority.errors[0]}
                            </span>
                        )}
                        <label htmlFor="desc">Description</label>
                        <textarea
                            value={formData.desc}
                            name="desc"
                            id="issue-desc"
                            onChange={formHandle}
                        ></textarea>
                        {errorObject.desc && (
                            <span className="errorField">
                                {errorObject.desc.errors[0]}
                            </span>
                        )}
                        <label htmlFor="issue-labels">Labels</label>
                        <textarea
                            value={formData.labels}
                            name="labels"
                            id="issue-labels"
                            onChange={formHandle}
                        ></textarea>
                        {errorObject.labels && (
                            <span className="errorField">
                                {errorObject.labels.errors[0]}
                            </span>
                        )}
                        <label htmlFor="date">Due Date</label>
                        <input
                            value={formData.date}
                            type="date"
                            name="date"
                            id="issue-date"
                            onChange={formHandle}
                        />
                        {errorObject.date && (
                            <span className="errorField">
                                {errorObject.date.errors[0]}
                            </span>
                        )}
                        <input type="submit" />
                    </form>
                </div>
            </div>
        </>
    );
}

export default IssueModal;
