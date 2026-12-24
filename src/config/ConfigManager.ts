import dotenv from "dotenv";
import { resolve } from "path";

const testEnv = process.env.TEST_ENV || "qa";
const envPath = resolve(__dirname, "..", "..", "envs", `.env.${testEnv}`);
const { error } = dotenv.config({ path: envPath });

if (error) {
    throw error;
}

const baseUrl = process.env.BASE_URL;

if (!baseUrl) {
    throw new Error(`BASE_URL is not defined in ${envPath}`);
}

export const ENV={
    /*! is a 'non-null assertion operator', It tells the TypeScript compiler BASE_URL will definitely exist at runtime and will not be undefined.
    If you pass 'process.env.BASE_URL' to a function that strictly requires a string, TypeScript throws a type error unless you handle the undefined case.
    Adding ! forces TypeScript to treat the value purely as a string, silencing the compiler error without writing extra checks
    */
    baseUrl,
    userName: process.env.USERNAME!,
    password: process.env.PASSWORD!
};