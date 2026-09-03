import "./App.css";
import Header from "./components/Header/header";
import Projects from "./Pages/projects/project";
import Issues from "./Pages/Issues/issue";
import { Routes, Route } from "react-router";
import MainLayout from "./utils/MainLayout";
import NotFound from "./Pages/NotFound/NotFound";
import Login from "./Pages/Login/login";
import Profile from "./Pages/Profile/profile";
import Issue1 from "./Pages/Issue/issue";
import useDocumentTitle from "./utils/useDocumentTitle";
import ProtectedRoute from "./protectedRoute";
function App() {
    useDocumentTitle("Home Page");
    return (
        <>
            <Header />
            <main>
                <Routes>
                    {/* <SideBar />
                    <div className="mainContent"> */}
                    <Route path="/" element={<MainLayout />}>
                        <Route path="login" element={<Login />} />

                        <Route path="/" element={<ProtectedRoute />}>
                            <Route path="projects" element={<Projects />} />
                            <Route path="issues">
                                <Route index element={<Issues />} />
                                <Route path=":id" element={<Issue1 />} />
                            </Route>
                            <Route path="profile" element={<Profile />} />
                        </Route>
                    </Route>
                    <Route path="*" element={<NotFound />} />
                    {/* </div> */}
                </Routes>
            </main>
        </>
    );
}

export default App;
