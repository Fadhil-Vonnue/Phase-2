import * as ticketModule from "../prisma_ticketSupport.js";
import { prisma } from "../lib/prisma.js";
import { AuthenticatedUser } from "../types.js";
afterAll(async () => {
    await prisma.$disconnect();
});
let tID: number;

beforeEach(async () => {
    const data = {
        title: "New BUG",
        ticket_desc: "NEW TEST POST API ",
        priority: "Medium",
        cust_id: 1,
        category_id: 2,
    };
    const res = await ticketModule.createTicket(data);
    if (typeof res.send !== "string") {
        tID = res.send.ticket_id;
    }
});
describe("RUN TESTS", () => {
    const data = {
        title: "New BUG",
        ticket_desc: "NEW TEST POST API ",
        priority: "Medium",
        cust_id: 1,
        category_id: 2,
    };
    const user: AuthenticatedUser = {
        id: 3,
        email: "admin1@gmail.com",
        role: "ADMIN",
    };
    test("TEST if createticket and add to DB works works", async () => {
        const res = await ticketModule.createTicket(data);
        if (typeof res.send !== "string") {
            tID = res.send.ticket_id;
        }
        expect(res.send).toEqual(expect.objectContaining(data));
    });
    test("TEST if list ticket works", async () => {
        const res = await ticketModule.listTickets();
        if (res.body) expect(res.body.at(-1)?.ticket_id).toBe(tID);
    });
    test("TEST if view ticket works", async () => {
        const res = await ticketModule.viewTicket(user, tID);
        if (res.body) expect(res.body).toEqual(expect.objectContaining(data));
    });
    test("TEST if delete ticket works", async () => {
        const res = await ticketModule.deleteTask(tID);
        if (res.send) expect(res.send).toEqual(expect.objectContaining(data));
    });
    test("TEST if update ticket status works", async () => {
        const res = await ticketModule.updateStatus(user, tID, "completed");
        if (res.bool) expect(res.send.status).toBe("completed");
    });
    test("TEST if assign ticket assignee works", async () => {
        const res = await ticketModule.assign(user, tID, 2);
        if (res.status === 200 && typeof res.res !== "string")
            expect(res.res.user_id).toBe(2);
    });
});
