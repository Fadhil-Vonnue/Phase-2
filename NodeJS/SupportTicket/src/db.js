import dotenv from "dotenv";
dotenv.config();
import { Pool, Client } from "pg";
console.log(process.env.DB_HOST);
const { DB_HOST, DB_DATABASE, DB_PORT, DB_USER, DB_PASSWORD } = process.env;

export const pool = new Pool({
    host: DB_HOST,
    database: DB_DATABASE,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
});

console.log(await pool.query("SELECT * FROM supportticket.tickets"));

export const client = new Client({
    host: DB_HOST,
    database: DB_DATABASE,
    port: Number(DB_PORT),
    user: DB_USER,
    password: DB_PASSWORD,
});

await client.connect();
console.log(await client.query("SELECT NOW()"));
await client.end();
await pool.end();
