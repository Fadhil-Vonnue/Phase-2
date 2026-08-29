import "./App.css";
import Header from "./components/Header/header";
// import SideBar from "./components/Sidebar/sidebar";
// import ProjectCard from "./components/ProjectCards/projectCard";
// import IssueCard from "./components/IssueCards/issueCard";
// import ListProjects from "./projectList";
import Projects from "./Pages/projects/project";
import Issues from "./Pages/Issues/issue";
import { Routes, Route } from "react-router";
import MainLayout from "./MainLayout";
import NotFound from "./NotFound";
import Login from "./Pages/Login/login";
import Profile from "./Pages/Profile/profile";
import { issueCards } from "./types";
import { useState } from "react";
import Issue1 from "./Pages/Issue/issue";
// import Issue from "./Pages/Issue/issue";
// const projectCards: {
//     title: string;
//     status: string;
//     id: number;
//     desc: string;
// }[] = [
//     {
//         title: "Project Helios: API Gateway Engine",
//         id: 1,
//         status: "Active",
//         desc: "Core routing and authentication tier handling global cluster traffic.",
//     },
//     {
//         title: "Project Atlas: Telemetry Dashboard UI",
//         id: 2,
//         status: "Active",
//         desc: "React interface monitoring real-time server resource consumption metrics.",
//     },
//     {
//         title: "Project Nova: Decentralized Auth Service",
//         id: 3,
//         status: "Completed",
//         desc: "Security layer migrating legacy apps to OAuth2 stateless sessions.",
//     },
//     {
//         title: "Project Chronos: Streaming Data Pipeline",
//         id: 4,
//         status: "Active",
//         desc: "Kafka pipeline funneling application telemetry into BigQuery storage.",
//     },
//     {
//         title: "Project Aegis: CI Security Scanner",
//         id: 5,
//         status: "Completed",
//         desc: "Automated vulnerability engine scanning dependencies during builds.",
//     },
//     {
//         title: "Project Vortex: Elastic Search Index",
//         id: 6,
//         status: "Active",
//         desc: "Optimized database cluster improving text search latency times.",
//     },
//     {
//         title: "Project Titan: Global CDN Optimization",
//         id: 7,
//         status: "Active",
//         desc: "Media engine automating image processing and content delivery.",
//     },
//     {
//         title: "Project Aura: Omni-Channel Notification Hub",
//         id: 8,
//         status: "Completed",
//         desc: "Central notification service dispatching SMS, email, and push alerts.",
//     },
//     {
//         title: "Project Zephyr: Stripe Billing Integration",
//         id: 9,
//         status: "Completed",
//         desc: "Payment logic processing monthly enterprise subscription calculations.",
//     },
//     {
//         title: "Project Quantum: Analytics Processing Engine",
//         id: 10,
//         status: "Active",
//         desc: "Fast computation layer aggregating customer usage behaviors weekly.",
//     },
// ];
function App() {
    const [issueList, setIssueList] = useState(issueCards);
    return (
        <>
            <Header />
            <main>
                <Routes>
                    {/* <SideBar />
                    <div className="mainContent"> */}
                    <Route element={<MainLayout />}>
                        <Route path="projects" element={<Projects />} />
                        <Route path="issues">
                            <Route
                                index
                                element={
                                    <Issues
                                        issueList={issueList}
                                        setIssueList={setIssueList}
                                    />
                                }
                            />
                            <Route
                                path=":id"
                                element={<Issue1 issues={issueList} />}
                            />
                        </Route>

                        <Route path="profile" element={<Profile />} />
                    </Route>
                    <Route path="login" element={<Login />} />
                    <Route path="*" element={<NotFound />} />
                    {/* </div> */}
                </Routes>
            </main>
        </>
    );
}

export default App;
