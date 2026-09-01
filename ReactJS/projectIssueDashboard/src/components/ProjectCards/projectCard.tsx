import "./projectCard.css";
import Badge from "../Badge/badge";
function ProjectCard({
    title,
    status,
    id,
    desc,
    style,
}: {
    style: Record<string, number>;
    title: string;
    status: string;
    id: number;
    desc: string;
}) {
    return (
        <>
            <div style={style} className="projectCard">
                <div className="projectTop">
                    <div className="projectID">
                        <span className="red">#{id}:</span> {title}
                    </div>
                    <Badge
                        className={`${status === "Active" ? "Medium" : "Low"}`}
                        badgeName={status}
                    />
                </div>
                <div className="projectDesc">{desc}</div>
            </div>
        </>
    );
}

export default ProjectCard;
