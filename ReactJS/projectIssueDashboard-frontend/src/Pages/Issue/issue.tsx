import { useParams } from "react-router";
import { type Issue } from "../../utils/types";
import Badge from "../../components/Badge/badge";
import { useEffect, useState } from "react";
function Issue1() {
    const { id } = useParams();
    const [issue, setIssue] = useState<Issue | null>(null);
    useEffect(() => {
        fetch(`http://localhost:3000/issues/${id}`)
            .then((res) => res.json())
            .then((data) => {
                setIssue(data);
            })
            .catch((err) => console.log(err));
    }, [id]);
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
            <div className={`issueCard `}>
                <div className="issueTop">
                    <div className="issueLeft">
                        <div className="issueID">#{id}</div>
                        <div className="issuePriority">
                            <img
                                className="prioritySvg"
                                src={`./src/assets/${issue.priority.toLowerCase()}.svg`}
                                alt=""
                            />
                        </div>
                    </div>
                    <div className="issueRight">
                        {(date > issueDate ? "overdue" : "") === "" ? (
                            ""
                        ) : (
                            // <div className="overdue">Overdue</div>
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
