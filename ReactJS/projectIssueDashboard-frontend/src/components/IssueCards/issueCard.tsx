import "./issueCard.css";
import { type IssueInput } from "../../utils/types";
import Badge from "../Badge/badge";
import { useNavigate } from "react-router";

function IssueCard({
    style,
    priority,
    status,
    id,
    desc,
    className,
    overdue,
    labels,
    assignee,
    title,
    duedate,
    project,
    setFormData,
}: {
    style: Record<string, number>;
    formData: IssueInput;
    setFormData: (newIssue: IssueInput) => void;
    priority: string;
    status: string;
    id: number;
    desc: string;
    className: string;
    overdue: string;
    labels: string[];
    assignee: string;
    title: string;
    project: string;
    duedate: string;
}) {
    const navigate = useNavigate();
    const list = labels.map((el) => {
        if (el !== "")
            return (
                <span key={crypto.randomUUID()} className="label">
                    {el}
                </span>
            );
    });
    function showIssue() {
        navigate(`${id}`);
    }
    function editHandler() {
        setFormData({
            priority,
            date: duedate,
            id,
            status,
            desc,
            labels: labels.join(","),
            assignee,
            title,
            project,
            edit: true,
        });
        const modal = document.querySelector(".issueModal") as HTMLElement;
        modal!.style.display = "flex";
        window.scrollTo(0, 0);
        document.body.style.overflow = "hidden";
    }
    return (
        <>
            <div
                style={style}
                onClick={showIssue}
                className={`issueCard ${className}`}
            >
                <div className="issueTop">
                    <div className="issueLeft">
                        <div className="issueID">#{id}</div>
                        <div className="issuePriority">
                            <img
                                className="prioritySvg"
                                src={`./src/assets/${priority.toLowerCase()}.svg`}
                                alt=""
                            />
                        </div>
                    </div>
                    <div className="issueRight">
                        {overdue === "" ? (
                            ""
                        ) : (
                            // <div className="overdue">Overdue</div>
                            <Badge className="High" badgeName="Overdue" />
                        )}
                        <Badge
                            className={`${status === "Active" ? "Medium" : "Low"}`}
                            badgeName={status}
                        />
                        <button
                            onClick={editHandler}
                            className="issueEdit flexbox"
                        >
                            <img
                                src="./src/assets/edit.svg"
                                width={20}
                                height={20}
                                alt=""
                            />
                        </button>
                    </div>
                </div>
                <div className="issueTitle">Title: {title}</div>
                <div className="issueProject">Project: {project}</div>
                <div className="issueDue">Due Date: {duedate}</div>
                <span className="assignee">Assignee: {assignee}</span>
                <div className="labelContainer">{list}</div>
                <div className="issueDesc">{desc}</div>
            </div>
        </>
    );
}

export default IssueCard;
