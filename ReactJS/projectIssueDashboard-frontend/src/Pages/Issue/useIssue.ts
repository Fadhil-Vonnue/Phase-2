import { useParams } from "react-router";
import { type Issue } from "../../utils/types";
import { useEffect, useState } from "react";

export function useIssue() {
    const { id } = useParams();
    const [issue, setIssue] = useState<Issue | null>(null);
    useEffect(() => {
        const token = sessionStorage.getItem("token");
        fetch(`http://localhost:3000/issues/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        })
            .then((res) => res.json())
            .then((data) => {
                setIssue(data);
            })
            .catch((err) => console.log(err));
    }, [id]);

    return { id, issue };
}
