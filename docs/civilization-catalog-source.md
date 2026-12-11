# Civilization catalog source audit

## Pinned dataset

The editor's civilization and entity catalog is pinned to [SiegeEngineers/aoe2techtree](https://github.com/SiegeEngineers/aoe2techtree) revision `e56728e76b7d08301fba7b18d5f16bc8554c109a`, dated 2026-10-27 and labelled Update 188329. The upstream `data/data.json` SHA-256 is `e21b3d22d5101257a62fc6298377314852f929c12b0c997a9e986919658fd460`. Its MIT license is included at [`public/aoe2techtree-LICENSE.txt`](../public/aoe2techtree-LICENSE.txt).

To check the upstream snapshot, download the file at the pinned revision and compare its hash:

```sh
curl -L https://raw.githubusercontent.com/SiegeEngineers/aoe2techtree/e56728e76b7d08301fba7b18d5f16bc8554c109a/data/data.json -o /tmp/aoe2techtree-data.json
shasum -a 256 /tmp/aoe2techtree-data.json
```

The checked-in catalog is [`packages/compiler/v2/civilizationSource.ts`](../packages/compiler/v2/civilizationSource.ts). Its source record pins the upstream revision and the installed-game cross-check hashes. Those local reference hashes cover the installed DAT, all 62 installed `CivTechTrees` JSON files, the selected 56 standard civilizations, and unit-line/civilization metadata. No game binaries, images, or extracted strings are distributed.

## Availability and exceptions

Civilization availability comes from the pinned per-civilization Unit, Building, and Tech ID lists. Costs and display names come from the matching upstream entity records. Production sites, age gates, and unit-line groupings are checked against the installed game's civilization tech trees and unit-line data, then stored as reviewed metadata; the application does not infer a game's availability from a unit name.

The catalog keeps exact trainable-unit tokens separate from shared line tokens used for grouping. For example, Archer, Crossbowman, and Arbalester keep separate exact tokens while sharing the archer-line grouping token.

Shu, Wei, and Wu have Traction Trebuchets (unit ID `1942`, native token `1942`) from the Siege Workshop in Imperial Age. Their pinned trees omit regular Trebuchet ID `331`; the editor therefore does not offer both versions for those civilizations. The catalog tests check this exception against the pinned civilization lists.

## Verification status

Catalog, project, preset, and compiler checks can verify that the editor uses this pinned data consistently. They do not prove that the emitted native commands work in a live game. Native AoE II: DE behavior remains **UNVERIFIED** until the exported scripts are loaded and tested in the game.
