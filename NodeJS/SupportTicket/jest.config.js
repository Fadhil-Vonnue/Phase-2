// import { createDefaultPreset } from "ts-jest";

// const tsJestTransformCfg = createDefaultPreset().transform;
export default {
    testEnvironment: "node",
    preset: "ts-jest",
    // transform: {
    //     ...tsJestTransformCfg,
    // },
    testPathIgnorePatterns: [`<rootDir>/dist/`],
    moduleNameMapper: {
        "^(\\..*)\\.js$": "$1",
        // "(.+)\\.js": "$1",
    },
};

// /** @type {import("jest").Config} **/
// module.exports = {
//     testEnvironment: "node",
//     transform: {
//         ...tsJestTransformCfg,
//     },
// };
