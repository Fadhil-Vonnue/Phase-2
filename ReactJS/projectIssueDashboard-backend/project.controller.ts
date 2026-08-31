import { prisma } from "./lib/prisma.ts";
export async function getProjects() {
    const projects = await prisma.projects.findMany();
    return projects;
}
