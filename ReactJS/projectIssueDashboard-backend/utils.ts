import jwt from "jsonwebtoken";
import { prisma } from "./lib/prisma.ts";
import bcrypt from "bcrypt";
export async function validateUser(data: { email: string; password: string }) {
    try {
        let res;
        let id, name, email, role;
        res = await prisma.users.findUnique({
            where: { email: data.email },
        });
        id = res?.id;
        name = res?.name;
        email = res?.email;
        if (res === null)
            return { status: 403, send: { message: "Account doesnt exist" } };
        const hashedRealPass = await bcrypt.hash(res.password, 10);
        const match = await bcrypt.compare(data.password, hashedRealPass);
        console.log(match, res.password, data.password);
        if (match && id && name && email) {
            const token = await generateJWT({ id, name, email });
            const { password, ...userData } = res;

            return {
                status: 200,
                send: { message: "Login successful", token, userData },
            };
        } else {
            return { status: 403, send: { message: "Password doesnt match" } };
        }
    } catch (err) {
        return { status: 500, send: err };
    }
}

export async function generateJWT(user: {
    id: number;
    name: string;
    email: string;
}) {
    const JWT_SECRET = process.env.JWT_SECRET || "secret";
    const token = jwt.sign(user, JWT_SECRET);
    return token;
}
