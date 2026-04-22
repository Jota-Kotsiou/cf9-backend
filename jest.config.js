/**@type {import('jest').Config} */
export default {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/src/tests"],
  moduleExtensions: ["ts", "json", "js"],
  testMatch: ["**/*.test.ts"],
  verbose: true,
  setupFilesAfterEnv: ["<rootDir>/src/tests/testSetup.ts"],
  transform: {'^.+\\.tsx?$': 'ts-jest' },
  coveragePathIgnorePatterns: [
    "/node_modules/"],
    runInBand: true,
    collectCoverage: true
};