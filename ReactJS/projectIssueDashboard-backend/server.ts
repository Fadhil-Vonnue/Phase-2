import express, {
    type Express,
    type NextFunction,
    type Request,
    type Response,
} from "express";
import cors from "cors";
const app: Express = express();
import { getProjects } from "./project.controller.ts";
import { createIssue, getIssue, getIssues } from "./issues.controller.ts";
app.use(cors());
app.use(express.json());
app.get("/projects", async (req: Request, res: Response) => {
    const projectCards = await getProjects();
    if (projectCards.length === 0) {
        res.status(204).json(projectCards);
        return;
    }
    res.status(200).json(projectCards);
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

    console.log(
        requiredKeys.every((key) => key in data),
        "CRERATING"
    );
    if (requiredKeys.every((key) => key in data)) {
        const issue = await createIssue(data);
        if (issue === null) {
            res.status(500).send("BAD REQUEST");
            return;
        }
        res.status(200).json(issue);
    }
});
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log("ERROR MAXHHA");
    res.status(500).send();
});
app.listen(3000);
