import ProjectCard from "../components/ProjectCards/projectCard";
import Loading from "../components/Loading";
export default function ListProjects({
    isLoading,
    list,
}: {
    isLoading: boolean;
    list: {
        title: string;
        status: string;
        id: number;
        desc: string;
    }[];
}) {
    if (isLoading) return <Loading />;
    if (list.length === 0)
        return <div className="projectContainer">No Projects available</div>;
    const listItems = list.map((project, index) => (
        <ProjectCard
            style={{ "--i": index }}
            key={project.id}
            title={project.title}
            id={project.id}
            status={project.status}
            desc={project.desc}
        />
    ));
    return <div className="projectContainer">{listItems}</div>;
}
