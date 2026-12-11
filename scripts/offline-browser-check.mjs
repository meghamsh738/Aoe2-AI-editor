import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { chromium, expect } from "@playwright/test";
import { strFromU8, unzipSync } from "fflate";

const file = path.resolve(process.argv[2] ?? "dist/AI-Workshop.html");
const browser = await chromium.launch({ headless: true });
try {
  const context = await browser.newContext({ offline: true });
  const page = await context.newPage();
  const remoteRequests = [];
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));
  page.on("request", request => {
    if (/^https?:/.test(request.url())) remoteRequests.push(request.url());
  });
  await page.goto(pathToFileURL(file).href);
  await expect(page.getByLabel("Civilization", { exact: true }).locator("option")).toHaveCount(56);
  await page.getByLabel("Civilization", { exact: true }).selectOption("huns");
  await page.getByLabel("Skirmish map").selectOption("arena-1v1");
  await page.getByRole("button", { name: "Use Huns preset" }).click();
  const botName = page.getByLabel("Bot name");
  await botName.fill("Offline Huns");
  await page.getByRole("button", { name: "Export", exact: true }).click();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    page.getByRole("button", { name: "Download bot ZIP", exact: true }).click(),
  ]);
  const files = unzipSync(await readFile(await download.path()));
  assert.ok(files["Offline Huns.per"].length > 0);
  assert.equal(files["Offline Huns.ai"].length, 0);
  const bytes = files["Offline Huns.workshop.json"];
  const project = JSON.parse(strFromU8(bytes));
  assert.equal(project.civilization, "huns");
  assert.equal(project.scenario.mapStyle, "arena-1v1");
  await page.reload();
  await expect(botName).toHaveValue("Offline Huns");
  await botName.fill("Another draft");
  await page.getByLabel("Open project file").setInputFiles({
    name: "Offline Huns.workshop.json",
    mimeType: "application/json",
    buffer: Buffer.from(bytes),
  });
  await expect(botName).toHaveValue("Offline Huns");
  assert.deepEqual(pageErrors, []);
  assert.deepEqual(remoteRequests, []);
  console.log("Offline HTML opened, edited, persisted, exported and reopened a Huns Arena project without a network request.");
} finally {
  await browser.close();
}
