import nextJest from "next/jest.js";
const createJestConfig = nextJest({ dir: "./" });

const customJestConfig = {
  testEnvironment: "jest-environment-jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: { "^@/(.*)$": "<rootDir>/src/$1" }, // create-next-app의 "@/*" 별칭
};

export default createJestConfig(customJestConfig);
