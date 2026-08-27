import "./issueCard.css";
function IssueCard({
    priority,
    status,
    id,
    desc,
}: {
    priority: string;
    status: string;
    id: number;
    desc: string;
}) {
    return (
        <>
            <div className="issueCard">
                <div className="issueTop">
                    <div className="issueID">id:{id}</div>
                <div className="issueRight">
                        <div className="issuePriority">
                            {priority}
                        </div>
                        <div className="issueStatus">{status}</div>
                    </div>
                </div>
                <div className="issueDesc">{desc}</div>
            </div>
        </>
    );
}

export default IssueCard;
