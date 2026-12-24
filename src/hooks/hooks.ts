import { Before, After } from "@cucumber/cucumber";
import { Browser, BrowserContext, chromium, Page } from "@playwright/test";
import { CustomWorld } from "../world/customWorld";

Before(async function (this: CustomWorld) {
  this.browser = await chromium.launch({
    headless: false,
  });

  this.context = await this.browser.newContext();
  this.page = await this.context.newPage();
});

After(async function () {
  await this.page.close();
  await this.context.close();
  await this.browser.close();
});
