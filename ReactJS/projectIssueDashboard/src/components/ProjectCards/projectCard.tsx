import "./projectCard.css";
function ProjectCard({
    title,
    status,
    id,
    desc,
}: {
    title: string;
    status: string;
    id: number;
    desc: string;
}) {
    return (
        <>
            <div className="projectCard">
                <div className="projectTop">
                    <div className="projectID">
                        <span className="red">#{id}:</span> {title}
                    </div>
                    <div
                        className={`projectStatus ${status === "Active" ? "active" : "pending"} `}
                    >
                        {status}
                    </div>
                </div>
                <div className="projectDesc">{desc}</div>
            </div>
        </>
    );
}

export default ProjectCard;
