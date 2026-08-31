import { prisma } from "./lib/prisma.ts";
import { type Issue } from "./data/issueList.ts";
export async function getIssues() {
    const issues = await prisma.issues.findMany();
    return issues;
}

export async function getIssue(id: number) {
    const issues = await prisma.issues.findUnique({ where: { id } });
    return issues;
}

export async function createIssue(data: Issue) {
    try {
        const issues = await prisma.issues.upsert({
            where: { id: data.id },
            update: data,
            create: data,
        });
        return issues;
    } catch (err) {
        console.log("INSIDE CATCH",err);
        return null;
    }
}
