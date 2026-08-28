import "./App.css";
import Header from "./components/Header/header";
import SideBar from "./components/Sidebar/sidebar";
// import ProjectCard from "./components/ProjectCards/projectCard";
// import IssueCard from "./components/IssueCards/issueCard";
import ListProjects from "./projectList";
import List from "./issueList";
import IssueModal from "./components/Modal/issueModal";
import { useState } from "react";
import { type Issue } from "./types";
const issueCards: Issue[] = [
    {
        priority: "Low",
        date: "2026-01-15",
        id: 1,
        status: "Active",
        desc: "Fix layout displacement and alignment issues inside global sidebar wrapper.",
        labels: ["IT", "MERN"],
        assignee: "Rahul",
        title: "Telemetry Dashboard UI",
        project: "PROJECT 1",
    },
    {
        priority: "High",
        date: "2026-03-12",
        id: 2,
        status: "Active",
        desc: "Patch expired session handling failure bypassing API token validations.",
        labels: ["IT", "MERN"],
        assignee: "Rahul",
        title: "Telemetry Dashboard UI",
        project: "PROJECT 2",
    },
    {
        priority: "Medium",
        date: "2026-05-01",
        id: 3,
        status: "Active",
        desc: "Optimize full-text indexing latency to improve overall asset search speeds.",
        labels: ["IT", "MERN"],
        assignee: "Rahul",
        title: "Telemetry Dashboard UI",
        project: "PROJECT 3",
    },
    {
        priority: "High",
        date: "2026-02-28",
        id: 4,
        status: "Completed",
        desc: "Investigate database connection leaks stalling backend data analytics ingestion.",
        labels: ["IT", "MERN"],
        assignee: "Rahul",
        title: "Telemetry Dashboard UI",
        project: "PROJECT 4",
    },
    {
        priority: "Low",
        date: "2026-08-14",
        id: 5,
        status: "Active",
        desc: "Re-encode compression configurations across the asset content delivery network.",
        labels: ["IT", "MERN"],
        assignee: "Rahul",
        title: "Telemetry Dashboard UI",
        project: "PROJECT 5",
    },
];

const projectCards: {
    title: string;
    status: string;
    id: number;
    desc: string;
}[] = [
    {
        title: "Project Helios: API Gateway Engine",
        id: 1,
        status: "Active",
        desc: "Core routing and authentication tier handling global cluster traffic.",
    },
    {
        title: "Project Atlas: Telemetry Dashboard UI",
        id: 2,
        status: "Active",
        desc: "React interface monitoring real-time server resource consumption metrics.",
    },
    {
        title: "Project Nova: Decentralized Auth Service",
        id: 3,
        status: "Completed",
        desc: "Security layer migrating legacy apps to OAuth2 stateless sessions.",
    },
    {
        title: "Project Chronos: Streaming Data Pipeline",
        id: 4,
        status: "Active",
        desc: "Kafka pipeline funneling application telemetry into BigQuery storage.",
    },
    {
        title: "Project Aegis: CI Security Scanner",
        id: 5,
        status: "Completed",
        desc: "Automated vulnerability engine scanning dependencies during builds.",
    },
    {
        title: "Project Vortex: Elastic Search Index",
        id: 6,
        status: "Active",
        desc: "Optimized database cluster improving text search latency times.",
    },
    {
        title: "Project Titan: Global CDN Optimization",
        id: 7,
        status: "Active",
        desc: "Media engine automating image processing and content delivery.",
    },
    {
        title: "Project Aura: Omni-Channel Notification Hub",
        id: 8,
        status: "Completed",
        desc: "Central notification service dispatching SMS, email, and push alerts.",
    },
    {
        title: "Project Zephyr: Stripe Billing Integration",
        id: 9,
        status: "Completed",
        desc: "Payment logic processing monthly enterprise subscription calculations.",
    },
    {
        title: "Project Quantum: Analytics Processing Engine",
        id: 10,
        status: "Active",
        desc: "Fast computation layer aggregating customer usage behaviors weekly.",
    },
];
function App() {
    function showModal() {
        const modal = document.querySelector(".issueModal") as HTMLElement;
        modal!.style.display = "flex";
        window.scrollTo(0, 0);
        document.body.style.overflow = "hidden";
    }
    function openAccordion() {
        const accord = document.querySelector(".addIssue") as HTMLElement;
        accord!.classList.toggle("flex");
    }
    // function handleSearch(e: React.MouseEvent<HTMLButtonElement>) {
    //     const search = document.querySelector(
    //         ".searchbox input"
    //     ) as HTMLInputElement;
    //     const searchVal = search!.value;
    //     const data = issueList.filter((el) => {
    //         if (el.desc.toLowerCase().includes(searchVal.toLowerCase()))
    //             return true;
    //         return false;
    //     });
    //     setFilterValues(data);
    // }
    function filterIssue() {
        const searchVal = filterValues.search;
        const data = issueList.filter((el) => {
            if (el.desc.toLowerCase().includes(searchVal.toLowerCase()))
                if (
                    (el.priority === filterValues.priority ||
                        filterValues.priority === "") &&
                    (el.status === filterValues.status ||
                        filterValues.status === "")
                )
                    return true;
            return false;
        });

        switch (filterValues.sortField) {
            case "id": {
                if (filterValues.sortDirection === "asc")
                    data.sort((a, b) => a.id - b.id);
                else data.sort((a, b) => b.id - a.id);
                break;
            }
            case "priority": {
                const sortPriority: Record<string, number> = {
                    Low: 1,
                    Medium: 2,
                    High: 3,
                };
                if (filterValues.sortDirection === "asc")
                    data.sort(
                        (a, b) =>
                            sortPriority[a.priority] - sortPriority[b.priority]
                    );
                else
                    data.sort(
                        (a, b) =>
                            sortPriority[b.priority] - sortPriority[a.priority]
                    );
                break;
            }
            case "status": {
                const sortStatus: Record<string, number> = {
                    active: 1,
                    completed: 2,
                };
                if (filterValues.sortDirection === "asc")
                    data.sort(
                        (a, b) =>
                            sortStatus[a.status.toLowerCase()] -
                            sortStatus[b.status.toLowerCase()]
                    );
                else
                    data.sort(
                        (a, b) =>
                            sortStatus[b.status.toLowerCase()] -
                            sortStatus[a.status.toLowerCase()]
                    );
                break;
            }
            case "date": {
                if (filterValues.sortDirection === "asc")
                    data.sort(
                        (a, b) =>
                            new Date(a.date).getTime() -
                            new Date(b.date).getTime()
                    );
                else
                    data.sort(
                        (a, b) =>
                            new Date(b.date).getTime() -
                            new Date(a.date).getTime()
                    );
                break;
            }
        }
        console.log(data);
        return data;
    }
    function handleInput(text: string) {
        setFilterValues({ ...filterValues, search: text });
    }
    function showFilter() {
        document.querySelector(".filterAccordion")?.classList.toggle("flex");
    }
    function handleSort() {
        document.querySelector("#sortField")?.classList.toggle("flex");
        document
            .querySelector("#sortDirectionButton")
            ?.classList.toggle("flex");
    }
    function handleSortDirection(e: React.MouseEvent) {
        const parent = e.currentTarget as HTMLButtonElement;
        const img = parent.querySelector("img");
        img?.classList.toggle("flip");
        parent.dataset.id = parent.dataset.id === "desc" ? "asc" : "desc";
        setFilterValues({
            ...filterValues,
            sortDirection: parent.dataset.id,
        });
    }
    function resetHandler() {
        setFilterValues({
            search: "",
            priority: "",
            status: "",
            sortField: "id",
            sortDirection: "asc",
        });
    }
    const [formData, setFormData] = useState({
        priority: "Low",
        date: new Date().toISOString().split("T")[0],
        id: 1,
        status: "Active",
        desc: "",
        labels: "",
        assignee: "",
        title: "",
        project: "",
    });
    const [issueList, setIssueList] = useState(issueCards);
    const [filterValues, setFilterValues] = useState({
        search: "",
        priority: "",
        status: "",
        sortField: "id",
        sortDirection: "asc",
    });
    const newData = filterIssue();
    return (
        <>
            <Header />
            <main>
                <SideBar />
                <div className="mainContent">
                    <u>
                        <h2>Projects</h2>
                    </u>
                    <ListProjects list={projectCards} />
                    <div className="issueHeader">
                        <h2>Issues</h2>
                        <button onClick={openAccordion}>
                            <img
                                src="./src/assets/drawer.svg"
                                width={20}
                                height={20}
                                alt=""
                            />
                        </button>
                    </div>
                    <div className="addIssue">
                        <div className="searchboxtop">
                            <div className="searchbox">
                                <form action="">
                                    <input
                                        onChange={(e) =>
                                            handleInput(e.target.value)
                                        }
                                        value={filterValues.search}
                                        id="searchText"
                                        type="text"
                                        placeholder="Search"
                                    />
                                </form>
                            </div>
                            <button
                                onClick={() => {
                                    const search1 = document.getElementById(
                                        "searchText"
                                    ) as HTMLInputElement;
                                    setFilterValues({
                                        ...filterValues,
                                        search: search1.value,
                                    });
                                }}
                                className="searchbutton"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="white"
                                    height="24"
                                    viewBox="0 0 24 24"
                                    width="24"
                                >
                                    <path d="M11 2a9 9 0 105.641 16.01.966.966 0 00.152.197l3.5 3.5a1 1 0 101.414-1.414l-3.5-3.5a1 1 0 00-.197-.153A8.96 8.96 0 0020 11a9 9 0 00-9-9Zm0 2a7 7 0 110 14 7 7 0 010-14Z" />
                                </svg>
                            </button>
                        </div>
                        <button onClick={handleSort} className="sortBut">
                            <img
                                src="./src/assets/sort.svg"
                                width={25}
                                height={25}
                                alt=""
                            />
                        </button>
                        <div className="flexbox">
                            <select
                                onChange={(e) =>
                                    setFilterValues({
                                        ...filterValues,
                                        sortField: e.target.value,
                                    })
                                }
                                value={filterValues.sortField}
                                name="sortField"
                                id="sortField"
                            >
                                <option value="id" selected>
                                    Id
                                </option>
                                <option value="date">Date</option>
                                <option value="status">Status</option>
                                <option value="priority">Priority</option>
                            </select>
                            {/* <select
                                onChange={(e) =>
                                    setFilterValues({
                                        ...filterValues,
                                        sortDirection: e.target.value,
                                    })
                                }
                                value={filterValues.sortDirection}
                                name="sortDirection"
                                id="sortDirection"
                            >
                                <option value="asc" selected>
                                    ASC
                                </option>
                                <option value="desc">Desc</option>
                            </select> */}
                            <button
                                className="sortDirectionButton"
                                id="sortDirectionButton"
                                onClick={(e) => {
                                    handleSortDirection(e);
                                }}
                                data-id={filterValues.sortDirection}
                            >
                                <img
                                    src="./src/assets/arrow.svg"
                                    width={25}
                                    height={25}
                                    alt=""
                                />
                            </button>
                        </div>
                        <button onClick={showFilter} className="filterBut">
                            <img
                                src="./src/assets/fliter.svg"
                                width={25}
                                height={25}
                                alt=""
                            />
                        </button>
                        <button onClick={resetHandler}>Reset</button>
                        <button className="issueBut" onClick={showModal}>
                            Add Issue
                        </button>
                    </div>
                    <div className="filterAccordion">
                        <label htmlFor="filterPriority">Priority</label>
                        <select
                            value={filterValues.priority}
                            onChange={(e) => {
                                setFilterValues({
                                    ...filterValues,
                                    priority: e.target.value,
                                });
                                console.log(e.target.value);
                            }}
                            id="filterPriority"
                        >
                            <option value="" selected>
                                Select Priority
                            </option>
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <label htmlFor="filterStatus">Status</label>
                        <select
                            value={filterValues.status}
                            onChange={(e) => {
                                setFilterValues({
                                    ...filterValues,
                                    status: e.target.value,
                                });
                            }}
                            id="filterStatus"
                        >
                            <option value="" selected>
                                Select Status
                            </option>
                            <option value="Active">Active</option>
                            <option value="Completed">Completed</option>
                        </select>
                    </div>
                    <IssueModal
                        formData={formData}
                        setFormData={setFormData}
                        issueList={newData}
                        setIssueList={setIssueList}
                    />
                    <List
                        formData={formData}
                        setFormData={setFormData}
                        list={newData}
                    />
                </div>
            </main>
        </>
    );
}

export default App;
