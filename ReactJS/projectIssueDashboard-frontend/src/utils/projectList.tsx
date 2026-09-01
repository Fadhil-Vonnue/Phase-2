import ProjectCard from "../components/ProjectCards/projectCard";
import Loading from "../components/Loading";
export default function ListProjects({
    projectState,
    loadPages,
}: {
    loadPages: () => void;
    projectState: {
        isError: boolean;
        isLoading: boolean;
        projectCards: {
            title: string;
            status: string;
            id: number;
            desc: string;
        }[];
    };
}) {
    if (projectState.isLoading) return <Loading />;
    if (projectState.isError)
        return (
            <>
                <div>Error occured while fetching</div>
                <button
                    onClick={() => {
                        loadPages();
                    }}
                >
                    Retry
                </button>
            </>
        );
    if (projectState.projectCards.length === 0)
        return <div className="projectContainer">No Projects available</div>;
    const listItems = projectState.projectCards.map((project, index) => (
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
