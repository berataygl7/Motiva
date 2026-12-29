/** @type {import("jest").Config} */
module.exports = {
  testEnvironment: "node",
  testMatch: ["**/*.test.ts"],
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
  moduleNameMapper: {
    "^@arac-rehberi/types$": "<rootDir>/packages/types/src/index.ts",
    "^@arac-rehberi/i18n$": "<rootDir>/packages/i18n/src/index.ts",
    "^@arac-rehberi/observability$": "<rootDir>/packages/observability/src/index.ts",
  },
  transform: {
    "^.+\\.ts$": ["ts-jest", { tsconfig: "tsconfig.jest.json" }],
  },
};
