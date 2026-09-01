import IssueCard from "../components/IssueCards/issueCard";
import { type IssueInput } from "./types";
import Loading from "../components/Loading";
import { type Issue } from "./types";
type ProjectState = {
    issueList: Issue[];
    isLoading: boolean;
    isError: boolean;
};
export default function List({
    loadIssues,
    list,
    formData,
    setFormData,
    projectState,
}: {
    projectState: ProjectState;
    loadIssues: () => void;
    formData: IssueInput;
    setFormData: (newIssue: IssueInput) => void;
    list: {
        priority: string;
        status: string;
        id: number;
        desc: string;
        date: string;
        labels: string[];
        assignee: string;
        title: string;
        project: string;
    }[];
}) {
    if (projectState.isLoading) return <Loading />;
    if (projectState.isError)
        return (
            <>
                <div>Error occured while fetching</div>
                <button
                    onClick={() => {
                        loadIssues();
                    }}
                >
                    Retry
                </button>
            </>
        );
    if (list.length === 0)
        return <div className="issueContainer">No Issues available</div>;
    const listItems = list.map((issue, index) => {
        if (issue.status === "Active") {
            const date = new Date().getTime();
            const issueDate = new Date(issue.date).getTime();
            return (
                <IssueCard
                    style={{ "--i": index }}
                    key={issue.id}
                    formData={formData}
                    setFormData={setFormData}
                    priority={issue.priority}
                    id={issue.id}
                    status={issue.status}
                    desc={issue.desc}
                    className=""
                    overdue={date > issueDate ? "overdue" : ""}
                    labels={issue.labels}
                    assignee={issue.assignee}
                    title={issue.title}
                    duedate={issue.date}
                    project={issue.project}
                />
            );
        }
        return (
            <IssueCard
                style={{ "--i": index }}
                key={issue.id}
                formData={formData}
                setFormData={setFormData}
                priority={issue.priority}
                id={issue.id}
                status={issue.status}
                desc={issue.desc}
                className="completed"
                overdue=""
                labels={issue.labels}
                assignee={issue.assignee}
                title={issue.title}
                duedate={issue.date}
                project={issue.project}
            />
        );
    });
    return <div className="issueContainer">{listItems}</div>;
}
