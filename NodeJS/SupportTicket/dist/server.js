import express from "express";
import * as ticketModule from "./ticketSupport.js";
const app = express();
app.use(express.json());
app.get("/tickets{/:id}", async (req, res, next) => {
    try {
        if (req.params.id === undefined) {
            const result = await ticketModule.listTickets();
            // res.status(result.status).send(result.body);
            next();
        }
        else {
            const result = await ticketModule.viewTicket(Number(req.params.id));
            res.status(result.status).send(result.body);
        }
    }
    catch (err) {
        next(err);
    }
});
app.post("/tickets", async (req, res, next) => {
    try {
        const data = req.body;
        if (data) {
            const result = await ticketModule.createTicket(data);
            if (result)
                res.status(200).send("Successfully Added");
            else
                res.status(500).send("Internal server error");
        }
        else {
            res.status(500).send("Request received without body");
        }
    }
    catch (err) {
        next(err);
    }
});
app.patch("/tickets/status/:id", async (req, res, next) => {
    try {
        const data = req.body;
        if (req.params.id !== undefined &&
            !Number.isNaN(Number(req.params.id))) {
            if (data.status !== undefined) {
                await ticketModule.updateStatus(Number(req.params.id), data.status);
                res.status(200).send("Successfully updated");
            }
            else {
            }
        }
        else {
            res.status(500).send("Bad Request");
        }
    }
    catch (err) {
        next(err);
    }
});
app.patch("/tickets/assign/:id", async (req, res, next) => {
    try {
        const data = req.body;
        if (req.params.id !== undefined &&
            !Number.isNaN(Number(req.params.id))) {
            if (data.assignee !== undefined) {
                const result = await ticketModule.assign(Number(req.params.id), data.assignee);
                if (result)
                    res.status(200).send("Successfully Assigned");
                else
                    res.status(500).send("Internal server error");
            }
            else {
            }
        }
        else {
            res.status(500).send("Bad Request");
        }
    }
    catch (err) {
        next(err);
    }
});
app.delete("/tasks/:id", async (req, res, next) => {
    try {
        if (req.params.id !== undefined &&
            !Number.isNaN(Number(req.params.id))) {
            const result = await ticketModule.deleteTask(Number(req.params.id));
            res.status(result.status).send(result.send);
        }
        else {
            res.status(500).send("Bad Request");
        }
    }
    catch (err) {
        next(err);
    }
});
app.use(onNotFound);
app.use(errorHandler);
function errorHandler(err, req, res, next) {
    res.status(500).send("Bad Request");
}
function onNotFound(req, res, next) {
    res.status(404).send("PAGE NOT FOUND");
}
app.listen(8080);
