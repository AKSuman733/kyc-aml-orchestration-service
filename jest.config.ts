import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest/presets/default-esm",
  testEnvironment: "node",
  extensionsToTreatAsEsm: [".ts", ".tsx"],
  transform: {
    "^.+\\.[tj]sx?$": ["ts-jest", { useESM: true }],
  },
  testPathIgnorePatterns: ["/node_modules/", "/dist/"],
  // Disabled by default to avoid CI failures when running partial suites.
  collectCoverage: false,

  collectCoverageFrom: [
    "src/domain/**/*.ts",
    "src/application/**/*.ts",
    "!src/**/*.d.ts",
    "!src/application/workflow/models/WorkflowDefinition.ts",
  ],

  coverageDirectory: "coverage",

  coverageReporters: ["text", "lcov", "html"],

  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};

export default config;
