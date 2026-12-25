import { After, Before } from "@cucumber/cucumber";
import { chromium } from "playwright";
import { PlaywrightWorld } from "./world";

Before(async function (this: PlaywrightWorld) {
  this.browser = await chromium.launch({ headless: true });
  this.page = await this.browser.newPage();
});

After(async function (this: PlaywrightWorld) {
  await this.browser?.close();
});
