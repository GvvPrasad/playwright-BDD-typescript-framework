import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { ENV } from "../config/ConfigManager";
import { headerSection } from "../pages/headerSection.page";
import { signupAndLogin } from "../pages/signUpLogin.page";
import { getTestData } from "../utils/excelReader";

const { Given, When, Then } = createBdd();

Given("the user opens the application", async ({ page }) => {
  await page.goto(ENV.baseUrl, { waitUntil: "domcontentloaded" });
});

When("the user clicks on {string} in the menu", async ({ page }, menuItem: string) => {
    const header = new headerSection(page);
    const menuValue = getTestData(menuItem).toLowerCase();

    switch (menuValue) {
      case "home":
        await header.goToHomePage();
        break;
      case "products":
        await header.goToHomePage();
        break;
      case "cart":
        await header.goToHomePage();
        break;
      case "signuplogin":
        await header.goToHomePage();
        break;
      case "contactus":
        await header.goToHomePage();
        break;
      case "logout":
        await header.goToHomePage();
        break;
      case "deleteAccount":
        await header.goToHomePage();
        break;
      default:
        throw new Error(`${menuValue} is not a valid item`);
        break;
    }
  },
);

Then("the user should be navigated to {string}", async ({ page }, desiredPage: string) => {
    const requiredpage = getTestData(desiredPage).toLowerCase();
    await expect(page).toHaveURL(requiredpage);
  },
);

When("the user submit the login details", async ({ page }) => {
  const logindetail = new signupAndLogin(page);

  await logindetail.login(ENV.loginEmail, ENV.loginPassword);
});

Then("the user name is displayed in profile", async ({ page }) => {
  const header = new headerSection(page);
  const loginuser = await header.loggedUser();
  await expect(loginuser).toBe(ENV.loginUserName);
});
