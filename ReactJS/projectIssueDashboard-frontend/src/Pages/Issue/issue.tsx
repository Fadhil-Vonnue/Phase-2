import Badge from "../../components/Badge/badge";
import useDocumentTitle from "../../utils/useDocumentTitle";
import { useIssue } from "./useIssue";
function Issue1() {
    const { issue, id } = useIssue();
    useDocumentTitle(`Issue ${id}`);
    if (!issue) {
        return <h1>Issue not found</h1>;
    }
    const list = issue.labels.map((el) => {
        if (el !== "")
            return (
                <span key={crypto.randomUUID()} className="label">
                    {el}
                </span>
            );
    });
    const date = new Date().getTime();
    const issueDate = new Date(issue.date).getTime();
    return (
        <>
            <div className={`issueCard detail `}>
                <div className="issueTop">
                    <div className="issueLeft">
                        <div className="issueID">#{id}</div>
                        <div className="issuePriority">
                            <img
                                className="prioritySvg"
                                src={`../../src/assets/${issue.priority.toLowerCase()}.svg`}
                                alt=""
                            />
                        </div>
                    </div>
                    <div className="issueRight">
                        {(date > issueDate ? "overdue" : "") === "" ? (
                            ""
                        ) : (
                            <Badge className="High" badgeName="Overdue" />
                        )}
                        <Badge
                            className={`${issue.status === "Active" ? "Medium" : "Low"}`}
                            badgeName={issue.status}
                        />
                    </div>
                </div>
                <div className="issueTitle">Title: {issue.title}</div>
                <div className="issueProject">Project: {issue.project}</div>
                <div className="issueDue">Due Date: {issue.date}</div>
                <span className="assignee">Assignee: {issue.assignee}</span>
                <div className="labelContainer">{list}</div>
                <div className="issueDesc">{issue.desc}</div>
            </div>
        </>
    );
}

export default Issue1;
