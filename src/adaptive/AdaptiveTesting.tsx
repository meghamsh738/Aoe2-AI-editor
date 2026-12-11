import { useEffect, useMemo, useRef, useState } from "react";
import {
  type AdaptiveProject,
  BUILDINGS,
  UNITS,
  RESOURCES,
  type Civilization,
  type MapStyle,
} from "../../packages/compiler/v2/model";
import {
  defaultAdaptiveSituation,
  evaluateAdaptive,
  type AdaptiveSituation,
} from "../../packages/compiler/v2/runtime";
import { NumberField, PageHeading, Panel } from "../components";
import { Allocation } from "./AdaptiveEditor";
import { scenariosFor, nativeKitFiles } from "./nativeKit";
import { strToU8, zipSync } from "fflate";
import { download } from "../components";
import { MAP_PROFILES } from "../../packages/compiler/v2/mapProfiles";
import { CIVILIZATION_CATALOG } from "../../packages/compiler/v2/catalog";
import {
  loadLocalNativeEvidence,
  localNativeResult,
  MAX_NATIVE_RUN_RECORD_BYTES,
  mergeLocalNativeEvidence,
  nativeResult,
  parseLocalNativeRunRecordFiles,
  PLATFORMS,
  saveLocalNativeEvidence,
  type Platform,
} from "./acceptance";

function startingSituationFor(mapStyle: MapStyle): AdaptiveSituation {
  const situation = structuredClone(defaultAdaptiveSituation);
  const startingTownCenter = MAP_PROFILES[mapStyle].townCenterStart;
  // Starting scouts vary by civilization. Keep this as an editable observation
  // instead of assuming every civ begins with scout cavalry.
  situation.completedUnits["scout-cavalry-line"] = 0;

  if (startingTownCenter !== "present") {
    situation.completedBuildings["town-center"] = 0;
  }

  if (startingTownCenter === "variable") {
    situation.villagers = 0;
    situation.completedUnits.villager = 0;
    situation.queuedVillagers = 0;
    situation.resources = { food: 0, wood: 0, gold: 0, stone: 0 };
    situation.housingHeadroom = 0;
  }

  return situation;
}

function firstAvailableBuilding(civilization: Civilization): (typeof BUILDINGS)[number] {
  const buildings = CIVILIZATION_CATALOG[civilization].buildings;
  return buildings.includes("house") ? "house" : buildings[0] ?? "town-center";
}

function firstAvailableUnit(civilization: Civilization): (typeof UNITS)[number] {
  const units = CIVILIZATION_CATALOG[civilization].units;
  return units.includes("archer") ? "archer" : units[0] ?? "villager";
}

export function AdaptiveTesting({ project, script }: { project: AdaptiveProject; script: string }) {
  const {civilization, scenario: {mapStyle}} = project;
  const [signature, setSignature] = useState<{script: string; hash: string}>();
  const [gameBuild, setGameBuild] = useState("");
  const [evidencePlatform, setEvidencePlatform] = useState<Platform>("Mac");
  const [localEvidence, setLocalEvidence] = useState(() => loadLocalNativeEvidence());
  const localEvidenceRef = useRef(localEvidence);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [importStatus, setImportStatus] = useState("");
  const runRecordInput = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setSignature(undefined);
    if (!script || !globalThis.crypto?.subtle) return;
    let active = true;
    crypto.subtle.digest("SHA-256", new TextEncoder().encode(script)).then(bytes => {
      const hash = Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, "0")).join("");
      if (active) setSignature({script, hash});
    }).catch(() => { /* An unknown script stays unverified. */ });
    return () => { active = false; };
  }, [script]);
  const hash = signature?.script === script ? signature.hash : "";
  useEffect(() => {
    if (!hash) return;
    const builds = [...new Set(
      localEvidence
        .filter((record) => record.civilization === civilization && record.map === mapStyle && record.scriptSha256 === hash)
        .map((record) => record.gameBuild),
    )];
    setGameBuild((current) =>
      builds.includes(current) ? current : builds.length === 1 ? builds[0] : "",
    );
  }, [hash, civilization, mapStyle, localEvidence]);
  const [snapshot, setSnapshot] = useState<AdaptiveSituation>(() =>
    startingSituationFor(mapStyle),
  );
  const [building, setBuilding] = useState<(typeof BUILDINGS)[number]>(() =>
    firstAvailableBuilding(civilization),
  );
  const [unit, setUnit] = useState<(typeof UNITS)[number]>(() =>
    firstAvailableUnit(civilization),
  );
  const [enemyUnit, setEnemyUnit] = useState<(typeof UNITS)[number]>("knight-line");
  const availableBuildings = CIVILIZATION_CATALOG[civilization].buildings;
  const availableUnits = CIVILIZATION_CATALOG[civilization].units;
  useEffect(() => {
    setSnapshot(startingSituationFor(mapStyle));
    setBuilding(firstAvailableBuilding(civilization));
    setUnit(firstAvailableUnit(civilization));
  }, [civilization, mapStyle]);
  const [showAll, setShowAll] = useState(false);
  const result = useMemo(
    () => evaluateAdaptive(project, snapshot),
    [project, snapshot],
  );
  function change(update: (s: AdaptiveSituation) => void) {
    const next = structuredClone(snapshot);
    update(next);
    setSnapshot(next);
  }
  async function importRunRecords(fileList: FileList | null) {
    if (!fileList?.length) return;
    const files = Array.from(fileList);
    setImportErrors([]);
    setImportStatus("");
    if (!gameBuild.trim()) {
      setImportErrors(["Choose the exact game build before importing records."]);
      return;
    }
    if (!hash) {
      setImportErrors(["The current script SHA-256 is not available yet. Try again in a moment."]);
      return;
    }

    const readable: { name: string; text: string }[] = [];
    const sizeErrors: string[] = [];
    for (const file of files) {
      if (file.size > MAX_NATIVE_RUN_RECORD_BYTES) {
        sizeErrors.push(`${file.name}: run-record JSON is larger than 1 MB.`);
        continue;
      }
      try {
        readable.push({ name: file.name, text: await file.text() });
      } catch {
        sizeErrors.push(`${file.name}: could not read this file.`);
      }
    }
    const batch = parseLocalNativeRunRecordFiles(readable, {
      civilization,
      map: mapStyle,
      platform: evidencePlatform,
      gameBuild,
      scriptSha256: hash,
    });
    const errors = [...sizeErrors, ...batch.errors];
    setImportErrors(errors);
    if (!batch.records.length) {
      if (!errors.length) setImportStatus("No run records were selected.");
      return;
    }

    const merged = mergeLocalNativeEvidence(localEvidenceRef.current, batch.records);
    localEvidenceRef.current = merged;
    setLocalEvidence(merged);
    try {
      const saved = saveLocalNativeEvidence(merged);
      setImportStatus(saved
        ? `Saved ${batch.records.length} completed record${batch.records.length === 1 ? "" : "s"} in this browser.`
        : "Records were loaded for this session, but browser storage is unavailable.");
    } catch {
      setImportStatus("Records were loaded for this session, but this browser could not save them.");
    }
  }
  const currentProfileEvidence = localEvidence.filter(
    (record) => record.civilization === civilization && record.map === mapStyle && record.scriptSha256 === hash,
  );
  const retainedOtherEvidence = localEvidence.length - currentProfileEvidence.length;
  return (
    <>
      <PageHeading
        title="Inspect decisions, then test in game"
        subtitle="A hypothetical snapshot explains decisions. It does not simulate a match."
      />
      <Panel
        title="Hypothetical situation"
        description={`${MAP_PROFILES[mapStyle].description} ${MAP_PROFILES[mapStyle].coverageNote} These are editable examples. Enter the visible units, villager count and resources for this civilization and seed. Zero unit or resource values are placeholders, not claims about its starting army. For MegaRandom, fill in the observed starting board before reading the preview.`}
      >
        <div className="preview-state">
          <label className="select-label">
            Current age
            <select
              value={snapshot.age}
              onChange={(e) =>
                change((s) => {
                  s.age = e.target.value as AdaptiveSituation["age"];
                })
              }
            >
              {["dark", "feudal", "castle", "imperial"].map((age) => (
                <option key={age}>{age}</option>
              ))}
            </select>
          </label>
          <NumberField
            label="Game time"
            value={snapshot.gameSeconds}
            min={0}
            max={200000}
            suffix="s"
            onChange={(n) =>
              change((s) => {
                s.gameSeconds = n;
              })
            }
          />
          <NumberField
            label="Completed villagers"
            value={snapshot.villagers}
            min={0}
            max={200}
            onChange={(n) =>
              change((s) => {
                s.villagers = n;
                s.completedUnits.villager = n;
              })
            }
          />
          <NumberField
            label="Starting Town Centers"
            value={snapshot.completedBuildings["town-center"] ?? 0}
            min={0}
            max={4}
            onChange={(n) =>
              change((s) => {
                s.completedBuildings["town-center"] = n;
              })
            }
          />
          {availableUnits.includes("scout-cavalry-line") && (
            <NumberField
              label="Starting scout cavalry"
              value={snapshot.completedUnits["scout-cavalry-line"] ?? 0}
              min={0}
              max={20}
              onChange={(n) =>
                change((s) => {
                  s.completedUnits["scout-cavalry-line"] = n;
                })
              }
            />
          )}
          <NumberField
            label="Queued villagers"
            value={snapshot.queuedVillagers}
            min={0}
            max={200}
            onChange={(n) =>
              change((s) => {
                s.queuedVillagers = n;
              })
            }
          />
          <NumberField
            label="Housing headroom"
            value={snapshot.housingHeadroom}
            min={0}
            max={200}
            onChange={(n) =>
              change((s) => {
                s.housingHeadroom = n;
              })
            }
          />
          <NumberField
            label="Observed forward buildings"
            value={snapshot.enemyBuildingsInTown}
            min={0}
            max={200}
            onChange={(n) =>
              change((s) => {
                s.enemyBuildingsInTown = n;
                s.sightedAt.buildings = s.gameSeconds;
              })
            }
          />
        </div>
        <Allocation
          value={snapshot.resources}
          amounts
          label="Available resources"
          onChange={(resources) =>
            change((s) => {
              s.resources = resources;
            })
          }
        />
        {MAP_PROFILES[mapStyle].townCenterStart === "variable" && (
          <p className="help">
            MegaRandom starts this preview with zero observed starting counts.
            Enter what you see in the selected seed before interpreting the
            decisions.
          </p>
        )}
        <label className="check-label">
          <input
            type="checkbox"
            checked={snapshot.townUnderAttack}
            onChange={(e) =>
              change((s) => {
                s.townUnderAttack = e.target.checked;
              })
            }
          />
          Town is under attack
        </label>
        <details>
          <summary>Set completed outcomes and production availability</summary>
          <div className="two-fields">
            <label className="select-label">
              Building to inspect
              <select
                value={building}
                onChange={(e) => setBuilding(e.target.value as typeof building)}
              >
                {BUILDINGS.filter((x) => availableBuildings.includes(x)).map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <NumberField
              label="Completed buildings"
              value={snapshot.completedBuildings[building] ?? 0}
              min={0}
              max={200}
              onChange={(n) =>
                change((s) => {
                  s.completedBuildings[building] = n;
                })
              }
            />
            <NumberField
              label="Pending foundations"
              value={snapshot.pendingBuildings[building] ?? 0}
              min={0}
              max={200}
              onChange={(n) =>
                change((s) => {
                  s.pendingBuildings[building] = n;
                })
              }
            />
            <label className="select-label">
              Can build now
              <select
                value={
                  snapshot.canBuild[building] === undefined
                    ? "unknown"
                    : String(snapshot.canBuild[building])
                }
                onChange={(e) =>
                  change((s) => {
                    if (e.target.value === "unknown")
                      delete s.canBuild[building];
                    else s.canBuild[building] = e.target.value === "true";
                  })
                }
              >
                <option value="unknown">Unknown</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </label>
          </div>
          <div className="two-fields">
            <label className="select-label">
              Your unit to inspect
              <select
                value={unit}
                onChange={(e) => setUnit(e.target.value as typeof unit)}
              >
                {UNITS.filter((x) => availableUnits.includes(x)).map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <NumberField
              label="Completed units"
              value={snapshot.completedUnits[unit] ?? 0}
              min={0}
              max={200}
              onChange={(n) =>
                change((s) => {
                  s.completedUnits[unit] = n;
                })
              }
            />
            <NumberField
              label="Queued units"
              value={snapshot.queuedUnits[unit] ?? 0}
              min={0}
              max={200}
              onChange={(n) =>
                change((s) => {
                  s.queuedUnits[unit] = n;
                })
              }
            />
            <label className="select-label">
              Enemy unit sighted in town
              <select
                value={enemyUnit}
                onChange={(e) => setEnemyUnit(e.target.value as typeof enemyUnit)}
              >
                {UNITS.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <NumberField
              label="Observed enemy units in town"
              value={snapshot.enemyUnitsInTown[enemyUnit] ?? 0}
              min={0}
              max={200}
              onChange={(n) =>
                change((s) => {
                  s.enemyUnitsInTown[enemyUnit] = n;
                  s.sightedAt[enemyUnit] = s.gameSeconds;
                })
              }
            />
            <label className="select-label">
              Can train now
              <select
                value={
                  snapshot.canTrain[unit] === undefined
                    ? "unknown"
                    : String(snapshot.canTrain[unit])
                }
                onChange={(e) =>
                  change((s) => {
                    if (e.target.value === "unknown") delete s.canTrain[unit];
                    else s.canTrain[unit] = e.target.value === "true";
                  })
                }
              >
                <option value="unknown">Unknown</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </label>
          </div>
          <Allocation
            label="Hypothetical cost of selected building (leave unknown if not supplied)"
            value={
              snapshot.objectCosts[building] ?? {
                food: NaN,
                wood: NaN,
                gold: NaN,
                stone: NaN,
              }
            }
            amounts
            onChange={(cost) =>
              change((s) => {
                s.objectCosts[building] = cost;
              })
            }
          />
          <Allocation
            label="Hypothetical cost of selected unit (leave unknown if not supplied)"
            value={
              snapshot.objectCosts[unit] ?? {
                food: NaN,
                wood: NaN,
                gold: NaN,
                stone: NaN,
              }
            }
            amounts
            onChange={(cost) =>
              change((s) => {
                s.objectCosts[unit] = cost;
              })
            }
          />
          <h3 className="spaced-heading">Known resource deposits</h3>
          <p className="help">
            Unset means unknown; zero explicitly means no known deposits.
          </p>
          <div className="resource-fields">
            {RESOURCES.map((resource) => (
              <NumberField
                key={resource}
                label={resource}
                value={snapshot.resourceCounts[resource] ?? NaN}
                min={0}
                max={200}
                onChange={(n) =>
                  change((s) => {
                    if (Number.isFinite(n)) s.resourceCounts[resource] = n;
                    else delete s.resourceCounts[resource];
                  })
                }
              />
            ))}
          </div>
          <h3 className="spaced-heading">Research observations</h3>
          <div className="check-fields">
            {project.steps
              .filter((step) => step.kind === "research")
              .map((step) => (
                <label className="check-label" key={step.id}>
                  <input
                    type="checkbox"
                    checked={snapshot.completedResearch.includes(step.research)}
                    onChange={(e) =>
                      change((s) => {
                        s.completedResearch = e.target.checked
                          ? [...s.completedResearch, step.research]
                          : s.completedResearch.filter(
                              (r) => r !== step.research,
                            );
                      })
                    }
                  />
                  {step.label} is completed
                </label>
              ))}
          </div>
        </details>
        <div className="inline-actions">
          <button
            onClick={() =>
              change((s) => {
                s.memory = result.memory;
                s.gameSeconds += 10;
              })
            }
          >
            Advance snapshot by 10 seconds
          </button>
          <button
            onClick={() =>
              setSnapshot(startingSituationFor(mapStyle))
            }
          >
            Reset snapshot
          </button>
        </div>
        <p className="help">
          Advancing this snapshot changes only its time. It does not gather
          resources, move units, or complete tasks.
        </p>
      </Panel>
      <Panel
        title="Decision trace"
        description={`Current strategy phase: ${result.phase}. Reasons are derived from the supplied observations.`}
      >
        <ul className="trace-list">
          {result.responses.map((response) => (
            <li key={response.id}>
              <strong>
                {response.active ? "Active" : "Waiting"} · {response.label}
              </strong>
              {response.reason}
            </li>
          ))}
        </ul>
        {result.scheduledActions.length > 0 && (
          <>
            <h3>Scheduled actions</h3>
            <ul className="trace-list">
              {result.scheduledActions.map((action, i) => (
                <li key={i}>
                  <strong>
                    {action.kind} · {action.owner}
                  </strong>
                  {action.reason}
                </li>
              ))}
            </ul>
          </>
        )}
        {result.diagnostics.map((text, i) => (
          <p key={i} className="help">
            {text}
          </p>
        ))}
        <label className="check-label">
          <input
            type="checkbox"
            checked={showAll}
            onChange={(e) => setShowAll(e.target.checked)}
          />
          Show future phases
        </label>
        <ul className="trace-list">
          {result.steps
            .filter(
              (step) =>
                showAll ||
                project.steps.find((s) => s.id === step.id)?.phase ===
                  result.phase,
            )
            .map((step) => (
              <li key={step.id}>
                <strong>
                  {step.status} · {step.label}
                </strong>
                {step.reason}
              </li>
            ))}
        </ul>
      </Panel>
      <Panel
        title={`Game tests · ${CIVILIZATION_CATALOG[civilization].label} on ${MAP_PROFILES[mapStyle].label}`}
        description="Reviewed results and records stored on this browser are shown separately. Local records only count for the exact script, civilization, map, platform and game build."
      >
        <div className="file-row">
          <strong>Current script SHA-256</strong>
          <code>{hash || "Calculating…"}</code>
        </div>
        <div className="two-fields">
          <label className="select-label">
            Exact DE game build
            <input
              aria-label="Exact DE game build"
              value={gameBuild}
              maxLength={200}
              placeholder="For example: Update 188329"
              onChange={(event) => setGameBuild(event.target.value)}
            />
          </label>
          <label className="select-label">
            Test platform
            <select
              aria-label="Test platform"
              value={evidencePlatform}
              onChange={(event) => setEvidencePlatform(event.target.value as Platform)}
            >
              {PLATFORMS.map((platform) => <option key={platform}>{platform}</option>)}
            </select>
          </label>
        </div>
        <div className="inline-actions">
          <input
            ref={runRecordInput}
            aria-label="Run record JSON files"
            type="file"
            accept=".json,application/json"
            multiple
            hidden
            onChange={(event) => {
              void importRunRecords(event.currentTarget.files);
              event.currentTarget.value = "";
            }}
          />
          <button
            type="button"
            disabled={!hash}
            onClick={() => runRecordInput.current?.click()}
          >
            Import completed run record(s)
          </button>
        </div>
        <p className="help">
          Fill the test kit record with this exact script hash, selected civilization and map, game build, platform, actual seed, check results, and what you expected and observed. PASS needs a replay or save; failures need an error or supporting record. Blank, placeholder and NOT RUN templates are rejected.
        </p>
        {importStatus && <p role="status" className="help">{importStatus}</p>}
        {importErrors.length > 0 && (
          <div role="alert" className="validation-banner">
            <strong>Some files were not imported:</strong>
            <ul>{importErrors.map((error, index) => <li key={`${error}-${index}`}>{error}</li>)}</ul>
          </div>
        )}
        <h3 className="spaced-heading">Reviewed results</h3>
        <dl className="game-results">
          {PLATFORMS.map((platform) => (
            <div key={`reviewed-${platform}`}>
              <dt>{platform} · reviewed</dt>
              <dd>{nativeResult(civilization, mapStyle, platform, hash)}</dd>
            </div>
          ))}
        </dl>
        <h3 className="spaced-heading">Local records · this browser</h3>
        <dl className="game-results">
          {PLATFORMS.map((platform) => (
            <div key={`local-${platform}`}>
              <dt>{platform} · locally recorded</dt>
              <dd>{localNativeResult(civilization, mapStyle, platform, gameBuild, hash, localEvidence)}</dd>
            </div>
          ))}
        </dl>
        <p className="help">Local evidence stays in this browser and is not independently reviewed. {retainedOtherEvidence > 0 && `${retainedOtherEvidence} record${retainedOtherEvidence === 1 ? "" : "s"} for other scripts or profiles remain saved.`}</p>
        {currentProfileEvidence.length > 0 && (
          <ul className="trace-list" aria-label="Imported local test records">
            {currentProfileEvidence.map((record) => (
              <li key={record.id}>
                <strong>{record.runId} · {record.result.toUpperCase()} · {record.testType}</strong>
                <span>{record.platform} · {record.gameBuild}{record.actualSeed === undefined ? "" : ` · actual seed ${record.actualSeed}`}</span>
                {record.expected && <span>Expected: {record.expected}</span>}
                {record.actual && <span>Observed: {record.actual}</span>}
                <span>Evidence: {record.evidenceReference}</span>
              </li>
            ))}
          </ul>
        )}
        <button
          onClick={() => {
            const files = nativeKitFiles(civilization, mapStyle);
            const zip = zipSync(
              Object.fromEntries(
                Object.entries(files).map(([name, text]) => [
                  name,
                  strToU8(text),
                ]),
              ),
            );
            download(
              "Workshop-Native-Test-Kit.zip",
              new Uint8Array(zip).buffer,
              "application/zip",
            );
          }}
        >
          Download game test kit
        </button>
        <p className="help">
          Use five seeds for Arabia and one full game on each additional map. Include the exact DE build, project,
          replay and any errors.
        </p>
        <div className="native-scenarios">
          <table className="test-results">
            <thead>
              <tr>
                <th>Scenario</th>
                <th>Expected observation</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {scenariosFor(civilization).map(([id, name, , expected]) => (
                <tr key={id}>
                  <td>{name}</td>
                  <td>{expected}</td>
                  <td>Not run</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
    </>
  );
}
