import dotenv from "dotenv";

dotenv.config({
    path: `.env.${process.env.TEST_ENV || "qa"}`
});

export const ENV={
    baseUrl: process.env.BASE_URL!,
    userName: process.env.USERNAME!,
    password: process.env.PASSWORD!
};