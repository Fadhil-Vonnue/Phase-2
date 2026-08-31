import { prisma } from "../lib/prisma.ts";
async function seedData() {
    await prisma.issues.createMany({
        data: [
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
        ],
    });
    await prisma.projects.createMany({
        data: [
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
        ],
    });
}
seedData()
    .then(() => console.log("COMPLETED"))
    .finally(async () => {
        await prisma.$disconnect();
    });
