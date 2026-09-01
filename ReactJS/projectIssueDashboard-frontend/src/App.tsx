import "./App.css";
import Header from "./components/Header/header";
import Projects from "./Pages/projects/project";
import Issues from "./Pages/Issues/issue";
import { Routes, Route } from "react-router";
import MainLayout from "./utils/MainLayout";
import NotFound from "./Pages/NotFound/NotFound";
import Login from "./Pages/Login/login";
import Profile from "./Pages/Profile/profile";
// import { issueCards } from "./utils/types";
import Issue1 from "./Pages/Issue/issue";
import { useIssues } from "./Pages/Issues/useIssues";
import useDocumentTitle from "./utils/useDocumentTitle";

function App() {
    // const [issueList, setIssueList] = useState<Issue[]>([]);
    // const [isLoading, setLoading] = useState(true);
    // const [isError, setError] = useState(false);
    // function loadIssues() {
    //     setLoading(true);
    //     setError(false);
    //     fetchData();
    // }
    // function fetchData() {
    //     fetch("http://localhost:3000/issues")
    //         .then((res) => {
    //             if (!res.ok) {
    //                 setError(true);
    //             }
    //             return res.json();
    //         })
    //         .then((data) => {
    //             setError(false);
    //             setIssueList(data);
    //         })
    //         .catch(() => setError(true))
    //         .finally(() => {
    //             setLoading(false);
    //         });
    // }
    // useEffect(() => {
    //     fetchData();
    // }, []);
    const { projectState, loadIssues, setProjectState } = useIssues();
    useDocumentTitle("Home Page");
    return (
        <>
            <Header />
            <main>
                <Routes>
                    {/* <SideBar />
                    <div className="mainContent"> */}
                    <Route path="/" element={<MainLayout />}>
                        <Route path="projects" element={<Projects />} />
                        <Route path="issues">
                            <Route
                                index
                                element={
                                    <Issues
                                        loadIssues={loadIssues}
                                        projectState={projectState}
                                        setProjectState={setProjectState}
                                    />
                                }
                            />
                            <Route path=":id" element={<Issue1 />} />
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
