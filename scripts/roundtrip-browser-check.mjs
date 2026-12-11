import assert from "node:assert/strict";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { chromium, expect } from "@playwright/test";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const baseUrl = process.env.AI_WORKSHOP_BASE_URL ?? "http://127.0.0.1:5173";
const workDirectory = await fs.mkdtemp(path.join(os.tmpdir(), "ai-workshop-roundtrip-"));

async function saveProject(name) {
  const downloadWait = page.waitForEvent("download");
  await page.getByRole("button", { name: "Save project", exact: true }).click();
  const download = await downloadWait;
  const file = path.join(workDirectory, name);
  await download.saveAs(file);
  return { file, bytes: await fs.readFile(file) };
}

async function openProject(name, bytes) {
  await page.getByLabel("Open project file").setInputFiles({
    name,
    mimeType: "application/json",
    buffer: bytes,
  });
}

try {
  await page.goto(baseUrl);
  await expect(page.getByRole("heading", { name: "Build a strategy that adapts" })).toBeVisible();

  const ordinaryAdaptive = await saveProject("adaptive-readable.json");
  assert.ok(ordinaryAdaptive.bytes.length < 200_000);
  await openProject("adaptive-readable.json", ordinaryAdaptive.bytes);
  await expect(page.getByRole("status")).toContainText("Opened");

  await page.evaluate(() => {
    const key = "ai-workshop.project.v2";
    const project = JSON.parse(localStorage.getItem(key));
    project.steps[0].label = "採集 🏹";
    localStorage.setItem(key, JSON.stringify(project));
  });
  await page.reload();
  await expect(page.getByLabel("Bot name")).toHaveValue("Greenwood Adaptive Archers");
  const unicodeAdaptive = await saveProject("adaptive-unicode.json");
  assert.ok(unicodeAdaptive.bytes.includes(Buffer.from("採集 🏹")));
  await openProject("adaptive-unicode.json", unicodeAdaptive.bytes);
  await expect(page.getByRole("status")).toContainText("Opened");

  await page.evaluate(() => {
    const key = "ai-workshop.project.v2";
    const project = JSON.parse(localStorage.getItem(key));
    const step = project.steps[0];
    while (project.steps.length < 300) {
      const index = project.steps.length;
      project.steps.push({ ...step, id: `roundtrip-step-${index}` });
    }
    const response = project.responses[0];
    while (project.responses.length < 100) {
      const index = project.responses.length;
      project.responses.push({ ...response, id: `roundtrip-response-${index}` });
    }
    const placement = project.placements[0];
    while (project.placements.length < 100) {
      const index = project.placements.length;
      project.placements.push({ ...placement, id: `roundtrip-placement-${index}` });
    }
    localStorage.setItem(key, JSON.stringify(project));
  });
  await page.reload();
  const largeJsonSizes = await page.evaluate(() => {
    const project = JSON.parse(localStorage.getItem("ai-workshop.project.v2"));
    const encoder = new TextEncoder();
    return {
      compact: encoder.encode(JSON.stringify(project)).length,
      formatted: encoder.encode(JSON.stringify(project, null, 2)).length,
    };
  });
  assert.ok(
    largeJsonSizes.compact < 200_000,
    `compact project is ${largeJsonSizes.compact} bytes`,
  );
  assert.ok(
    largeJsonSizes.formatted > 200_000,
    `formatted project is only ${largeJsonSizes.formatted} bytes`,
  );

  const boundedAdaptive = await saveProject("adaptive-near-limit.json");
  assert.ok(boundedAdaptive.bytes.length <= 200_000);
  assert.ok(
    boundedAdaptive.bytes.length < 200_000,
    "pretty output should fall back to compact JSON when needed",
  );
  await openProject("adaptive-near-limit.json", boundedAdaptive.bytes);
  await expect(page.getByRole("status")).toContainText("Opened");

  await openProject("over-limit-unicode.json", Buffer.from("🌍".repeat(50_001)));
  await expect(page.getByRole("status")).toContainText("under 200 KB");

  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page.getByRole("button", { name: "Open version-1 editor", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Build your economy" })).toBeVisible();
  const legacy = await saveProject("legacy-v1.json");
  assert.ok(legacy.bytes.length < 100_000);
  await openProject("legacy-v1.json", legacy.bytes);
  await expect(page.getByRole("status")).toContainText("Opened Greenwood Archers");

  await page.getByRole("button", { name: "Adaptive workshop", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Build a strategy that adapts" })).toBeVisible();
  await page.getByRole("button", { name: "Overview", exact: true }).click();
  await page.getByRole("button", { name: "Open version-1 editor", exact: true }).click();
  await openProject("adaptive-readable.json", ordinaryAdaptive.bytes);
  await expect(page.getByRole("heading", { name: "Build a strategy that adapts" })).toBeVisible();
  await openProject("legacy-v1.json", legacy.bytes);
  await expect(page.getByRole("heading", { name: "Build your economy" })).toBeVisible();

  console.log(
    JSON.stringify({
      adaptiveOrdinaryBytes: ordinaryAdaptive.bytes.length,
      adaptiveUnicodeBytes: unicodeAdaptive.bytes.length,
      adaptiveNearLimitCompactBytes: largeJsonSizes.compact,
      adaptiveNearLimitFormattedBytes: largeJsonSizes.formatted,
      adaptiveNearLimitSavedBytes: boundedAdaptive.bytes.length,
      legacyBytes: legacy.bytes.length,
      cases: ["adaptive save/reopen", "UTF-8 labels", "compact fallback", "over-limit rejection", "legacy save/reopen", "cross-version open"],
    }),
  );
} finally {
  await browser.close();
  await fs.rm(workDirectory, { recursive: true, force: true });
}
