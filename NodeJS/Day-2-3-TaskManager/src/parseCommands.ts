import readline from "node:readline/promises";
import * as taskOps from "./taskManager";

export const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// function comandLineParsing(args: string[]) {
//     if (args.length < 3) return;
//     commandParsing(process.argv[2]);
//     rl.close();
// }
// comandLineParsing(process.argv);
async function askInput() {
    const command = await rl.question(`What's your command? \n`);
    if (command == "--exit") {
        rl.close();
    } else {
        await commandParsing(command);
        askInput();
    }
}
if (process.env.NODE_ENV !== "test") {
    askInput();
}
let command;
export async function commandParsing(arg: string) {
    switch (arg) {
        case "Add":
            command = await rl.question(`Enter Task description  \n`);
            await taskOps.addTask({
                status: "Pending",
                description: command,
            });
            break;
        case "Delete":
            command = await rl.question(`Enter Task ID  \n`);
            await taskOps.deleteTask(Number(command));

            break;
        case "Complete":
            command = await rl.question(`Enter Task ID  \n`);
            await taskOps.completeTask(Number(command));
            break;
        case "List":
            await taskOps.listTasks();
            break;
        case "Filter":
            await taskOps.filterTasks();
            break;
        case "--help":
            console.log(`
                Add: Add task \n
                Delete: To delete task by id \n
                List: To list all tasks \n
                Filter: Filter tasks \n
                --exit: To exit CLI \n
                `);
            break;
        default:
            console.log("INVALID COMMAND \n Type --help for command list");
            break;
    }
}
