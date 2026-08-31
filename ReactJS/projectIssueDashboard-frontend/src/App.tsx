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
import { useState, useEffect } from "react";
import Issue1 from "./Pages/Issue/issue";
import { type Issue } from "./utils/types";

function App() {
    const [issueList, setIssueList] = useState<Issue[]>([]);
    const [isLoading, setLoading] = useState(true);
    const [isError, setError] = useState(false);
    function loadPages() {
        fetch("http://localhost:3000/issues")
            .then((res) => {
                if (!res.ok) {
                    setError(true);
                }
                return res.json();
            })
            .then((data) => {
                setError(false);
                setIssueList(data);
            })
            .catch(() => setError(true))
            .finally(() => {
                setLoading(false);
            });
    }
    useEffect(() => {
        loadPages();
    }, []);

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
                                        loadPages={loadPages}
                                        setLoading={setLoading}
                                        isError={isError}
                                        isLoading={isLoading}
                                        issueList={issueList}
                                        setIssueList={setIssueList}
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
