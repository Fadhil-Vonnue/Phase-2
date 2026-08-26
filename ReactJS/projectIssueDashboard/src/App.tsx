import "./App.css";
import Header from "./components/Header/header";
import SideBar from "./components/Sidebar/sidebar";
import ProjectCard from "./components/ProjectCards/projectCard";
import IssueCard from "./components/IssueCards/issueCard";
function App() {
    return (
        <>
            <Header />
            <main>
                <SideBar />
                <div className="mainContent">
                    <u>
                        <h2>Projects</h2>
                    </u>
                    <div className="projectContainer">
                        <ProjectCard
                            title="Project1"
                            id={1}
                            status="Pending"
                            desc="THIS IS FIRST PROJECT"
                        />
                        <ProjectCard
                            title="Project1"
                            id={1}
                            status="Pending"
                            desc="THIS IS FIRST PROJECT"
                        />
                        <ProjectCard
                            title="Project1"
                            id={1}
                            status="Pending"
                            desc="THIS IS FIRST PROJECT"
                        />
                        <ProjectCard
                            title="Project1"
                            id={1}
                            status="Pending"
                            desc="THIS IS FIRST PROJECT"
                        />
                        <ProjectCard
                            title="Project1"
                            id={1}
                            status="Pending"
                            desc="THIS IS FIRST PROJECT"
                        />
                        <ProjectCard
                            title="Project1"
                            id={1}
                            status="Pending"
                            desc="THIS IS FIRST PROJECT"
                        />
                    </div>
                    <h2>Issues</h2>
                    <div className="issueContainer">
                        <IssueCard
                            priority="Low"
                            id={1}
                            status="Pending"
                            desc="THIS IS FIRST PROJECT"
                        />
                    </div>
                </div>
            </main>
        </>
    );
}

export default App;
