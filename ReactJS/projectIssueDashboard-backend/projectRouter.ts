import express, {
    type Express,
    type NextFunction,
    type Request,
    type Response,
} from "express";
import cors from "cors";
// import { authenticate } from "./middleware/auth.ts";
const app: Express = express();
import { getProjects } from "./project.controller.ts";
import { createIssue, getIssue, getIssues } from "./issues.controller.ts";
import { validateUser } from "./utils.ts";
import { Router } from "express";
import { authenticate } from "./middleware/auth.ts";
// import * as controller from "./Project.repository.js";
export const ProjectRouter = Router();
ProjectRouter.use(authenticate);
app.get("/projects", async (req: Request, res: Response) => {
    const projectCards = await getProjects();
    if (projectCards.length === 0) {
        res.status(204).json(projectCards);
        return;
    }
    res.status(200).json(projectCards);
});

app.get("/user", async (req: Request, res: Response) => {
    const userData = req.user;
    res.status(200).json(userData);
});
app.get("/issues", async (req: Request, res: Response) => {
    const issueCards = await getIssues();
    if (issueCards.length === 0) {
        res.status(204).json([]);
        return;
    }
    res.status(200).json(issueCards);
});

app.get("/issues/:id", async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const issue = await getIssue(id);
    if (issue === null || issue === undefined) {
        res.status(204).json(issue);
        return;
    }
    res.status(200).json(issue);
});
app.post("/issues/create", async (req: Request, res: Response) => {
    const data = req.body;
    const requiredKeys = [
        "id",
        "priority",
        "status",
        "date",
        "desc",
        "labels",
        "assignee",
        "title",
        "project",
    ];

    if (requiredKeys.every((key) => key in data)) {
        const issue = await createIssue(data);
        if (issue === null) {
            res.status(500).send("BAD REQUEST");
            return;
        }
        res.status(200).json(issue);
    }
});
