import * as ticketModule from "../prisma_ticketSupport.js";
// import { app } from "../server";
// import { jest } from "@jest/globals";
import request from "supertest";
const app = "http://localhost:8080";
describe("Test Ticket api", () => {
    let ticket_id: number;
    beforeEach(async () => {
        const data = {
            title: "New BUG",
            ticket_desc: "NEW API ",
            priority: "Medium",
            cust_id: 1,
            category_id: 2,
        };
        const response = await request(app).post("/tickets").send(data);
        ticket_id = response.body.ticket_id;
    });
    const data = {
        title: "New BUG",
        ticket_desc: "NEW TEST POST API ",
        priority: "Medium",
        cust_id: 1,
        category_id: 2,
    };
    test("should return response status 200 on GET /tickets", async () => {
        const response = await request(app).get("/tickets");
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on GET /tickets?page=1&pageSize=2", async () => {
        const response = await request(app).get("/tickets?page=1&pageSize=2");
        expect(response.status).toEqual(200);
        expect(response.body.data.length).toEqual(2);
    });
    test("should return response status 200 on GET /invalid", async () => {
        const response = await request(app).get("/invalid");
        expect(response.status).toEqual(404);
    });
    test("should return response status 200 on GET /tickets:id", async () => {
        const response = await request(app).get("/tickets/3");
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on POST /tickets without body", async () => {
        const response = await request(app).post("/tickets");
        expect(response.text).toBe("Bad Request");
        expect(response.statusCode).toEqual(400);
    });
    test("should return response status 200 on Delete /tickets:id", async () => {
        const response = await request(app).delete(`/tickets/${ticket_id}`);
        expect(response.status).toEqual(200);
    });
    test("should return response status 204 on Delete /tickets:id with ID NOT AVAILABLE", async () => {
        const response = await request(app).delete("/tickets/561");
        expect(response.status).toEqual(500);
    });
    test("should return response status 404 on Delete /users:id ", async () => {
        const response = await request(app).delete("/users/101");
        expect(response.status).toEqual(404);
    });
    test("should return response status 200 on POST /tickets", async () => {
        const response = await request(app).post("/tickets").send(data);
        expect(response.status).toEqual(200);

        expect(response.body.ticket_id).toBe(ticket_id + 1);
    });
    test("should return response status 200 on PATCH /tickets:id", async () => {
        const response = await request(app).patch("/tickets/status/3").send({
            status: "Completed",
        });
        expect(response.status).toEqual(200);
        expect(response.body.status).toBe("Completed");
    });

    test("should return response status 200 on PATCH /tickets:id", async () => {
        const response = await request(app).patch("/tickets/assign/3").send({
            assignee: 1,
        });
        expect(response.status).toEqual(200);
    });
    test("should return response status 404 on PATCH /users:id", async () => {
        const response = await request(app).patch("/users/114").send({
            description: "PATCHED API RESPONSE ",
        });
        expect(response.status).toEqual(404);
    });
    test("should return response status 404 on POST /users:id INVALID URL", async () => {
        const response = await request(app).post("/users/125").send({
            description: "POSTED API RESPONSE ",
        });
        expect(response.status).toEqual(404);
    });
});
