import IssueCard from "./components/IssueCards/issueCard";

const issueCards: {
    priority: string;
    status: string;
    id: number;
    desc: string;
    date: string;
}[] = [
    {
        priority: "Low",
        date: "01/15/2026",
        id: 1,
        status: "Active",
        desc: "Fix layout displacement and alignment issues inside global sidebar wrapper.",
    },
    {
        priority: "High",
        date: "03/12/2026",
        id: 2,
        status: "Completed",
        desc: "Patch expired session handling failure bypassing API token validations.",
    },
    {
        priority: "Medium",
        date: "05/01/2026",
        id: 3,
        status: "Active",
        desc: "Optimize full-text indexing latency to improve overall asset search speeds.",
    },
    {
        priority: "High",
        date: "02/28/2026",
        id: 4,
        status: "Completed",
        desc: "Investigate database connection leaks stalling backend data analytics ingestion.",
    },
    {
        priority: "Low",
        date: "08/14/2026",
        id: 5,
        status: "Active",
        desc: "Re-encode compression configurations across the asset content delivery network.",
    },
];

export default function List() {
    if (issueCards.length === 0)
        return <div className="issueContainer">No Issues available</div>;
    const listItems = issueCards.map((issue) => {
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
