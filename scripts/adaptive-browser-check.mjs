import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { unzipSync, strFromU8 } from "fflate";
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1536, height: 1024 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
page.on("console", (message) => {
  if (message.type() === "error") errors.push(message.text());
});
const evidence =
  process.env.AI_WORKSHOP_EVIDENCE_DIR ?? "design-review/builds/adaptive-editor";
const appBaseUrl =
  process.env.AI_WORKSHOP_BASE_URL ?? "http://127.0.0.1:5173";
await fs.mkdir(evidence, { recursive: true });
try {
  await page.goto(appBaseUrl);
  assert.match(await page.title(), /AI Workshop/);
  await expect(
    page.getByRole("heading", { name: "Build a strategy that adapts" }),
  ).toBeVisible();
  await expect(page.locator(".status-pill")).toContainText("Test build");
  await expect(page.getByLabel("Civilization", { exact: true }).locator("option")).toHaveCount(56);
  await expect(page.getByLabel("Skirmish map").locator("option")).toHaveCount(5);
  await expect(page.getByRole("button", { name: "Use Britons preset" })).toBeVisible();
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${evidence}/desktop.png` });
  await page.getByLabel("Civilization", { exact: true }).selectOption("portuguese");
  await page.getByRole("button", { name: "Use Portuguese preset" }).click();
  await expect(page.getByLabel("Bot name")).toHaveValue(
    "Portuguese Castle Guns",
  );
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await expect(page.getByLabel("Bot name")).toHaveValue(
    "Greenwood Adaptive Archers",
  );
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await expect(page.getByLabel("Bot name")).toHaveValue(
    "Portuguese Castle Guns",
  );
  await page.getByLabel("Civilization", { exact: true }).selectOption("britons");
  await page.getByRole("button", { name: "Use Britons preset" }).click();
  await page.getByRole("button", { name: "Build order", exact: true }).click();
  await page.getByLabel("Villager target", { exact: true }).fill("24");
  await page.getByRole("button", { name: "Export", exact: true }).click();
  await expect(page.getByLabel("Generated AI script")).toContainText("24");
  await expect(
    page.getByRole("button", { name: "Download bot ZIP", exact: true }),
  ).toBeEnabled();
  await page.screenshot({ path: `${evidence}/export.png` });
  const zipWait = page.waitForEvent("download");
  await page
    .getByRole("button", { name: "Download bot ZIP", exact: true })
    .click();
  const zipDownload = await zipWait;
  const files = unzipSync(await fs.readFile(await zipDownload.path()));
  const projectName = "Greenwood Adaptive Archers";
  assert.equal(files[`${projectName}.ai`].length, 0);
  const saved = JSON.parse(strFromU8(files[`${projectName}.workshop.json`]));
  assert.equal(saved.schemaVersion, 2);
  assert.equal(saved.phases.dark.villagers, 24);
  assert.match(
    strFromU8(files[`${projectName}.per`]),
    /UNVERIFIED|unverified|NOT.*(PERFORMED|TESTED)/i,
  );
  assert.ok(files["native-test-kit/MATCHES.csv"]);
  assert.ok(files["native-test-kit/BASELINE.csv"]);
  assert.ok(files["native-test-kit/PROBES.csv"]);
  assert.ok(files["native-test-kit/probes/Workshop Load Probe.per"]);
  await page.getByRole("button", { name: "Build order", exact: true }).click();
  await page.getByLabel("Food", { exact: true }).first().fill("10");
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByRole("button", { name: "Export", exact: true }).click();
  await expect(
    page.getByRole("button", { name: "Download bot ZIP", exact: true }),
  ).toBeDisabled();
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  const beforeImport = await page.getByLabel("Bot name").inputValue();
  await page.getByLabel("Open project file").setInputFiles({
    name: "future.json",
    mimeType: "application/json",
    buffer: Buffer.from('{"schemaVersion":999}'),
  });
  await expect(page.getByRole("status").last()).toContainText(
    "Unsupported schemaVersion",
  );
  await expect(page.getByLabel("Bot name")).toHaveValue(beforeImport);
  await page.getByLabel("Open project file").setInputFiles({
    name: "roundtrip.json",
    mimeType: "application/json",
    buffer: Buffer.from(JSON.stringify(saved)),
  });
  await page.getByRole("button", { name: "Adaptation", exact: true }).click();
  await page
    .getByLabel("Allow approved strategy pivots", { exact: true })
    .uncheck();
  await page
    .getByText("Edit response conditions and actions", { exact: true })
    .first()
    .click();
  await page.getByLabel("When", { exact: true }).first().selectOption("resource-depleted");
  await expect(page.getByLabel("Affected resource", { exact: true }).first()).toHaveValue("gold");
  assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem("ai-workshop.project.v2")).responses[0].trigger.resource), "gold");
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await page.getByLabel("Cooldown", { exact: true }).first().fill("50");
  await page.screenshot({
    path: `${evidence}/adaptation.png`,
    fullPage: false,
  });
  await page.reload();
  await page.getByRole("button", { name: "Adaptation", exact: true }).click();
  await expect(
    page.getByLabel("Allow approved strategy pivots", { exact: true }),
  ).not.toBeChecked();
  await page.getByRole("button", { name: "Placement", exact: true }).click();
  await page
    .getByLabel("Preferred distance", { exact: true })
    .first()
    .fill("14");
  await page
    .getByLabel("Direction", { exact: true })
    .first()
    .selectOption("behind");
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({ path: `${evidence}/placement.png` });
  await page.getByRole("button", { name: "Micro", exact: true }).click();
  await page.getByLabel("Global reaction interval", { exact: true }).fill("6");
  await page.getByRole("button", { name: "Testing", exact: true }).click();
  await page.getByLabel("Town is under attack", { exact: true }).check();
  await expect(
    page.getByRole("heading", { name: "Decision trace" }),
  ).toBeVisible();
  await page
    .getByRole("button", {
      name: "Advance snapshot by 10 seconds",
      exact: true,
    })
    .click();
  await expect(page.getByLabel("Game time", { exact: true })).toHaveValue("10");
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page
    .getByRole("button", { name: "Open version-1 editor", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Build your economy" }),
  ).toBeVisible();
  await page.getByLabel("Villager target", { exact: true }).fill("23");
  const originalLegacy = await page.evaluate(() =>
    localStorage.getItem("ai-workshop.project.v1"),
  );
  await page
    .getByRole("button", { name: "Upgrade a copy to version 2", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Build a strategy that adapts" }),
  ).toBeVisible();
  assert.equal(
    await page.evaluate(() => localStorage.getItem("ai-workshop.project.v1")),
    originalLegacy,
  );
  await page.getByRole("button", { name: "Build order", exact: true }).click();
  await expect(page.getByLabel("Villager target", { exact: true })).toHaveValue(
    "23",
  );
  // Either editor can open a supported v2 file larger than the v1 limit.
  const largeProject = { ...saved, name: "Large imported strategy" };
  const largeJson = JSON.stringify(largeProject).padEnd(120_000, " ");
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page.getByRole("button", { name: "Open version-1 editor", exact: true }).click();
  await page.getByLabel("Open project file").setInputFiles({
    name: "large-v2.json", mimeType: "application/json", buffer: Buffer.from(largeJson),
  });
  await expect(page.getByLabel("Bot name")).toHaveValue("Large imported strategy");
  assert.equal(await page.evaluate(() => localStorage.getItem("ai-workshop.project.v1")), originalLegacy);
  await page.getByRole("button", { name: "Undo", exact: true }).click();
  await page.getByRole("button", { name: "Build order", exact: true }).click();
  await expect(page.getByLabel("Villager target", { exact: true })).toHaveValue("23");
  await page.getByRole("button", { name: "Redo", exact: true }).click();
  await page.reload();
  await expect(page.getByLabel("Bot name")).toHaveValue("Large imported strategy");
  const savedLargeWait = page.waitForEvent("download");
  await page.getByRole("button", { name: "Save project", exact: true }).click();
  assert.deepEqual(JSON.parse(await fs.readFile(await (await savedLargeWait).path(), "utf8")), largeProject);
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page.getByRole("button", { name: "Open version-1 editor", exact: true }).click();
  // Routing must not accidentally increase the legacy parser's own limit.
  await page.getByLabel("Open project file").setInputFiles({
    name: "large-v1.json", mimeType: "application/json", buffer: Buffer.from(originalLegacy.padEnd(120_000, " ")),
  });
  await expect(page.getByRole("status")).toContainText("too large");
  assert.equal(await page.evaluate(() => localStorage.getItem("ai-workshop.project.v1")), originalLegacy);
  await page.getByLabel("Open project file").setInputFiles({
    name: "future-v3.json", mimeType: "application/json", buffer: Buffer.from('{"schemaVersion":3}'),
  });
  await expect(page.getByRole("status")).toContainText("schemaVersion");
  await page.getByLabel("Open project file").setInputFiles({
    name: "large-v2.json", mimeType: "application/json", buffer: Buffer.from(largeJson),
  });
  await page.setViewportSize({ width: 390, height: 844 });
  for (const section of [
    "Overview",
    "Build order",
    "Adaptation",
    "Placement",
    "Micro",
    "Testing",
    "Export",
  ]) {
    await page.getByRole("button", { name: section, exact: true }).click();
    assert.equal(
      await page.evaluate(() => document.documentElement.scrollWidth),
      390,
      `${section} overflow`,
    );
  }
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page.screenshot({ path: `${evidence}/mobile.png`, fullPage: true });
  // The actual mobile picker, local recovery and ZIP all retain the selected civ/map.
  await page.getByLabel("Civilization", { exact: true }).selectOption("huns");
  await page.getByLabel("Skirmish map").selectOption("arena-1v1");
  await page.getByRole("button", { name: "Use Huns preset" }).click();
  await page.reload();
  await expect(page.getByLabel("Civilization", { exact: true })).toHaveValue("huns");
  await expect(page.getByLabel("Skirmish map")).toHaveValue("arena-1v1");
  await page.getByRole("button", {name: "Build order", exact:true}).click();
  await page.getByRole("button", {name: "Add build step"}).click();
  assert.ok(!(await page.getByLabel("Building", {exact:true}).last().locator("option").allTextContents()).includes("House"));
  await page.getByRole("button", {name: "Undo", exact:true}).click();
  await page.getByRole("button", { name: "Testing", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Game tests · Huns on Arena" })).toBeVisible();
  const reviewedStatuses = page.getByRole("heading", { name: "Reviewed results" }).locator("+ dl dd");
  await expect(reviewedStatuses).toHaveText(["Untested", "Untested"]);
  await page.getByRole("button", { name: "Export", exact: true }).click();
  const arenaWait = page.waitForEvent("download");
  await page.getByRole("button", {name: "Download bot ZIP"}).click();
  const arenaZip = unzipSync(await fs.readFile(await (await arenaWait).path()));
  const arenaJson = Object.keys(arenaZip).find(name => name.endsWith(".workshop.json"));
  const arenaProject = JSON.parse(strFromU8(arenaZip[arenaJson]));
  assert.equal(arenaProject.civilization, "huns");
  assert.equal(arenaProject.scenario.mapStyle, "arena-1v1");
  assert.ok(arenaZip[arenaProject.name + ".per"].length > 0);
  assert.match(strFromU8(arenaZip["native-test-kit/MATCHES.csv"]), /Huns,Arena,Windows/);
  assert.doesNotMatch(strFromU8(arenaZip["native-test-kit/MATCHES.csv"]), /Britons|Arabia/);
  await page.evaluate(() =>
    localStorage.setItem("ai-workshop.project.v2", "{damaged adaptive draft"),
  );
  await page.reload();
  await expect(
    page.getByRole("button", { name: "Download recovery copy" }),
  ).toBeVisible();
  await page.getByLabel("Bot name").fill("Recovered Adaptive Bot");
  await page.reload();
  await expect(page.getByLabel("Bot name")).toHaveValue(
    "Recovered Adaptive Bot",
  );
  const recoveryWait = page.waitForEvent("download");
  await page.getByRole("button", { name: "Download recovery copy" }).click();
  assert.equal(
    await fs.readFile(await (await recoveryWait).path(), "utf8"),
    "{damaged adaptive draft",
  );
  assert.deepEqual(errors, []);
  console.log(
    "PASS: v2 presets, edits, history, persistence, actual export contents, validation, future-version rejection, response/micro/placement editing, preview, non-destructive v1 upgrade, all mobile sections, recovery, no console/page errors.",
  );
} finally {
  await browser.close();
}
