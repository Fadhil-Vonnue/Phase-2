import IssueCard from "./components/IssueCards/issueCard";

export default function List({
    list,
}: {
    list: {
        priority: string;
        status: string;
        id: number;
        desc: string;
        date: string;
    }[];
}) {
    if (list.length === 0)
        return <div className="issueContainer">No Issues available</div>;
    const listItems = list.map((issue) => {
        if (issue.status === "Active") {
            const date = new Date().getTime();
            const issueDate = new Date(issue.date).getTime();
            console.log(date, issueDate);
            return (
                <IssueCard
                    key={issue.id}
                    priority={issue.priority}
                    id={issue.id}
                    status={issue.status}
                    desc={issue.desc}
                    className=""
                    overdue={date > issueDate ? "overdue" : ""}
                />
            );
        }
        return (
            <IssueCard
                key={issue.id}
                priority={issue.priority}
                id={issue.id}
                status={issue.status}
                desc={issue.desc}
                className="completed"
                overdue=""
            />
        );
    });
    return <div className="issueContainer">{listItems}</div>;
}
