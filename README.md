# Adaptive AoE II AI Workshop

A local browser editor for native Age of Empires II: Definitive Edition AI scripts. Design build outcomes, phase economies, recovery rules, placement policies and army behaviour without writing scripts. No account, backend or external AI runtime.

**Experimental: native DE behaviour is unverified.** Native results appear separately for Mac and Windows after matches have been reviewed.

## Use the editor

1. Open **Overview** and choose a civilization and a map. The preset shows its intended opening and army. Select **Use preset** to start editing.
2. Use **Build order**, **Adaptation**, **Placement** and **Micro** to change the plan. **Testing** previews decisions under the observations you enter.
3. Choose **Export → Download bot ZIP**. Its matching `.ai` and `.per` files belong together. Select the same named opponent, civilization and map in a single-player skirmish. Keep the project JSON for later edits.

The roster covers 56 standard skirmish civilizations. The land openings target Arabia, Arena and Arabian Desert. Nomad and MegaRandom include a Town Center opening for land-accessible starts. Naval production and transports are outside these profiles. Civilization availability in the game depends on the player's installed content.

## Run or package locally

Use Node 22.12 or later. Run `npm ci` and `npm run dev` for the development editor. For a single HTML file that opens offline, run `npm run build` then `npm run export:offline`. The output is `dist/AI-Workshop.html`. Run `npm run test:offline-browser` to check this file with the network disabled.

- `npm run export:roster` writes five map packs to `dist/roster/`. Each contains all 56 named AI pairs, editable projects, source maps and a Mac/Windows test kit. Supply a destination after `--` to keep the packs elsewhere.
- `npm run export:adaptive` writes the two pilot samples and the full test kit to `dist/samples/`.
- `npm run export:first-test` rebuilds the dated October Mac diagnostic packet from its preserved source archives. That packet has a separate identity from the roster exports.
- `npm run build:pages` prepares the GitHub Pages build. The public showcase follows the repository's default branch. The roster branch is a review build.

## Compatibility and local recovery

The original version-1 editor and compiler remain available. Upgrade explicitly creates a version-2 copy and preserves the original draft. Unknown future versions are rejected. Each editor has separate local history and draft storage; damaged drafts can be downloaded before replacement. Keep JSON downloads as portable backups: clearing browser storage removes local drafts.

## Verification

`npm test` checks model validation, native command signatures, shared-rule previews, recovery and export contracts. With the development server running, `npm run test:browser`, `npm run test:adaptive-browser`, `npm run test:map-browser` and `npm run test:roundtrip-browser` check real browser editing, downloads, imports, history, recovery and responsive layouts.

Unzip the bot and start with `native-test-kit/START-HERE.txt`. Check an ordinary single-player game first, then the minimal load probe, four capability probes, matching pilot presets and the controlled disruptions. Test five Arabia seeds and a complete game on each additional map per civilization and platform. Each test gets its own run record with platform, OS, game build, exact project and script, settings, actual seed, errors and replay or save. In **Testing**, choose the matching build and platform and import completed run records. Local results stay in that browser. Reviewed results are listed separately. All results start as NOT RUN; a win/loss is separate from a functional pass/fail. Keep Mac and Windows results separate: Mac success does not establish Windows compatibility. Verify the supported AI installation location for the installed platform before copying any files; this kit does not install or control the game.

## Code and evidence

- `packages/compiler/v2/`: versioned model, pinned civilization catalog, shared native rule representation, compiler and decision-preview interpreter.
- `packages/compiler/`: preserved version-1 compiler and policy adapter.
- `src/adaptive/`: authoring, persistence, previews and test-kit generation.
- [Civilization data and exceptions](docs/civilization-catalog-source.md)
- [Design and native limitations](docs/ADAPTIVE_DESIGN.md)
- [Build index](docs/BUILD_INDEX.md)
- `examples/adaptive/`: preserved pilot projects and source archives for the October diagnostic packet.

Command references come from [AIREf](https://airef.github.io/). Rehoboam, Immortal and Barbarian were evaluated as references, but no reusable licensed component was verified and no donor code was copied. Dependencies are locked in package-lock.json.

Age of Empires II belongs to Microsoft. This independent editor is not affiliated with or endorsed by Microsoft.
