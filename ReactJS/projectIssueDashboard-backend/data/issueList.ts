export interface Issue {
    id: number;
    priority: string;
    status: string;
    date: string;
    desc: string;
    labels: string[];
    assignee: string;
    title: string;
    edit?: boolean;
    project: string;
}
export const issueCards: Issue[] = [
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
