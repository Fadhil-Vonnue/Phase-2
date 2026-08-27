import ProjectCard from "./components/ProjectCards/projectCard";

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
export default function ListProjects() {
    if (projectCards.length === 0)
        return <div className="projectContainer">No Projects available</div>;
    const listItems = projectCards.map((project) => (
        <ProjectCard
            key={project.id}
            title={project.title}
            id={project.id}
            status={project.status}
            desc={project.desc}
        />
    ));
    return <div className="projectContainer">{listItems}</div>;
}
