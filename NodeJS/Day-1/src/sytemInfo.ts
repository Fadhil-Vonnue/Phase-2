import os from "os";
import readline from "node:readline";
import { getEnv } from "./getEnv.js";
if (process.env.NODE_ENV !== "test") {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });
    function comandLineParsing(args: string[]) {
        if (args.length < 3) return;
        commandParsing(process.argv[2], process.argv[3]);
        rl.close();
    }
    comandLineParsing(process.argv);
    // function askInput() {
    //     rl.question(`What's your command? \n`, (command: string) => {
    //         if (command == "--exit") {
    //             rl.close();
    //         } else {
    //             commandParsing(command);
    //             askInput();
    //         }
    //     });
    // }
    // askInput();      //For infinite CLI use this code

    //for command line arguments
}

export function commandParsing(...args: string[]) {
    const arg = args[0];
    const printType = args[1];
    switch (arg) {
        case "--version":
            if (printType === "--json") console.log({ version: os.version() });
            else console.log(os.version(), "- The version");
            break;
        case "--os":
            if (printType === "--json")
                console.log({ os: `${os.type()}, ${os.release()}` });
            else console.log(os.type(), os.release(), "- The operating system");
            break;
        case "--cd":
            if (printType === "--json")
                console.log({ currentDirectory: process.cwd() });
            else console.log(process.cwd(), "- current directory");
            break;
        case "--memory":
            console.log(
                "total memory - ",
                os.totalmem(),
                process.memoryUsage(),
                "- memory"
            );
            break;
        case "--env":
            if (printType === "--json") console.log({ environment: getEnv() });
            else console.log(getEnv(), "- environment");
            break;
        case "--help":
            console.log(`
                --version: For system version \n
                --os: For os details \n
                --cd: To get current working directory \n
                --memory: To get total memory and memory usage \n
                --env: To get environment \n
                --exit: To exit CLI \n
                `);
            break;
        default:
            console.log("INVALID COMMAND \n Type --help for command list");
            break;
    }
}
