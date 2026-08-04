import { readFile, writeFile } from "node:fs/promises";
export async function readFromFile(filepath = "abc.json") {
    try {
        const res = await readFile(filepath, "utf-8");
        const data = await JSON.parse(res);
        return data.tasks;
    }
    catch (err) {
        console.error(err);
    }
}
export async function writeToFile(data, filepath = "abc.json", option = "utf-8") {
    try {
        await writeFile(filepath, JSON.stringify(data), "utf-8");
    }
    catch (err) {
        console.error(err);
    }
}
export async function addTask(jsonData) {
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
        }
        else {
            jsonData.id = maxID;
            data = { tasks: [jsonData] };
        }
        await writeToFile(data);
        console.log("SUCCESSS");
    }
    catch (err) {
        console.error(err);
    }
}
export async function updateTask(jsonData) {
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
    }
    catch (err) {
        console.error(err);
    }
}
export async function listTasks(id) {
    try {
        const data = await readFromFile();
        if (id != undefined) {
            const newData = data?.filter((el) => el.id == id);
            return newData;
        }
        if (data != undefined) {
            return data;
        }
    }
    catch (err) {
        console.error(err);
    }
}
export async function completeTask(id) {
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
    }
    catch (err) {
        console.error(err);
    }
}
export async function deleteTask(id) {
    try {
        let flag = false;
        const data = await readFromFile();
        if (data != undefined) {
            const newData = data.filter((el) => {
                if (el.id === id)
                    flag = true;
                return el.id !== id;
            });
            const data1 = { tasks: newData };
            await writeToFile(data1);
            return flag;
        }
    }
    catch (err) {
        console.error(err);
    }
}
export async function filterTasks() {
    const data = await readFromFile();
    let obj = {
        pending: [],
        completed: [],
    };
    if (data != undefined) {
        data.map((el) => {
            if (el.status === "Pending")
                obj["pending"].push(el);
            if (el.status === "Completed")
                obj["completed"].push(el);
            return el;
        });
        console.log(obj);
    }
}
const task1 = {
    status: "Pending",
    description: "HOLAAA",
};
