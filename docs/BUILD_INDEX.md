# Build index

## All civilizations · Workshop 0.3.0

**Review build `33fa4f7` on `codex/all-civilizations`, based on `c003cd5`.** The editor offers one editable land strategy for each of the 56 standard skirmish civilizations on five maps. The local release is in the sibling `all-civilizations/` folder. Open `AI-Workshop.html` directly, or select a complete map pack from `Bots/`. Rebuild with the [local packaging commands](../README.md).

- All 93 automated tests passed. They cover the 280 editable projects, unit and technology availability, ordered prerequisites, phase milestones, recovery decisions and creator limits. Archived scripts matched fresh compiler output for all 280 builds.
- The TypeScript check and Pages production build passed. Five background Chromium workflows covered the two editor versions, maps and mobile layouts, large UTF-8 saves and the standalone HTML with networking disabled. One imported test record persisted after reload while its blank companion was rejected. The temporary example was cleared.
- All five ZIPs passed integrity checks down to the script and project hashes, companion files and source-map line ranges. The 1,008 Mac and Windows match slots await in-game evidence. The six dated files installed on the Mac matched their original packet. No new native matches have been recorded.
- [Desktop, mobile and export screenshots](../design-review/builds/all-civilizations-33fa4f7/) accompany this commit. Full local evidence is in `../all-civilizations/evidence/`, including the test log and `map-pack-integrity.json`. [Pinned catalog and exceptions](civilization-catalog-source.md). The build reports two upstream Zod annotation messages and a Vite bundle-size warning. The offline editor includes the bundled catalog.

**Next native check.** With the external game drive connected, open Single Player → Skirmish and look for the installed **Workshop Test Britons 2026-10-30**. That dated diagnostic verifies discovery only. Use a matching 0.3.0 export to test the expanded roster. [First-game guide](FIRST_GAME_TEST.md)

## Earlier releases

Original first-game diagnostic (30 October 2026): [`AI-Workshop-First-Test.zip`](../examples/first-test/AI-Workshop-First-Test.zip), built from readiness source `8caa310`, with [Mac setup and testing instructions](FIRST_GAME_TEST.md). It includes dated Britons/Portuguese file pairs and an optional load probe. The native rule bodies are unchanged. Archive structure, companion files, project imports/recompilation, source maps and hashes pass; 44 tests and the Pages build pass. Actual game loading/results await the user's test. Recreate with `npm run export:first-test`; the exporter preserves a prior different packet under `examples/first-test/Archive/` before replacing the stable download.

Published build: **Adaptive Workshop v2 Pages showcase**, merge commit `a5e9bb7` on `codex/ai-workshop-mvp`. [PR #1](https://github.com/meghamsh738/Aoe2-AI-editor/pull/1) was merged on 2026-10-04 and [Pages deployment succeeded](https://github.com/meghamsh738/Aoe2-AI-editor/actions/runs/37238084648). The [public editor](https://meghamsh738.github.io/Aoe2-AI-editor/) and its JS/CSS returned HTTP 200 on 2026-10-23. The separate Sites showcase stays owner-only. No new deployment was made in the readiness pass.

| Version | Branch / implementation commit | Status | Evidence | Validation |
|---|---|---|---|---|
| Pre-native readiness | `codex/pre-native-readiness` / `fa29742` | Review-ready; not merged or deployed | Sibling `pre-native-readiness-evidence/` directory: adaptive and legacy screenshots, export-integrity.json | 44 tests, Pages production build, both background browser workflows, all three archive contents and independent review pass; native NOT RUN |
| Adaptive Workshop v2 Pages showcase | `codex/ai-workshop-mvp` / `a5e9bb7` ([PR #1](https://github.com/meghamsh738/Aoe2-AI-editor/pull/1); implementation `f63d6bf`, review fix `c817403`) | Approved, merged and publicly deployed | `design-review/builds/adaptive-pages-f63d6bf/` (desktop, adaptation, export, placement, mobile); publication handoff in the 2026-10-04 portfolio-refresh workspace | 43 automated tests, Pages production build, project-path browser workflow and live downloads pass; native game behaviour remains UNVERIFIED |
| Adaptive Workshop v2 | `codex/adaptive-workshop` / `bbef3f1` | Experimental implementation; Windows acceptance open | `design-review/builds/adaptive-editor/` (including legacy regression views) | 43 automated tests, production build, both browser workflows and regenerated preset ZIPs pass |
| First editor | `codex/ai-workshop-mvp` / `8ae8d6a` | Review-ready experimental editor; native game gate open | `design-review/builds/first-editor/desktop.png`, `laptop.png`, `mobile.png`, `export.png` | Build, 11 unit tests, real-browser workflow and download checks pass; production dependency audit clean |

Authoritative root: `/Users/meghamsh/Documents/Codex/2026-09-19/new-chat-2/outputs/aoe2-ai-workshop`.

The original first-editor build was published to https://github.com/meghamsh738/Aoe2-AI-editor on branch `codex/ai-workshop-mvp`. Remote was empty before the first push. HTTPS uses the existing GitHub CLI login because SSH authentication was unavailable. No Drive publication yet. This is a new project, separate from the user's hotkey editor. Browser preview runs from the authoritative root at `http://127.0.0.1:5173`.

Design reference: `docs/concept.png` (built-in Image Gen). Detailed comparison, deliberate differences and verification methods: `docs/VERIFICATION.md`. Prompt: `docs/CONCEPT_PROMPT.md`.

The October release gate used `examples/adaptive/Workshop-Windows-Test-Kit.zip` and both preset ZIPs in `examples/adaptive/`. Read START-HERE.txt: check an ordinary game, the load probe and four capability probes, both presets' loading/progression, controlled disruptions, then five requested seeds per preset. Record platform/OS/game build, settings, actual seed, exact project/script, errors and replay/save. Keep Mac and Windows results separate; Windows acceptance remains open. Native compatibility is not established by the passing editor checks. Detailed evidence and limitations: `docs/ADAPTIVE_VERIFICATION.md` and `docs/ADAPTIVE_DESIGN.md`.

Recovery runtime for the readiness build: Node 26.2.0 / npm 11.13.0; Git `/Users/meghamsh/.cache/codex-runtimes/codex-primary-runtime/dependencies/bin/fallback/git`. Start the project-path preview from this root with `npm run preview:pages -- --port 4173 --strictPort`. Browser suites accept `AI_WORKSHOP_BASE_URL=http://127.0.0.1:4173/Aoe2-AI-editor/` and `AI_WORKSHOP_EVIDENCE_DIR` (use a different evidence subfolder for each suite). The preview started for this task was stopped after verification. No game files were changed.

Review fixes: `a2a3080` preserves damaged browser drafts with downloadable recovery and makes the policy test start with the attack cooldown unelapsed. Eleven unit tests and the browser workflow, including damaged-draft recovery across reload, pass. The primary-screen screenshots remain representative of this fix commit (recovery notice appears only when a damaged draft exists).
