import * as z from "zod";
//    id: number;
//     priority: string;
//     status: string;
//     date: string;
//     desc: string;
//     labels: string;
//     assignee: string;
//     title: string;
//     edit?: boolean;
export const IssueZod = z.object({
    id: z.number(),
    priority: z.string().nonempty(),
    status: z.string().nonempty(),
    date: z
        .string()
        .nonempty()
        .refine(
            (value) => {
                const newDate = new Date(value).getTime();
                const currDate = new Date().getTime();
                console.log(currDate, newDate, "HEYEYYE", currDate > newDate);
                if (currDate > newDate) return false;
                else return false;
            },
            { message: "Due date can't be an older date" }
        ),
    desc: z.string().nonempty(),
    labels: z
        .string()
        .nonempty()
        .refine(
            (value) => {
                return !value.split(",").some((label) => label.trim() === "");
            },
            {
                message: "Labels cannot contain empty values",
            }
        ),
    assignee: z.string().nonempty(),
    title: z.string().nonempty(),
    edit: z.boolean().optional(),
    project: z.string().nonempty(),
});
export interface Issue {
    id: number;
    priority: string;
    status: string;
    date: string;
    desc: string;
    labels: string[];
    assignee: string;
    title: string;
    edit?: boolean;
    project: string;
}
export interface IssueInput {
    id: number;
    priority: string;
    status: string;
    date: string;
    desc: string;
    labels: string;
    assignee: string;
    title: string;
    edit?: boolean;
    project: string;
}
