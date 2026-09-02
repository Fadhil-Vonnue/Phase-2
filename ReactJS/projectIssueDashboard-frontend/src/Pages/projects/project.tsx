import ListProjects from "../../utils/projectList";
import useDocumentTitle from "../../utils/useDocumentTitle";
import { useProjects } from "./useProjects";
import { useContext } from "react";
import { AuthContext } from "../../AuthContext";
function Projects() {
    const { projectState, loadPages } = useProjects();
    const userData = useContext(AuthContext);
    useDocumentTitle("Project Page");
    return (
        <>
            <h2>
                Projects
                {userData?.userData
                    ? userData.userData.name
                        ? userData.userData.name
                        : "UNDEFINED"
                    : "UNDEFINESD"}
            </h2>
            <ListProjects loadPages={loadPages} projectState={projectState} />
        </>
    );
}

export default Projects;
