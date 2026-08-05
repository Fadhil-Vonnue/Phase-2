import http from "node:http";
import * as taskModule from "./taskManager.js";

// export const server = http.createServer(async (request, response) => {
//     if (request.method == "GET") {
//         const regex = /^\/tasks\/([^/]+)$/;
//         const match = request!.url!.match(regex);
//         if (request.url === "/tasks") {
//             const body = await taskModule.listTasks();
//             if (body !== undefined) {
//                 response.setHeader("content-type", "application/json");
//                 response.write(JSON.stringify(body));
//                 response.end();
//             } else {
//                 response.statusCode = 204;
//                 response.end("CONTENT IS EMPTY");
//             }
//         } else if (match) {
//             const id = match[1].split(":")[1];
//             const body = await taskModule.listTasks(Number(id));
//             if (body !== undefined) {
//                 response.setHeader("content-type", "application/json");
//                 response.end(JSON.stringify(body));
//             } else {
//                 response.statusCode = 204;
//                 response.end("CONTENT IS EMPTY");
//             }
//         } else {
//             response.statusCode = 404;
//             response.end(JSON.stringify("PAGE NOT FOUND"));
//         }
//     } else if (request.method == "POST") {
//         let bodyArr: Buffer[] = [];
//         let body: string = "";
//         request.on("error", (err) => {
//             console.error(err);
//         });
//         request.on("data", (chunk) => {
//             bodyArr.push(chunk);
//         });
//         request.on("end", async () => {
//             body = Buffer.concat(bodyArr).toString().trim();
//             if (request.url === "/tasks") {
//                 if (body == "") {
//                     response.statusCode = 500;
//                     response.end("RECEIVED REQUEST WITHOUT BODY");
//                 } else {
//                     const jsonBody = await JSON.parse(body);
//                     await taskModule.addTask(jsonBody);
//                     response.statusCode = 200;
//                     response.end(JSON.stringify("SUCCESSFULLY ADDED"));
//                 }
//             } else {
//                 response.statusCode = 404;
//                 response.end(JSON.stringify("PAGE NOT FOUND"));
//             }
//         });
//     } else if (request.method == "DELETE") {
//         console.log("INDISE DELETE");
//         const regex = /^\/tasks\/([^/]+)$/;
//         const match = request!.url!.match(regex);
//         if (match) {
//             console.log("INDISE DELETE");
//             const id = match[1].split(":")[1];
//             const flag = await taskModule.deleteTask(Number(id));
//             if (flag) {
//                 response.statusCode = 200;
//                 response.end(JSON.stringify("SUCCESSFULLY DELETED TASK"));
//             } else {
//                 response.statusCode = 204;
//                 response.end(JSON.stringify("COULDNT FIND TASK WITH THAT ID"));
//             }
//         } else {
//             response.statusCode = 404;
//             response.end(JSON.stringify("PAGE NOT FOUND"));
//         }
//     } else if (request.method == "PATCH") {
//         let bodyArr: Buffer[] = [];
//         let body: string = "";
//         request.on("error", (err) => {
//             console.error(err);
//         });
//         request.on("data", (chunk) => {
//             bodyArr.push(chunk);
//         });
//         request.on("end", async () => {
//             body = Buffer.concat(bodyArr).toString().trim();
//             if (body == "") {
//                 response.statusCode = 500;
//                 response.end(JSON.stringify("RECEIVED REQUEST WITHOUT BODY"));
//             } else {
//                 let newBody = await JSON.parse(body);
//                 const regex = /^\/tasks\/([^/]+)$/;
//                 const match = request!.url!.match(regex);
//                 if (match) {
//                     const id = match[1].split(":")[1];
//                     const flag = await taskModule.updateTask({
//                         id: Number(id),
//                         description: newBody.description,
//                     });
//                     if (flag) {
//                         response.statusCode = 200;
//                         response.end(
//                             JSON.stringify("UPDATED TASK SUCCESSFULLY")
//                         );
//                     } else {
//                         response.statusCode = 204;
//                         response.end(JSON.stringify("INVALID TASK ID"));
//                     }
//                 } else {
//                     response.statusCode = 404;
//                     response.end(JSON.stringify("PAGE NOT FOUND"));
//                 }
//             }
//         });
//     } else {
//         response.statusCode = 404;
//         response.end(JSON.stringify("PAGE NOT FOUND"));
//     }
// });
// if (process.env.NODE_ENV !== "test") {
//     server.listen(8080);
// }

import express, {
    type NextFunction,
    type Request,
    type Response,
} from "express";
function errorHandler(
    err: Error,
    req: Request,
    res: Response,
    next: NextFunction
) {
    res.status(500);
    res.render("error", { error: err });
}
function logger(req: Request, res: Response, next: NextFunction) {
    console.log("LOGGED - ", req.method, req.body, req.params);
    next();
}
export const app = express();
app.use(express.json());
app.use(logger);
app.get(
    "/tasks{/:id}",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            if (req.params.id != undefined) {
                if (!Number.isNaN(Number(req.params.id))) {
                    const body = await taskModule.listTasks(
                        Number(req.params.id)
                    );
                    if (body !== undefined && body.length !== 0) {
                        res.json(body);
                    } else {
                        res.status(204).end("CONTENT IS EMPTY");
                    }
                } else {
                    next();
                }
            } else {
                const body = await taskModule.listTasks();
                if (body !== undefined) {
                    res.json(body);
                } else {
                    res.status(204).send("CONTENT IS EMPTY");
                }
            }
        } catch (err) {
            next(err);
        }
    }
);
app.post("/tasks", async (req: Request, res: Response, next: NextFunction) => {
    try {
        const body = req.body;
        if (body === undefined) {
            res.status(500).send("RECEIVED REQUEST WITHOUT BODY");
        } else {
            await taskModule.addTask(body);
            res.status(200).send("SUCCESSFULLY ADDED");
        }
    } catch (err) {
        next(err);
    }
});
app.delete(
    "/tasks/:id",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const flag = await taskModule.deleteTask(Number(req.params.id));
            if (flag) {
                res.status(200).end("SUCCESSFULLY DELETED TASK");
            } else {
                res.status(204).end("COULDNT FIND TASK WITH THAT ID");
            }
        } catch (err) {
            next(err);
        }
    }
);
app.patch(
    "/tasks/:id",
    async (req: Request, res: Response, next: NextFunction) => {
        try {
            const flag = await taskModule.updateTask({
                id: Number(req.params.id),
                description: req.body.description,
            });
            if (flag) {
                res.status(200).end("SUCCESSFULLY UPDATED TASK");
            } else {
                res.status(204).end("INVALID TASK ID");
            }
        } catch (err) {
            next(err);
        }
    }
);
function notFound(req: Request, res: Response, next: NextFunction) {
    res.status(404).send("Page not Found 404");
}
app.use(notFound);
app.use(errorHandler);
if (process.env.NODE_ENV !== "test") {
    app.listen(8080);
}
