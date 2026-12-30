import dotenv from "dotenv";
import { resolve } from "path";

// Identify the execution environment variable named ENV from execution command 'ENV=dev npx cucumber-js'
const environment = process.env.ENV?.trim() || "qa";
// Construct the environment file path based on above ENV
const envPath = resolve(__dirname, "..", "..", "envs", `.env.${environment}`.trim());
/*
Load the environment file
dotenv.config() method returns an object containing information about the loading operation
- result.parsed contains the successfully parsed environment variables.
- result.error contains an error if the file couldn't be loaded or parsed
*/
const result = dotenv.config({ path: envPath.trim() });
if (result.error && (result.error as NodeJS.ErrnoException).code !== "ENOENT") {
  throw result.error;
}

// Checks that mandatory environment variables exist and contain valid non-empty values.
function requiredValue(name: string): string {
  /*
  Read the environment variable
  process.env[BASE_URL] = process.env.BASE_URL
  The ? optional operator prevents an error if the environment variable is undefined
  */
  const value = process.env[name]?.trim();

  // if value is 'undefined or empty string it throws error'
  if (!value) {
    throw new Error(`Required environment variable "${name}" is missing in ${envPath}`);
  }

  return value;
}

export const ENV = {
  baseUrl: requiredValue("BASE_URL"),
  loginEmail: requiredValue("LOGIN_EMAIL"),
  loginPassword: requiredValue("LOGIN_PASSWORD"),
  loginUserName: requiredValue("LOGIN_USERNAME"),
};