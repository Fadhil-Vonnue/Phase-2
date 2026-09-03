import { useEffect, useState } from "react";
type ProjectCard = {
    title: string;
    status: string;
    id: number;
    desc: string;
};
export function useProjects() {
    type ProjectState = {
        projectCards: ProjectCard[];
        isLoading: boolean;
        isError: boolean;
    };
    // const [isLoading, setLoading] = useState(true);
    // const [isError, setError] = useState(false);
    const [projectState, setProjectState] = useState<ProjectState>({
        projectCards: [],
        isLoading: true,
        isError: false,
    });

    function loadPages() {
        setProjectState((prev) => ({
            ...prev,
            isLoading: true,
            isError: false,
        }));
        fetchData();
    }

    function fetchData() {
        const token = sessionStorage.getItem("token");
        console.log(token);
        fetch(`${import.meta.env.VITE_URL}/projects`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch projects");
                }
                return res.json();
            })
            .then((data) => {
                setProjectState((prev) => ({
                    ...prev,
                    projectCards: data,
                    isError: false,
                }));
            })
            .catch(() =>
                setProjectState((prev) => ({ ...prev, isError: true }))
            )
            .finally(() =>
                setProjectState((prev) => ({ ...prev, isLoading: false }))
            );
    }

    useEffect(() => {
        fetchData();
    }, []);

    return {
        projectState,
        setProjectState,
        loadPages,
    };
}
