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
                    <div className="projectID">id:{id}</div>
                    <div className="projectTitle">
                        <u>{title}</u>
                    </div>
                    <div className="projectStatus">{status}</div>
                </div>
                <div className="projectDesc">{desc}</div>
            </div>
        </>
    );
}

export default ProjectCard;
