import * as ticketModule from "../ticketSupport";
import { app } from "../server";
import request from "supertest";
describe("Test Ticket api", () => {
    test("should return response status 200 on GET /tickets", async () => {
        const response = await request(app).get("/tickets");
        console.log(response);
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on GET /invalid", async () => {
        const response = await request(app).get("/invalid");
        expect(response.status).toEqual(404);
    });
    test("should return response status 200 on GET /tickets:id", async () => {
        const response = await request(app).get("/tickets/101");
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on POST /tickets without body", async () => {
        const response = await request(app).post("/tickets");
        expect(response.text).toBe("Bad Request");
        expect(response.statusCode).toEqual(400);
    });
    test("should return response status 200 on Delete /tickets:id", async () => {
        const response = await request(app).delete("/tickets/114");
        expect(response.status).toEqual(200);
    });
    test("should return response status 204 on Delete /tickets:id with ID NOT AVAILABLE", async () => {
        const response = await request(app).delete("/tickets/561");
        expect(response.status).toEqual(204);
    });
    test("should return response status 404 on Delete /users:id ", async () => {
        const response = await request(app).delete("/users/101");
        expect(response.status).toEqual(404);
    });
    test("should return response status 200 on POST /tickets", async () => {
        const response = await request(app).post("/tickets").send({
            title: "New BUG",
            description: "NEW API ",
            priority: "Medium",
        });
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on PATCH /tickets:id", async () => {
        const response = await request(app).patch("/tickets/status/114").send({
            status: "Completed",
        });
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on PATCH /tickets:id", async () => {
        const response = await request(app).patch("/tickets/assign/114").send({
            assignee: "Rahul",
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
