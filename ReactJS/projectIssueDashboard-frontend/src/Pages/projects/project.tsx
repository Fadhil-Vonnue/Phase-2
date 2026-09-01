import ListProjects from "../../utils/projectList";
import useDocumentTitle from "../../utils/useDocumentTitle";
import { useProjects } from "./useProjects";
function Projects() {
    const { projectState, loadPages } = useProjects();
    useDocumentTitle("Project Page");
    return (
        <>
            <h2>Projects</h2>
            <ListProjects loadPages={loadPages} projectState={projectState} />
        </>
    );
}

export default Projects;
