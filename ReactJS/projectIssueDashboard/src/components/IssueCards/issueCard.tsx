import "./issueCard.css";
function IssueCard({
    priority,
    status,
    id,
    desc,
    className,
    overdue,
}: {
    priority: string;
    status: string;
    id: number;
    desc: string;
    className: string;
    overdue: string;
}) {
    return (
        <>
            <div className={`issueCard ${className}`}>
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
                            <div className="overdue">Overdue</div>
                        )}
                        <div className="issueStatus">{status}</div>
                    </div>
                </div>
                <div className="issueDesc">{desc}</div>
            </div>
        </>
    );
}

export default IssueCard;
