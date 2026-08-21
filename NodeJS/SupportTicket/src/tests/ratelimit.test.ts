import { Result } from "pg";
import request from "supertest";
const app = "http://localhost:8080";
describe("Test Ticket api", () => {
    let ticket_id: number;
    let token: string;
    beforeAll(async () => {
        const result = await request(app).post("/login").send({
            email: "josh@gmail.com",
            password: "defaulpass",
            role: "CUSTOMER",
        });
        token = result.body.token;
    });
    test("should return rate limit error on more  than 5 login attempts in one minute", async () => {
        let status;
        for (let i = 0; i < 6; i++) {
            const result = await request(app).post("/login").send({
                email: "admin1@gmail.com",
                password: "defaulpass",
                role: "ADMIN",
            });
            status = result.status;
        }
        expect(status).toBe(429);
    });
    test("should return rate limit error on more than 50 requests on other api endpoints", async () => {
        let status;
        for (let i = 0; i < 51; i++) {
            const response = await request(app)
                .get("/tickets")
                .set("Authorization", `Bearer ${token}`);
            status = response.status;
        }
        expect(status).toBe(429);
    });
});
