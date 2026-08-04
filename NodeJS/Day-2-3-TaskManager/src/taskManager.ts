import { error } from "node:console";
import { readFile, writeFile } from "node:fs/promises";
export async function readFromFile(
    filepath: string = "abc.json"
): Promise<Task[] | undefined> {
    try {
        const res = await readFile(filepath, "utf-8");
        const data = await JSON.parse(res);
        return data.tasks;
    } catch (err) {
        console.error(err);
    }
}
export async function writeToFile(
    data: Record<string, Task[] | undefined>,
    filepath: string = "abc.json",
    option: string = "utf-8"
) {
    try {
        await writeFile(filepath, JSON.stringify(data), "utf-8");
    } catch (err) {
        console.error(err);
    }
}
export async function addTask(jsonData: Task) {
    try {
        let dataArr = await readFromFile();
        let data = { tasks: dataArr };
        let maxID = 100;
        jsonData.status = "Pending";
        if (dataArr !== undefined) {
            dataArr.map((el) => {
                maxID = Math.max(maxID, el.id ? el.id : 0);
            });
            jsonData.id = maxID + 1;
            dataArr.push(jsonData);
        } else {
            jsonData.id = maxID;
            data = { tasks: [jsonData] };
        }
        await writeToFile(data);
        console.log("SUCCESSS");
    } catch (err) {
        console.error(err);
    }
}
export async function updateTask(jsonData: Task) {
    try {
        let flag = false;
        const data = await readFromFile();
        if (data != undefined) {
            data.map((el) => {
                if (el.id === jsonData.id) {
                    flag = true;
                    el.description = jsonData.description;
                }
                return el;
            });
            const data1 = { tasks: data };
            await writeToFile(data1);
            return flag;
        }
    } catch (err) {
        console.error(err);
    }
}
export async function listTasks(id?: number) {
    try {
        const data = await readFromFile();
        if (id != undefined) {
            const newData = data?.filter((el) => el.id == id);
            return newData;
        }
        if (data != undefined) {
            return data;
        }
    } catch (err) {
        console.error(err);
    }
}
export async function completeTask(id: number) {
    try {
        let flag = false;
        const data = await readFromFile();
        if (data != undefined) {
            data.map((el) => {
                if (el.id === id) {
                    flag = true;
                    el.status = "Completed";
                }
                return el;
            });
            const data1 = { tasks: data };
            await writeToFile(data1);
            return flag;
        }
    } catch (err) {
        console.error(err);
    }
}
export async function deleteTask(id: number) {
    try {
        let flag = false;
        const data = await readFromFile();
        if (data != undefined) {
            const newData = data.filter((el) => {
                if (el.id === id) flag = true;
                return el.id !== id;
            });
            const data1 = { tasks: newData };
            await writeToFile(data1);
            return flag;
        }
    } catch (err) {
        console.error(err);
    }
}
export async function filterTasks() {
    const data = await readFromFile();
    let obj: Record<string, Task[]> = {
        pending: [],
        completed: [],
    };
    if (data != undefined) {
        data.map((el) => {
            if (el.status === "Pending") obj["pending"].push(el);
            if (el.status === "Completed") obj["completed"].push(el);
            return el;
        });
        console.log(obj);
    }
}
export type Task = {
    id?: number;
    status?: "Pending" | "Completed";
    description: string;
};
const task1: Task = {
    status: "Pending",
    description: "HOLAAA",
};
