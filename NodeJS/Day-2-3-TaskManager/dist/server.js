import http from "node:http";
import * as taskModule from "./taskManager";
export const server = http.createServer(async (request, response) => {
    if (request.method == "GET") {
        const regex = /^\/tasks\/([^/]+)$/;
        const match = request.url.match(regex);
        if (request.url === "/tasks") {
            const body = await taskModule.listTasks();
            if (body !== undefined) {
                response.setHeader("content-type", "application/json");
                response.write(JSON.stringify(body));
                response.end();
            }
            else {
                response.statusCode = 204;
                response.end("CONTENT IS EMPTY");
            }
        }
        else if (match) {
            const id = match[1].split(":")[1];
            const body = await taskModule.listTasks(Number(id));
            if (body !== undefined) {
                response.setHeader("content-type", "application/json");
                response.end(JSON.stringify(body));
            }
            else {
                response.statusCode = 204;
                response.end("CONTENT IS EMPTY");
            }
        }
        else {
            response.statusCode = 404;
            response.end(JSON.stringify("PAGE NOT FOUND"));
        }
    }
    else if (request.method == "POST") {
        let bodyArr = [];
        let body = "";
        request.on("error", (err) => {
            console.error(err);
        });
        request.on("data", (chunk) => {
            bodyArr.push(chunk);
        });
        request.on("end", async () => {
            body = Buffer.concat(bodyArr).toString().trim();
            if (request.url === "/tasks") {
                if (body == "") {
                    response.statusCode = 500;
                    response.end("RECEIVED REQUEST WITHOUT BODY");
                }
                else {
                    const jsonBody = await JSON.parse(body);
                    await taskModule.addTask(jsonBody);
                    response.statusCode = 200;
                    response.end(JSON.stringify("SUCCESSFULLY ADDED"));
                }
            }
            else {
                response.statusCode = 404;
                response.end(JSON.stringify("PAGE NOT FOUND"));
            }
        });
    }
    else if (request.method == "DELETE") {
        console.log("INDISE DELETE");
        const regex = /^\/tasks\/([^/]+)$/;
        const match = request.url.match(regex);
        if (match) {
            console.log("INDISE DELETE");
            const id = match[1].split(":")[1];
            const flag = await taskModule.deleteTask(Number(id));
            if (flag) {
                response.statusCode = 200;
                response.end(JSON.stringify("SUCCESSFULLY DELETED TASK"));
            }
            else {
                response.statusCode = 204;
                response.end(JSON.stringify("COULDNT FIND TASK WITH THAT ID"));
            }
        }
        else {
            response.statusCode = 404;
            response.end(JSON.stringify("PAGE NOT FOUND"));
        }
    }
    else if (request.method == "PATCH") {
        let bodyArr = [];
        let body = "";
        request.on("error", (err) => {
            console.error(err);
        });
        request.on("data", (chunk) => {
            bodyArr.push(chunk);
        });
        request.on("end", async () => {
            body = Buffer.concat(bodyArr).toString().trim();
            if (body == "") {
                response.statusCode = 500;
                response.end(JSON.stringify("RECEIVED REQUEST WITHOUT BODY"));
            }
            else {
                let newBody = await JSON.parse(body);
                const regex = /^\/tasks\/([^/]+)$/;
                const match = request.url.match(regex);
                if (match) {
                    const id = match[1].split(":")[1];
                    const flag = await taskModule.updateTask({
                        id: Number(id),
                        description: newBody.description,
                    });
                    if (flag) {
                        response.statusCode = 200;
                        response.end(JSON.stringify("UPDATED TASK SUCCESSFULLY"));
                    }
                    else {
                        response.statusCode = 204;
                        response.end(JSON.stringify("INVALID TASK ID"));
                    }
                }
                else {
                    response.statusCode = 404;
                    response.end(JSON.stringify("PAGE NOT FOUND"));
                }
            }
        });
    }
    else {
        response.statusCode = 404;
        response.end(JSON.stringify("PAGE NOT FOUND"));
    }
});
if (process.env.NODE_ENV !== "test") {
    server.listen(8080);
}
