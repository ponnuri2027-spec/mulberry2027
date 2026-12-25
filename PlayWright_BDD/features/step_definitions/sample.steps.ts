import assert from "node:assert/strict";
import { Given, Then } from "@cucumber/cucumber";
import { PlaywrightWorld } from "../support/world";

Given("I open the local sample page", async function (this: PlaywrightWorld) {
  await this.page.goto(
    "data:text/html,<title>BDD%20demo</title><h1>Welcome</h1>"
  );
});

Then(
  "the page title should be {string}",
  async function (this: PlaywrightWorld, expectedTitle: string) {
    assert.equal(await this.page.title(), expectedTitle);
  }
);

Then(
  "I should see the {string} heading",
  async function (this: PlaywrightWorld, heading: string) {
    assert.equal(
      await this.page.getByRole("heading", { name: heading }).count(),
      1
    );
  }
);
