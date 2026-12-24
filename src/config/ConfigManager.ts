import dotenv from "dotenv";

dotenv.config({
    path: `.env.${process.env.TEST_ENV || "qa"}`
});

export const ENV={
    /*! is a 'non-null assertion operator', It tells the TypeScript compiler BASE_URL will definitely exist at runtime and will not be undefined.
    If you pass 'process.env.BASE_URL' to a function that strictly requires a string, TypeScript throws a type error unless you handle the undefined case.
    Adding ! forces TypeScript to treat the value purely as a string, silencing the compiler error without writing extra checks
    */
    baseUrl: process.env.BASE_URL!,
    userName: process.env.USERNAME!,
    password: process.env.PASSWORD!
};