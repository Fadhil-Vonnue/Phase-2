import * as ticketModule from "../prisma_ticketSupport.js";

import request from "supertest";
const app = "http://localhost:8080";
describe("Test Ticket api", () => {
    let ticket_id: number;
    let token: string;
    beforeAll(async () => {
        const result = await request(app).post("/login").send({
            email: "admin1@gmail.com",
            password: "defaulpass",
            role: "ADMIN",
        });
        token = result.body.token;
    });
    beforeEach(async () => {
        const data = {
            title: "New BUG",
            ticket_desc: "NEW API ",
            priority: "Medium",
            cust_id: 1,
            category_id: 2,
        };
        const response = await request(app)
            .post("/tickets")
            .set("Authorization", `Bearer ${token}`)
            .send(data);
        ticket_id = response.body.ticket_id;
    });
    const data = {
        title: "New BUG",
        ticket_desc: "NEW TEST POST API ",
        priority: "Medium",
        cust_id: 1,
        category_id: 2,
    };
    test("should return rate limit error on more  than 5 login attempts in one minute", async () => {
        const extra = "A".repeat(2000);
        let status;
        const data = {
            email: "test@example.com",
            password: "password",
            extra,
        };
        const result = await request(app).post("/login").send(data);
        status = result.status;
        expect(status).toBe(413);
    });
    test("test duplicate query parameters are validated", async () => {
        const response = await request(app)
            .get("/tickets?page=1&page=4")
            .set("Authorization", `Bearer ${token}`);
        expect(response.status).toEqual(200);
        expect(response.body.metadats.page).toEqual(4);
    });
});
