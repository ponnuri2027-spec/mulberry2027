import { World, setWorldConstructor } from "@cucumber/cucumber";
import type { Browser, Page } from "playwright";

export class PlaywrightWorld extends World {
  browser?: Browser;
  page!: Page;
}

setWorldConstructor(PlaywrightWorld);
