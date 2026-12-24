import { Before, After } from "@cucumber/cucumber";
import { chromium, firefox, webkit } from "@playwright/test";
import type { Browser, BrowserContext, BrowserType, Page } from "@playwright/test";
import { ENV } from "../config/ConfigManager";
import { CustomWorld } from "../world/customWorld";

const browserTypes: Record<string, BrowserType> = {
  chromium,
  firefox,
  webkit,
};
const browserName = process.env.BROWSER ?? "chromium";
const browserType = browserTypes[browserName];

if (!browserType) {
  throw new Error(
    `Unsupported BROWSER "${browserName}". Choose chromium, firefox, or webkit.`
  );
}

Before({ timeout: 60_000 }, async function (this: CustomWorld) {
  this.browser = await browserType.launch({
    headless: false,
  });

  this.context = await this.browser.newContext({
    baseURL: ENV.baseUrl,
  });
  this.page = await this.context.newPage();
  await this.page.goto(ENV.baseUrl, { waitUntil: "domcontentloaded" });
});

After({ timeout: 60_000 }, async function () {
  await this.page.close();
  await this.context.close();
  await this.browser.close();
});
