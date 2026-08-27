import "./issueModal.css";
interface Issue {
    id: number;
    priority: string;
    status: "Active" | "Completed";
    date: string;
    desc: string;
}
function IssueModal({
    issueList,
    setIssueList,
}: {
    issueList: Issue[];
    setIssueList: (newIssue: Issue[]) => void;
}) {
    function submitForm(e: React.SubmitEvent) {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const formData = new FormData(form);
        const formValues = Object.fromEntries(
            formData.entries()
        ) as unknown as Issue;
        console.log(formValues);
        const newIssue: Issue = {
            id: Number(formValues.id),
            priority: formValues.priority,
            status: "Active",
            date: String(formValues.date),
            desc: formValues.desc,
        };
        const newList = structuredClone(issueList);
        newList.push(newIssue);
        setIssueList(newList);
        const modal = document.querySelector(".issueModal") as HTMLElement;
        modal!.style.display = "none";
        document.body.style.overflow = "visible";
    }
    return (
        <>
            <div className="issueModal">
                <form onSubmit={submitForm}>
                    <label htmlFor="id">Issue ID</label>
                    <input type="number" name="id" id="id" />
                    <label htmlFor="priority">Priority</label>
                    <select name="priority" id="priority">
                        <option value="high">High</option>
                        <option value="medium" selected>
                            Medium
                        </option>
                        <option value="low">Low</option>
                    </select>
                    <label htmlFor="desc">Description</label>
                    <textarea name="desc" id="desc"></textarea>
                    <label htmlFor="date">Due Date</label>
                    <input type="date" name="date" id="date" />
                    <input type="submit" />
                </form>
            </div>
        </>
    );
}

export default IssueModal;
