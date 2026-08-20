// import * as ticketModule from "../prisma_ticketSupport.js";
// // import { app } from "../server";
// // import { jest } from "@jest/globals";
// import request from "supertest";
// const app = "http://localhost:8080";
// describe("Test Ticket api", () => {
//     let ticket_id: number;
//     let token: string;
//     beforeEach(async () => {
//         const result = await request(app).post("/login").send({
//             email: "ava@gmail.com",
//             password: "defaultpass",
//             role: "user",
//         });
//         token = result.body.token;
//         const data = {
//             title: "New BUG",
//             ticket_desc: "NEW API ",
//             priority: "Medium",
//             cust_id: 1,
//             category_id: 2,
//         };
//         const response = await request(app)
//             .post("/tickets")
//             .set("Authorization", `Bearer ${token}`)
//             .send(data);
//         ticket_id = response.body.ticket_id;
//     });
//     const data = {
//         title: "New BUG",
//         ticket_desc: "NEW TEST POST API ",
//         priority: "Medium",
//         cust_id: 1,
//         category_id: 2,
//     };
//     test("should return response status 200 on GET /tickets", async () => {
//         const response = await request(app)
//             .get("/tickets")
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(200);
//     });
//     test("should return response status 200 on GET /tickets?page=1&pageSize=2", async () => {
//         const response = await request(app)
//             .get("/tickets?page=1&pageSize=2")
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(200);
//         expect(response.body.data.length).toEqual(2);
//     });
//     test("should return response status 200 on GET /invalid", async () => {
//         const response = await request(app)
//             .get("/invalid")
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(404);
//     });
//     test("should return response status 200 on GET /tickets:id", async () => {
//         const response = await request(app)
//             .get("/tickets/3")
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(200);
//     });
//     test("should return response status 200 on POST /tickets without body", async () => {
//         const response = await request(app)
//             .post("/tickets")
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.text).toBe("Bad Request");
//         expect(response.statusCode).toEqual(400);
//     });
//     test("should return response status 200 on Delete /tickets:id", async () => {
//         const response = await request(app)
//             .delete(`/tickets/${ticket_id}`)
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(200);
//     });
//     test("should return response status 204 on Delete /tickets:id with ID NOT AVAILABLE", async () => {
//         const response = await request(app)
//             .delete("/tickets/561")
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(500);
//     });
//     test("should return response status 404 on Delete /users:id ", async () => {
//         const response = await request(app)
//             .delete("/users/101")
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(404);
//     });
//     test("should return response status 200 on POST /tickets", async () => {
//         const response = await request(app)
//             .post("/tickets")
//             .set("Authorization", `Bearer ${token}`)
//             .send(data);
//         expect(response.status).toEqual(200);

//         expect(response.body.ticket_id).toBe(ticket_id + 1);
//     });
//     test("should return response status 200 on PATCH /tickets:id", async () => {
//         const response = await request(app)
//             .patch("/tickets/status/3")
//             .set("Authorization", `Bearer ${token}`)
//             .send({
//                 status: "Completed",
//             });
//         expect(response.status).toEqual(200);
//         expect(response.body.status).toBe("Completed");
//     });

//     test("should return response status 200 on PATCH /tickets:id", async () => {
//         const response = await request(app)
//             .patch("/tickets/assign/3")
//             .set("Authorization", `Bearer ${token}`)
//             .send({
//                 assignee: 1,
//             })
//             .set("Authorization", `Bearer ${token}`);
//         expect(response.status).toEqual(200);
//     });
//     test("should return response status 404 on PATCH /users:id", async () => {
//         const response = await request(app)
//             .patch("/users/114")
//             .set("Authorization", `Bearer ${token}`)
//             .send({
//                 description: "PATCHED API RESPONSE ",
//             });
//         expect(response.status).toEqual(404);
//     });
//     test("should return response status 404 on POST /users:id INVALID URL", async () => {
//         const response = await request(app)
//             .post("/users/125")
//             .set("Authorization", `Bearer ${token}`)
//             .send({
//                 description: "POSTED API RESPONSE ",
//             });
//         expect(response.status).toEqual(404);
//     });
// });
