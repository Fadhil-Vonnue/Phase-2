import { commandParsing } from "../sytemInfo";
import os from "os";
import * as envMod from "../getEnv";
describe("Test command Parsing", () => {
    test("test os", () => {
        const spy = jest.spyOn(os, "release");
        commandParsing("--os");
        expect(spy).toHaveBeenCalled();
    });
    test("test version", () => {
        const spy = jest.spyOn(os, "version");
        commandParsing("--version");
        expect(spy).toHaveBeenCalled();
    });
    test("test memory", () => {
        const spy = jest.spyOn(os, "totalmem");
        commandParsing("--memory");
        expect(spy).toHaveBeenCalled();
    });
    test("test cd", () => {
        const spy = jest.spyOn(process, "cwd");
        commandParsing("--cd");
        expect(spy).toHaveBeenCalled();
    });
    test("test environment", () => {
        const spy = jest.spyOn(envMod, "getEnv");
        commandParsing("--env");
        expect(spy).toHaveBeenCalled();
    });
});
