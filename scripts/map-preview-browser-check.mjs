import assert from "node:assert/strict";
import { chromium, expect } from "@playwright/test";
import { createServer } from "vite";

const devServer = await createServer({
  server: { host: "127.0.0.1", port: 0, strictPort: true, open: false },
});
await devServer.listen();
const address = devServer.httpServer.address();
if (!address || typeof address === "string") {
  await devServer.close();
  throw new Error("Could not find the temporary preview-server address.");
}

const errors = [];
let browser;

try {
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  page.setDefaultTimeout(5000);
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  await page.goto(`http://127.0.0.1:${address.port}/Aoe2-AI-editor/`);
  const labeledSelect = (text) =>
    page
      .locator("label.select-label")
      .filter({ hasText: new RegExp(`^${text}`) })
      .locator("select");

  await labeledSelect("Civilization").selectOption("aztecs");
  await labeledSelect("Skirmish map").selectOption("nomad-1v1");
  await page.getByRole("button", { name: "Use Aztecs preset" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.getByRole("button", { name: "Testing", exact: true }).click();

  await expect(page.getByLabel("Starting Town Centers")).toHaveValue("0");
  await expect(page.getByLabel("Completed villagers")).toHaveValue("3");
  const aztecBuildings = await labeledSelect("Building to inspect")
    .locator("option")
    .allTextContents();
  const aztecUnits = await labeledSelect("Your unit to inspect")
    .locator("option")
    .allTextContents();
  const enemyUnits = await labeledSelect("Enemy unit sighted in town")
    .locator("option")
    .allTextContents();
  assert.ok(!aztecBuildings.includes("stable"));
  assert.ok(!aztecUnits.includes("scout-cavalry-line"));
  assert.ok(enemyUnits.includes("organ-gun"));
  assert.ok(enemyUnits.includes("scout-cavalry-line"));

  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page
    .locator("label.select-label")
    .filter({ hasText: /^Civilization/ })
    .locator("select")
    .selectOption("chinese");
  await labeledSelect("Skirmish map").selectOption("arabia-1v1");
  await page.getByRole("button", { name: "Use Chinese preset" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.getByRole("button", { name: "Testing", exact: true }).click();
  await expect(page.getByLabel("Starting scout cavalry")).toHaveValue("0");

  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await labeledSelect("Civilization").selectOption("huns");
  await labeledSelect("Skirmish map").selectOption("mega-random-1v1");
  await page.getByRole("button", { name: "Use Huns preset" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.getByRole("button", { name: "Testing", exact: true }).click();

  await expect(page.getByLabel("Starting Town Centers")).toHaveValue("0");
  await expect(page.getByLabel("Starting scout cavalry")).toHaveValue("0");
  await expect(page.getByLabel("Completed villagers")).toHaveValue("0");
  await expect(
    page.getByRole("group", { name: "Available resources" })
      .getByRole("spinbutton", { name: "Food" }),
  ).toHaveValue("0");
  await expect(
    page.getByText(/zero observed starting counts/i),
  ).toBeVisible();
  const hunBuildings = await labeledSelect("Building to inspect")
    .locator("option")
    .allTextContents();
  const hunEnemies = await labeledSelect("Enemy unit sighted in town")
    .locator("option")
    .allTextContents();
  assert.ok(!hunBuildings.includes("house"));
  assert.ok(hunEnemies.includes("organ-gun"));

  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await labeledSelect("Skirmish map").selectOption("arena-1v1");
  await page.getByRole("button", { name: "Use Huns preset" }).click();
  await expect(page.getByRole("alert")).toHaveCount(0);
  await page.getByRole("button", { name: "Testing", exact: true }).click();
  await expect(page.getByLabel("Starting Town Centers")).toHaveValue("1");
  await expect(page.getByLabel("Starting scout cavalry")).toHaveValue("0");

  assert.deepEqual(errors, []);
  console.log(
    "PASS: Nomad and MegaRandom starting previews reset by map; friendly building/unit choices follow civilization availability; enemy sightings retain the full unit roster.",
  );
} finally {
  if (browser) await browser.close();
  await devServer.close();
}
