import express, {
    type Express,
    type NextFunction,
    type Request,
    type Response,
} from "express";
import { ProjectRouter } from "./projectRouter.ts";
import cors from "cors";
import { authenticate } from "./middleware/auth.ts";
const app: Express = express();
import { getProjects } from "./project.controller.ts";
import { createIssue, getIssue, getIssues } from "./issues.controller.ts";
import { validateUser } from "./utils.ts";
export async function loginUserHandler(
    req: Request,
    res: Response,
    next: NextFunction
) {
    try {
        const data = req.body;
        if (
            data &&
            "email" in data &&
            data.email !== undefined &&
            "password" in data &&
            data.password !== undefined
        ) {
            const result = await validateUser(data);
            res.status(result.status).json(result.send);
        } else {
            res.status(400).json({ message: "Bad Request" });
        }
    } catch (err) {
        next(err);
    }
}
app.use(cors());
app.use(express.json());
app.get("/projects", authenticate, async (req: Request, res: Response) => {
    const projectCards = await getProjects();
    if (projectCards.length === 0) {
        res.status(204).json(projectCards);
        return;
    }
    res.status(200).json(projectCards);
});

app.get("/user", authenticate, async (req: Request, res: Response) => {
    const userData = req.user;
    
    res.status(200).json(userData);
});
app.get("/issues", authenticate, async (req: Request, res: Response) => {
    const issueCards = await getIssues();
    if (issueCards.length === 0) {
        res.status(204).json([]);
        return;
    }
    res.status(200).json(issueCards);
});

app.get("/issues/:id", authenticate, async (req: Request, res: Response) => {
    const id = Number(req.params.id);
    const issue = await getIssue(id);
    if (issue === null || issue === undefined) {
        res.status(204).json(issue);
        return;
    }
    res.status(200).json(issue);
});
app.post(
    "/issues/create",
    authenticate,
    async (req: Request, res: Response) => {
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
    }
);

app.post("/login", loginUserHandler);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    res.status(500).send();
});
app.listen(3000);
