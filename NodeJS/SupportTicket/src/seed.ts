import { prisma } from "./lib/prisma.js";
import bcrypt from "bcrypt";
async function main() {
    const password = await bcrypt.hash("defaulpass", 10);
    const allUsers = await prisma.tickets.findMany();
    console.log("All users:", JSON.stringify(allUsers, null, 2));
    await prisma.categories.createMany({
        data: [{ category: "TECHNICAL" }, { category: "GENERAL" }],
    });
    await prisma.customers.createMany({
        data: [
            { name: "Max", email: "max@gmail,com", password },
            { name: "Josh", email: "josh@gmail.com", password },
            { name: "John", email: "john@gmail.com", password },
        ],
    });
    await prisma.tickets.createMany({
        data: [
            {
                title: "Ticket-1",
                ticket_desc: "THIS IS THE DESC OF THE TICKET ONE",
                priority: "High",
                status: "open",
                cust_id: 1,
                category_id: 1,
            },
            {
                title: "Ticket-2",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 2,
                category_id: 2,
            },
            {
                title: "Ticket-3",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 2,
                category_id: 2,
            },
            {
                title: "Ticket-4",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 2,
                category_id: 2,
            },
            {
                title: "Ticket-5",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 1,
                category_id: 2,
            },
            {
                title: "Ticket-6",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 1,
                category_id: 2,
            },
            {
                title: "Ticket-7",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 2,
                category_id: 1,
            },
            {
                title: "Ticket-8",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 2,
                category_id: 1,
            },
            {
                title: "Ticket-9",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 2,
                category_id: 2,
            },
            {
                title: "Ticket-10",
                ticket_desc: "THIS IS THE DESC OF THE TICKET TWO",
                priority: "Low",
                status: "open",
                cust_id: 2,
                category_id: 2,
            },
        ],
    });
    await prisma.users.createMany({
        data: [
            {
                name: "user-1",
                email: "user1@gmail.com",
                password,
                role: "AGENT",
            },
            {
                name: "user-2",
                email: "user2@gmail.com",
                password,
                role: "AGENT",
            },
            {
                name: "admin-1",
                email: "admin1@gmail.com",
                password,
                role: "ADMIN",
            },
        ],
    });
    await prisma.comments.createMany({
        data: [
            {
                comment_text: "THIS IS THE COMMENT ONE ON TICKET ONE",
                ticket_id: 1,
            },
            {
                comment_text: "THIS IS THE COMMENT ONE ON TICKET TWO",
                ticket_id: 2,
            },
        ],
    });
    await prisma.assignments.createMany({
        data: [
            { ticket_id: 1, user_id: 2 },
            { ticket_id: 2, user_id: 1 },
            { ticket_id: 3, user_id: 2 },
            { ticket_id: 4, user_id: 2 },
            { ticket_id: 5, user_id: 2 },
            { ticket_id: 6, user_id: 1 },
        ],
    });
    await prisma.status_history.createMany({
        data: [
            {
                currentstatus: "done",
                previousstatus: "pending",
                ticket_id: 1,
                updatedby: 2,
            },
            {
                currentstatus: "done",
                previousstatus: "pending",
                ticket_id: 2,
                updatedby: 1,
            },
        ],
    });
    let allCategories = await prisma.categories.findMany();
    console.log("All categories:", JSON.stringify(allCategories, null, 2));
    let allCustomers = await prisma.customers.findMany();
    console.log("All categories:", JSON.stringify(allCustomers, null, 2));
    let allT = await prisma.tickets.findMany();
    console.log("All categories:", JSON.stringify(allT, null, 2));
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
