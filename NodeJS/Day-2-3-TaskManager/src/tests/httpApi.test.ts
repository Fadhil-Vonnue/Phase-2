import request from "supertest";
import { server } from "../server";

describe("Test api", () => {
    test("should return response status 200 on GET /tasks", async () => {
        const response = await request(server).get("/tasks");
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on GET /invalid", async () => {
        const response = await request(server).get("/invalid");
        expect(response.status).toEqual(404);
    });
    test("should return response status 200 on GET /tasks:id", async () => {
        const response = await request(server).get("/tasks/:112");
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on POST /tasks without body", async () => {
        const response = await request(server).post("/tasks");
        expect(response.text).toBe("RECEIVED REQUEST WITHOUT BODY");
        expect(response.statusCode).toEqual(500);
    });
    test("should return response status 200 on Delete /tasks:id", async () => {
        const response = await request(server).delete("/tasks/:121");
        expect(response.status).toEqual(200);
    });
    test("should return response status 204 on Delete /tasks:id with ID NOT AVAILABLE", async () => {
        const response = await request(server).delete("/tasks/:561");
        expect(response.status).toEqual(204);
    });
    test("should return response status 404 on Delete /users:id ", async () => {
        const response = await request(server).delete("/users/:101");
        expect(response.status).toEqual(404);
    });
    test("should return response status 200 on POST /tasks", async () => {
        const response = await request(server).post("/tasks").send({
            description: "NEW API ",
        });
        expect(response.status).toEqual(200);
    });
    test("should return response status 200 on PATCH /tasks:id", async () => {
        const response = await request(server).patch("/tasks/:121").send({
            description: "PATCHED API RESPONSE ",
        });
        expect(response.status).toEqual(200);
    });
    test("should return response status 404 on PATCH /users:id", async () => {
        const response = await request(server).patch("/users/:121").send({
            description: "PATCHED API RESPONSE ",
        });
        expect(response.status).toEqual(404);
    });
    test("should return response status 404 on POST /users:id INVALID URL", async () => {
        const response = await request(server).post("/users/:121").send({
            description: "POSTED API RESPONSE ",
        });
        expect(response.status).toEqual(404);
    });
});
