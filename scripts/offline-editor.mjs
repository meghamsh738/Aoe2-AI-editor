import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

// The production bundle is self-contained. Embed it for opening directly in a browser.
const dist = path.resolve("dist");
const output = path.resolve(
  process.argv[2] ?? path.join(dist, "AI-Workshop.html"),
);
let html = await readFile(path.join(dist, "index.html"), "utf8");
const script = html.match(/<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/);
const style = html.match(/<link\b[^>]*\bhref="([^"]+\.css)"[^>]*>/);
if (!script || !style)
  throw new Error("Build the production editor before packaging.");
for (const [file, tag, isScript] of [
  [script[1], script[0], true],
  [style[1], style[0], false],
]) {
  const bundle = await readFile(
    path.join(dist, "assets", path.basename(file)),
    "utf8",
  );
  const inline = isScript
    ? '<script type="module">' +
      bundle.replace(/<\/script/gi, "<\\/script") +
      "</script>"
    : "<style>" + bundle + "</style>";
  html = html.replace(tag, () => inline);
}
const license = await readFile(path.join(dist, "aoe2techtree-LICENSE.txt"), "utf8");
html = html.replace("</html>", () => `<!-- Civilization catalog. SiegeEngineers/aoe2techtree.\n${license}-->\n</html>`);
await mkdir(path.dirname(output), { recursive: true });
await writeFile(output, html);
console.log(output);
