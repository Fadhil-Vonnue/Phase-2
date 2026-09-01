import { useState, useEffect } from "react";
import { type Issue } from "../../utils/types";
export function useIssues() {
    // const [issueList, setIssueList] = useState<Issue[]>([]);
    type ProjectState = {
        issueList: Issue[];
        isLoading: boolean;
        isError: boolean;
    };
    // const [isLoading, setLoading] = useState(true);
    // const [isError, setError] = useState(false);
    const [projectState, setProjectState] = useState<ProjectState>({
        issueList: [],
        isLoading: true,
        isError: false,
    });
    function loadIssues() {
        setProjectState((prev) => ({
            ...prev,
            isLoading: true,
            isError: false,
        }));
        fetchData();
    }
    function fetchData() {


        fetch("http://localhost:3000/issues")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Network response was not ok");
                }
                return res.json();
            })
            .then((data) => {
                setProjectState((prev) => ({
                    ...prev,
                    issueList: data,
                    isError: false,
                }));
            })
            .catch(() => {
                setProjectState((prev) => ({ ...prev, isError: true }));
            })
            .finally(() => {
                setProjectState((prev) => ({ ...prev, isLoading: false }));
            });
    }

    useEffect(() => {
        fetchData();
    }, []);
    return {
        projectState,
        setProjectState,
        loadIssues,
    };
}
