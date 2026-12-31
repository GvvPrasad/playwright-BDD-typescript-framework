import { createBdd } from "playwright-bdd";
import { expect } from "@playwright/test";
import { ENV } from "../config/ConfigManager";
import { headerSection } from "../pages/headerSection.page";
import { signupAndLogin } from "../pages/signUpLogin.page";
import { getTestData } from "../utils/excelReader";

const { Given, When, Then } = createBdd();

Given("the user launches the application and clicks on {string} in the navigation menu", async ({ page }, menuItem: string) => {
  await page.goto(ENV.baseUrl, { waitUntil: "domcontentloaded" });

  const header = new headerSection(page);
    const menuValue = getTestData(menuItem).toLowerCase();

    switch (menuValue) {
      case "home":
        await header.goToHomePage();
        break;
      case "products":
        await header.goToProductsPage();
        break;
      case "cart":
        await header.goToCartPage();
        break;
      case "signuplogin":
        await header.goToSignUpLoginPage();
        break;
      case "contactus":
        await header.goToContactUsPage();
        break;
      case "logout":
        await header.logoutUser();
        break;
      case "deleteAccount":
        await header.deletUser();
        break;
      default:
        throw new Error(`${menuValue} is not a valid item`);
        break;
    }
});



Then("the user should be navigated to {string}", async ({ page }, desiredPage: string) => {
    const requiredpage = getTestData(desiredPage).toLowerCase();
    await expect(page).toHaveURL(requiredpage);
  },
);

When("the user submits valid login credentials", async ({ page }) => {
  const logindetail = new signupAndLogin(page);

  await logindetail.login(ENV.loginEmail, ENV.loginPassword);
});

Then("the registered user's name should be displayed in the profile", async ({ page }) => {
  const header = new headerSection(page);
  const loginuser = await header.loggedUser();
  await expect(loginuser).toBe(ENV.loginUserName);
});
