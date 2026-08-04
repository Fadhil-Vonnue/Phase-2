import * as taskModule from "../parseCommands";
import * as readline from "node:readline/promises";
import * as envMod from "../taskManager";
import { rl } from "../parseCommands";
describe("Test command Parsing", () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });
    test("test Add", async () => {
        const spy = jest
            .spyOn(envMod, "addTask")
            .mockImplementation(async () => console.log("Hehehe"));
        const questionSpy = jest
            .spyOn(rl, "question")
            .mockResolvedValue("mocked response");
        await taskModule.commandParsing("Add");
        expect(envMod.addTask).toHaveBeenCalled();
        rl.close();
    });
    test("test Delete Command", async () => {
        const spy = jest.spyOn(envMod, "deleteTask");
        const questionSpy = jest.spyOn(rl, "question").mockResolvedValue("105");
        await taskModule.commandParsing("Delete");
        expect(envMod.deleteTask).toHaveBeenCalled();
        rl.close();
    });
    test("test Delete with invalid ID", async () => {
        const val = await envMod.deleteTask(205);
        expect(val).toBeFalsy();
    });
    test("test filter Command", async () => {
        const spy = jest.spyOn(envMod, "filterTasks");
        await taskModule.commandParsing("Filter");
        expect(envMod.filterTasks).toHaveBeenCalled();
    });
    test("test complete Command", async () => {
        const spy = jest.spyOn(envMod, "completeTask");
        const questionSpy = jest.spyOn(rl, "question").mockResolvedValue("105");
        await taskModule.commandParsing("Complete");
        expect(envMod.completeTask).toHaveBeenCalled();
        rl.close();
    });
    test("test complete with invalid ID ", async () => {
        const val = await envMod.completeTask(205);
        expect(val).toBeFalsy();
    });
    test("test list Command", async () => {
        const spy = jest.spyOn(envMod, "listTasks");
        await taskModule.commandParsing("List");
        expect(envMod.listTasks).toHaveBeenCalled();
    });
});
