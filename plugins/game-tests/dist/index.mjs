// plugins/game-tests/src/types.ts
var GAME_TESTS_DIRECTORY = "tests/game";
var GAME_TEST_SCHEMA_VERSION = 1;
var GAME_TEST_MAX_FILES = 100;
var GAME_TEST_MAX_FILE_BYTES = 256 * 1024;
var GAME_TEST_MAX_STEPS = 100;
var GAME_TEST_MAX_VIEWPORTS = 4;
var GAME_TEST_MAX_PLAYERS = 4;
var GAME_TEST_DEFAULT_TIMEOUT_MS = 2e3;
var GAME_TEST_MAX_TIMEOUT_MS = 1e4;
var GAME_TEST_DEFAULT_VIEWPORT = { width: 1280, height: 720 };

// plugins/game-tests/src/parse.ts
var GameTestError = class extends Error {
};
var MAX_ELEMENTS = 20;
var MAX_STATE_PATHS = 50;
var MAX_IGNORED = 50;
var MAX_REMEMBERED = 10;
var OPERATORS = ["eq", "ne", "gt", "gte", "lt", "lte", "contains", "excludes", "exists"];
var SCENARIO_KEYS = /* @__PURE__ */ new Set(["schemaVersion", "name", "path", "viewports", "players", "setup", "seed", "ignoreErrors", "steps"]);
var SETUP_KEYS = /* @__PURE__ */ new Set(["schemaVersion", "name", "players", "steps"]);
var TEST_ACTIONS = /* @__PURE__ */ new Set(["reload", "offline", "online"]);
var SETUP_NAME = /^[A-Za-z0-9][A-Za-z0-9_.-]{0,99}$/;
var STEP_KEYS = /* @__PURE__ */ new Set(["player", "action", "together", "expect", "remember"]);
var EXPECT_KEYS = /* @__PURE__ */ new Set(["visible", "hidden", "enabled", "disabled", "state", "screenChanged", "notBlank", "timeoutMs"]);
var VALUE_REFERENCE = /\{\{([A-Za-z][A-Za-z0-9_]*)\}\}/g;
var isObject = (value) => typeof value === "object" && value !== null && !Array.isArray(value);
var message = (cause) => cause instanceof Error ? cause.message : String(cause);
var text = (value, limit) => typeof value === "string" && value.length > 0 && value.length <= limit;
var number = (value, min, max) => typeof value === "number" && Number.isFinite(value) && value >= min && value <= max;
var whole = (value, min, max) => Number.isInteger(value) && number(value, min, max);
var only = (value, ...keys) => Object.keys(value).every((key) => keys.includes(key));
function isViewport(value) {
  return isObject(value) && only(value, "width", "height") && whole(value.width, 240, 4096) && whole(value.height, 240, 4096);
}
function targetProblem(target, { point }) {
  if (!isObject(target)) return "target must be an object";
  const keys = Object.keys(target);
  if (keys.length === 1 && "selector" in target) return text(target.selector, 500) ? void 0 : "target.selector must be 1 to 500 characters";
  if (keys.length === 1 && "testId" in target) return text(target.testId, 200) ? void 0 : "target.testId must be 1 to 200 characters";
  if (keys.length === 1 && "text" in target) return text(target.text, 300) ? void 0 : "target.text must be 1 to 300 characters";
  if ("role" in target && only(target, "role", "name"))
    return text(target.role, 100) && (target.name === void 0 || text(target.name, 300)) ? void 0 : "target.role must be 1 to 100 characters and target.name 1 to 300";
  if (point && "x" in target && "y" in target && only(target, "x", "y"))
    return number(target.x, 0, 8192) && number(target.y, 0, 8192) ? void 0 : "target.x and target.y must be from 0 to 8192";
  return `target must be { "testId" }, { "text" }, { "role", "name"? }, { "selector" }${point ? ' or { "x", "y" }' : ""}`;
}
function actionProblem(action) {
  if (!isObject(action) || typeof action.type !== "string") return 'it must be an object with a "type"';
  switch (action.type) {
    case "click":
      return only(action, "type", "target") ? targetProblem(action.target, { point: true }) : "click has type and target";
    case "type":
      if (!only(action, "type", "target", "text")) return "type has type, target and text";
      if (typeof action.text !== "string" || action.text.length > 1e4) return "text must be at most 10000 characters";
      return targetProblem(action.target, { point: false });
    case "press":
      if (!only(action, "type", "key", "duration")) return "press has type, key and duration";
      if (!text(action.key, 40)) return "key must be 1 to 40 characters, such as ArrowRight or Space";
      return action.duration === void 0 || whole(action.duration, 0, 5e3) ? void 0 : "duration must be a whole number of milliseconds from 0 to 5000";
    case "touch":
      return only(action, "type", "x", "y") && number(action.x, 0, 8192) && number(action.y, 0, 8192) ? void 0 : "touch has x and y from 0 to 8192";
    case "wait":
      return only(action, "type", "milliseconds") && whole(action.milliseconds, 0, 5e3) ? void 0 : "wait has milliseconds, a whole number from 0 to 5000";
    case "resize":
      return only(action, "type", "viewport") && isViewport(action.viewport) ? void 0 : "resize has a viewport of whole numbers from 240 to 4096";
    case "bridge":
      if (action.method === "reset") return only(action, "type", "method") ? void 0 : "bridge reset has type and method";
      if (action.method === "setSeed" || action.method === "step")
        return only(action, "type", "method", "value") && number(action.value, -Number.MAX_VALUE, Number.MAX_VALUE) ? void 0 : `bridge ${action.method} has a number value`;
      return 'bridge method must be "reset", "setSeed" or "step"';
    default:
      return `"${action.type}" isn't an action`;
  }
}
function parseObject(source) {
  let value;
  try {
    value = JSON.parse(source);
  } catch (cause) {
    throw new GameTestError(`It isn't valid JSON: ${message(cause)}`);
  }
  if (!isObject(value)) throw new GameTestError("It must be a JSON object.");
  return value;
}
function checkPlayers(players) {
  if (!whole(players, 1, GAME_TEST_MAX_PLAYERS)) throw new GameTestError(`"players" must be a whole number from 1 to ${GAME_TEST_MAX_PLAYERS}.`);
  return players;
}
function checkSteps(steps, players, remembered) {
  if (!Array.isArray(steps) || !steps.length || steps.length > GAME_TEST_MAX_STEPS) {
    throw new GameTestError(`"steps" must list 1 to ${GAME_TEST_MAX_STEPS} steps.`);
  }
  steps.forEach((step, index) => checkStep(step, `steps[${index}]`, players, remembered));
}
function parseGameTestSetup(source) {
  const value = parseObject(source);
  const unknownKey = Object.keys(value).find((key) => !SETUP_KEYS.has(key));
  if (unknownKey) throw new GameTestError(`"${unknownKey}" isn't a setup field. The fields are ${[...SETUP_KEYS].join(", ")}.`);
  if (value.schemaVersion !== GAME_TEST_SCHEMA_VERSION) throw new GameTestError(`"schemaVersion" must be ${GAME_TEST_SCHEMA_VERSION}.`);
  if (!text(value.name, 200) || !value.name.trim()) throw new GameTestError('"name" must be text of 1 to 200 characters.');
  const players = checkPlayers(value.players ?? 1);
  const remembered = /* @__PURE__ */ new Set();
  checkSteps(value.steps, players, remembered);
  return { name: value.name, players, steps: value.steps, remembered };
}
function setupFileName(name) {
  return name.endsWith(".json") ? name : `${name}.json`;
}
function parseGameTest(source, setups = /* @__PURE__ */ new Map()) {
  const value = parseObject(source);
  const unknownKey = Object.keys(value).find((key) => !SCENARIO_KEYS.has(key));
  if (unknownKey) throw new GameTestError(`"${unknownKey}" isn't a game test field. The fields are ${[...SCENARIO_KEYS].join(", ")}.`);
  const { schemaVersion, name, path: openPath, viewports, players = 1, setup, seed, ignoreErrors, steps } = value;
  if (schemaVersion !== GAME_TEST_SCHEMA_VERSION) throw new GameTestError(`"schemaVersion" must be ${GAME_TEST_SCHEMA_VERSION}.`);
  if (!text(name, 200) || !name.trim()) throw new GameTestError('"name" must be text of 1 to 200 characters.');
  if (openPath !== void 0 && (typeof openPath !== "string" || openPath.length > 1e3)) throw new GameTestError('"path" must be a path, query or hash of at most 1000 characters.');
  if (viewports !== void 0) {
    if (!Array.isArray(viewports) || !viewports.length || viewports.length > GAME_TEST_MAX_VIEWPORTS) {
      throw new GameTestError(`"viewports" must list 1 to ${GAME_TEST_MAX_VIEWPORTS} sizes.`);
    }
    viewports.forEach((viewport, index) => {
      if (!isViewport(viewport)) throw new GameTestError(`viewports[${index}] must be { "width", "height" }, whole numbers from 240 to 4096.`);
    });
  }
  checkPlayers(players);
  let shared;
  if (setup !== void 0) {
    if (typeof setup !== "string" || !SETUP_NAME.test(setup)) throw new GameTestError(`"setup" must name a file in ${GAME_TESTS_DIRECTORY}/setup/, such as "two-players".`);
    const found = setups.get(setupFileName(setup));
    if (!found) throw new GameTestError(`"setup" names ${GAME_TESTS_DIRECTORY}/setup/${setupFileName(setup)}, which doesn't exist.`);
    if (found instanceof GameTestError) throw new GameTestError(`"setup" names ${GAME_TESTS_DIRECTORY}/setup/${setupFileName(setup)}, which can't be used: ${found.message}`);
    if (found.players > players) throw new GameTestError(`"setup" ${setup} needs ${found.players} players; set "players" to at least ${found.players}.`);
    shared = found;
  }
  if (seed !== void 0 && !number(seed, -Number.MAX_VALUE, Number.MAX_VALUE)) throw new GameTestError('"seed" must be a number.');
  if (ignoreErrors !== void 0 && (!Array.isArray(ignoreErrors) || ignoreErrors.length > MAX_IGNORED || ignoreErrors.some((item) => !text(item, 500)))) {
    throw new GameTestError(`"ignoreErrors" must list at most ${MAX_IGNORED} pieces of text.`);
  }
  const remembered = new Set(shared?.remembered);
  checkSteps(steps, players, remembered);
  return { ...value, ...shared ? { setupSteps: shared.steps } : {} };
}
function checkStep(step, at, players, remembered) {
  if (!isObject(step)) throw new GameTestError(`${at} must be an object.`);
  const unknownKey = Object.keys(step).find((key) => !STEP_KEYS.has(key));
  if (unknownKey) throw new GameTestError(`${at}.${unknownKey} isn't a step field. A step has ${[...STEP_KEYS].join(", ")}.`);
  if (step.action === void 0 && step.together === void 0 && step.expect === void 0 && step.remember === void 0) {
    throw new GameTestError(`${at} needs an "action", "together", an "expect", a "remember" or more.`);
  }
  if (step.together !== void 0) checkTogether(step, at, players, remembered);
  if (step.player !== void 0 && !whole(step.player, 1, players)) {
    throw new GameTestError(players === 1 ? `${at}.player can only be 1: set "players" for a test with more.` : `${at}.player must be a whole number from 1 to ${players}.`);
  }
  if (step.action !== void 0 && !isTestAction(step.action)) {
    const problem = actionProblem(step.action);
    const type = isObject(step.action) && typeof step.action.type === "string" ? ` (${step.action.type})` : "";
    if (problem) throw new GameTestError(`${at}.action${type} isn't an action game_use takes, or reload, offline or online: ${problem}.`);
  }
  if (step.action !== void 0) checkReferences(step.action, `${at}.action`, remembered);
  if (step.expect !== void 0) {
    checkExpect(step.expect, `${at}.expect`);
    checkReferences(step.expect, `${at}.expect`, remembered);
  }
  if (step.remember !== void 0) {
    if (!isObject(step.remember) || !Object.keys(step.remember).length || Object.keys(step.remember).length > MAX_REMEMBERED) {
      throw new GameTestError(`${at}.remember must map 1 to ${MAX_REMEMBERED} names to state paths, such as { "room": "room.code" }.`);
    }
    for (const [name, dotted] of Object.entries(step.remember)) {
      if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(name)) throw new GameTestError(`${at}.remember has a name "${name}" that isn't letters, digits and "_", starting with a letter.`);
      if (!text(dotted, 200) || dotted.split(".").some((part) => !part)) {
        throw new GameTestError(`${at}.remember["${name}"] must be a state path, such as "room.code".`);
      }
      remembered.add(name);
    }
  }
}
function isTestAction(action) {
  return isObject(action) && Object.keys(action).length === 1 && TEST_ACTIONS.has(action.type);
}
function checkReferences(value, at, remembered) {
  for (const [, name] of JSON.stringify(value).matchAll(VALUE_REFERENCE)) {
    if (!remembered.has(name)) throw new GameTestError(`${at} uses {{${name}}}, which no earlier step remembers.`);
  }
}
function checkTogether(step, at, players, remembered) {
  if (step.action !== void 0 || step.player !== void 0 || step.remember !== void 0) {
    throw new GameTestError(`${at} has "together", so its actions and players are in it: leave out "action", "player" and "remember".`);
  }
  const together = step.together;
  if (players < 2) throw new GameTestError(`${at}.together needs "players" of 2 or more.`);
  if (!Array.isArray(together) || together.length < 2 || together.length > players) {
    throw new GameTestError(`${at}.together must list 2 to ${players} players, each { "player", "actions" }.`);
  }
  const seen = /* @__PURE__ */ new Set();
  together.forEach((entry, position) => {
    const where = `${at}.together[${position}]`;
    if (!isObject(entry) || !only(entry, "player", "actions")) throw new GameTestError(`${where} must be { "player", "actions" }.`);
    if (!whole(entry.player, 1, players)) throw new GameTestError(`${where}.player must be a whole number from 1 to ${players}.`);
    if (seen.has(entry.player)) throw new GameTestError(`${where}.player ${entry.player} is already in this step.`);
    seen.add(entry.player);
    if (!Array.isArray(entry.actions) || !entry.actions.length || entry.actions.length > 20) throw new GameTestError(`${where}.actions must list 1 to 20 actions.`);
    entry.actions.forEach((action, index) => {
      const problem = actionProblem(action);
      if (problem) throw new GameTestError(`${where}.actions[${index}] isn't an action game_use takes: ${problem}.`);
      checkReferences(action, `${where}.actions[${index}]`, remembered);
    });
  });
}
function checkExpect(expect, at) {
  if (!isObject(expect)) throw new GameTestError(`${at} must be an object.`);
  const unknownKey = Object.keys(expect).find((key) => !EXPECT_KEYS.has(key));
  if (unknownKey) throw new GameTestError(`${at}.${unknownKey} isn't an expectation. They are ${[...EXPECT_KEYS].join(", ")}.`);
  for (const key of ["visible", "hidden", "enabled", "disabled"]) {
    const elements = expect[key];
    if (elements === void 0) continue;
    if (!Array.isArray(elements) || !elements.length || elements.length > MAX_ELEMENTS) throw new GameTestError(`${at}.${key} must list 1 to ${MAX_ELEMENTS} elements.`);
    elements.forEach((element, index) => {
      if (!isElement(element)) throw new GameTestError(`${at}.${key}[${index}] must be { "testId" }, { "text" } or { "role", "name"? }.`);
    });
  }
  if (expect.state !== void 0) {
    if (!isObject(expect.state) || !Object.keys(expect.state).length || Object.keys(expect.state).length > MAX_STATE_PATHS) {
      throw new GameTestError(`${at}.state must map 1 to ${MAX_STATE_PATHS} paths, such as "player.x", to what they hold.`);
    }
    for (const [key, expected] of Object.entries(expect.state)) {
      if (!key || key.length > 200 || key.split(".").some((part) => !part)) throw new GameTestError(`${at}.state has a path "${key}" that isn't names joined by dots.`);
      const problem = comparisonProblem(expected);
      if (problem) throw new GameTestError(`${at}.state["${key}"] ${problem}`);
    }
  }
  for (const key of ["screenChanged", "notBlank"]) {
    if (expect[key] !== void 0 && typeof expect[key] !== "boolean") throw new GameTestError(`${at}.${key} must be true or false.`);
  }
  if (expect.timeoutMs !== void 0 && !whole(expect.timeoutMs, 0, GAME_TEST_MAX_TIMEOUT_MS)) {
    throw new GameTestError(`${at}.timeoutMs must be a whole number from 0 to ${GAME_TEST_MAX_TIMEOUT_MS}.`);
  }
}
function isElement(value) {
  if (!isObject(value)) return false;
  const keys = Object.keys(value);
  if (keys.length === 1 && "testId" in value) return text(value.testId, 200);
  if (keys.length === 1 && "text" in value) return text(value.text, 300);
  if ("role" in value && only(value, "role", "name")) return text(value.role, 100) && (value.name === void 0 || text(value.name, 300));
  return false;
}
function operatorOf(expected) {
  if (!isObject(expected)) return void 0;
  const keys = Object.keys(expected);
  if (keys.length !== 1 || !OPERATORS.includes(keys[0])) return void 0;
  return [keys[0], expected[keys[0]]];
}
function comparisonProblem(expected) {
  const operator = operatorOf(expected);
  if (!operator) return void 0;
  const [name, operand] = operator;
  const reference = typeof operand === "string" && /^\{\{[A-Za-z][A-Za-z0-9_]*\}\}$/.test(operand);
  if ((name === "gt" || name === "gte" || name === "lt" || name === "lte") && !reference && !number(operand, -Number.MAX_VALUE, Number.MAX_VALUE)) {
    return `uses "${name}", which compares with a number or a remembered {{name}}.`;
  }
  if (name === "exists" && typeof operand !== "boolean") return 'uses "exists", which is true or false.';
  return void 0;
}

// plugins/game-tests/src/summary.ts
function filesSummary(files2) {
  if (!files2.length) return "This project has no game tests yet. The game-tests skill says what to test and how to write them in tests/game/.";
  return files2.map((file) => file.error ? `${file.file}: can't be run: ${file.error}` : `${file.file}: "${file.name}", ${file.steps} steps`).join("\n");
}
function runSummary(run) {
  const passed = run.scenarios.filter((scenario) => scenario.status === "passed").length;
  const lines = [`${run.status === "cancelled" ? "Cancelled: " : ""}${passed} of ${run.scenarios.length} game tests passed.`];
  let detailed = false;
  for (const scenario of run.scenarios) {
    if (scenario.error) {
      lines.push(`FAILED ${scenario.file} can't be run: ${scenario.error}`);
      continue;
    }
    for (const viewport of scenario.viewports) {
      const size = `${viewport.viewport.width}x${viewport.viewport.height}`;
      const step = viewport.steps.find((item) => item.status === "failed");
      const label = `${scenario.file} "${scenario.name}" at ${size}`;
      if (viewport.status === "passed") lines.push(`passed ${label}`);
      else if (viewport.status === "cancelled") lines.push(`cancelled ${label}`);
      else lines.push(`FAILED ${label}: ${step ? `${stepLabel(step)}: ${step.failures?.join("; ")}` : viewport.error}`);
      if (viewport.status === "failed" && !detailed) {
        detailed = true;
        const logs = viewport.logs?.slice(-10).map((log) => `  [${log.level}] ${log.message.slice(0, 300)}`) ?? [];
        if (logs.length) lines.push("  Recent console messages:", ...logs);
      }
    }
  }
  if (detailed) lines.push("The Automated tests panel shows the frame where each test failed; game_use can open the game to look at it.");
  return lines.join("\n");
}
function stepLabel(step) {
  const who = step.player ? ` (player ${step.player})` : step.together ? ` (players ${step.together.join(" and ")} together)` : "";
  return `${step.setup ? "setup step" : "step"} ${step.index + 1}${who}`;
}

// plugins/game-tests/src/tests.ts
import { randomUUID as randomUUID2 } from "node:crypto";
import { lstat, readdir, readFile, realpath } from "node:fs/promises";
import path from "node:path";

// plugins/game-tests/src/run.ts
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
var LOAD_TIMEOUT_MS = 5e3;
var POLL_MS = 100;
var MAX_FAILURE_LOGS = 20;
function equal(a, b) {
  if (a === b) return true;
  if (Array.isArray(a) || Array.isArray(b)) {
    return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((item, index) => equal(item, b[index]));
  }
  if (isObject(a) && isObject(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((key) => Object.hasOwn(b, key) && equal(a[key], b[key]));
  }
  return false;
}
function stateAt(state, dotted) {
  let value = state;
  for (const part of dotted.split(".")) {
    if (Array.isArray(value) && /^\d+$/.test(part) && Number(part) < value.length) value = value[Number(part)];
    else if (isObject(value) && Object.hasOwn(value, part)) value = value[part];
    else return { found: false };
  }
  return { found: true, value };
}
var shown = (value) => {
  const text2 = JSON.stringify(value);
  return text2 === void 0 ? String(value) : text2.length > 200 ? `${text2.slice(0, 200)}\u2026` : text2;
};
function contains(value, operand) {
  return typeof value === "string" ? typeof operand === "string" && value.includes(operand) : Array.isArray(value) && value.some((item) => equal(item, operand));
}
function stateFailure(state, dotted, expected) {
  const { found, value } = stateAt(state, dotted);
  const [name, operand] = operatorOf(expected) ?? ["eq", expected];
  if (name === "exists") return found === operand ? void 0 : `state ${dotted} ${operand ? "is missing" : `exists (${shown(value)})`}`;
  if (!found) return `state ${dotted} is missing`;
  switch (name) {
    case "eq":
      return equal(value, operand) ? void 0 : `state ${dotted} is ${shown(value)}, expected ${shown(operand)}`;
    case "ne":
      return equal(value, operand) ? `state ${dotted} is ${shown(value)}, expected anything else` : void 0;
    case "contains":
      return contains(value, operand) ? void 0 : `state ${dotted} is ${shown(value)}, expected it to contain ${shown(operand)}`;
    case "excludes":
      return contains(value, operand) ? `state ${dotted} is ${shown(value)}, expected it not to contain ${shown(operand)}` : void 0;
    default: {
      const limit = operand;
      const ok = typeof value === "number" && (name === "gt" ? value > limit : name === "gte" ? value >= limit : name === "lt" ? value < limit : value <= limit);
      const words = { gt: "more than", gte: "at least", lt: "less than", lte: "at most" }[name];
      return ok ? void 0 : `state ${dotted} is ${shown(value)}, expected ${words} ${limit}`;
    }
  }
}
function describeElement(element) {
  if ("testId" in element) return `testId "${element.testId}"`;
  if ("text" in element) return `text "${element.text}"`;
  return `${element.role}${element.name ? ` "${element.name}"` : ""}`;
}
function matching(snapshot, element) {
  if ("text" in element) return snapshot.elements.filter((item) => item.text?.includes(element.text));
  if ("testId" in element) return snapshot.elements.filter((item) => item.testId === element.testId);
  return snapshot.elements.filter((item) => item.role === element.role && (!element.name || Boolean(item.name?.includes(element.name))));
}
function elementShown(snapshot, element) {
  return matching(snapshot, element).length > 0 || "text" in element && Boolean(snapshot.text?.includes(element.text));
}
function snapshotFailures(snapshot, expect) {
  if (!expect) return [];
  const failures = [];
  const page = "elements" in snapshot ? snapshot : void 0;
  for (const element of expect.visible ?? []) {
    if (!page || !elementShown(page, element)) failures.push(`${describeElement(element)} isn't visible`);
  }
  for (const element of expect.hidden ?? []) {
    if (page && elementShown(page, element)) failures.push(`${describeElement(element)} is still visible`);
  }
  for (const [key, disabled] of [["enabled", false], ["disabled", true]]) {
    for (const element of expect[key] ?? []) {
      const found = page ? matching(page, element) : [];
      if (!found.length) failures.push(`${describeElement(element)} isn't visible`);
      else if (!found.some((item) => Boolean(item.disabled) === disabled)) failures.push(`${describeElement(element)} is ${disabled ? "enabled" : "disabled"}`);
    }
  }
  if (expect.state) {
    if (snapshot.gameState === void 0) {
      failures.push("state can't be checked: the game has no window.__NEXUS_STUDIO_PLAYTEST__.snapshot()");
    } else if (isObject(snapshot.gameState) && "playtestBridgeError" in snapshot.gameState) {
      failures.push(`the game's snapshot() failed: ${String(snapshot.gameState.playtestBridgeError)}`);
    } else {
      for (const [dotted, expected] of Object.entries(expect.state)) {
        const failure = stateFailure(snapshot.gameState, dotted, expected);
        if (failure) failures.push(failure);
      }
    }
  }
  return failures;
}
var GameProblems = class {
  constructor(ignored) {
    this.ignored = ignored;
  }
  ignored;
  #seen = /* @__PURE__ */ new Set();
  /** When the player was off line: requests failing then are what the test asked for. */
  #offline = [];
  network(online, at = Date.now()) {
    const last = this.#offline.at(-1);
    if (!online && (!last || last.to !== void 0)) this.#offline.push({ from: at });
    if (online && last && last.to === void 0) last.to = at;
  }
  #wasOffline(timestamp) {
    const at = Date.parse(timestamp);
    return this.#offline.some(({ from, to }) => at >= from && (to === void 0 || at <= to + 1e3));
  }
  /** What went wrong since the last call. */
  next(snapshot) {
    if (!("logs" in snapshot)) return [];
    const page = snapshot;
    const problems = [];
    for (const log of page.logs) {
      const key = `log|${log.timestamp}|${log.message}|${log.source ?? ""}|${log.line ?? ""}`;
      if (this.#seen.has(key)) continue;
      this.#seen.add(key);
      if (log.level !== "error" || this.ignored.some((text2) => log.message.includes(text2))) continue;
      problems.push(`console error: ${log.message.slice(0, 500)}`);
    }
    for (const request of page.failedRequests) {
      const key = `request|${request.timestamp}|${request.url}|${request.error}`;
      if (this.#seen.has(key)) continue;
      this.#seen.add(key);
      if (request.error.includes("ERR_ABORTED") || this.#wasOffline(request.timestamp)) continue;
      problems.push(`request failed: ${request.url} (${request.error})`);
    }
    return problems;
  }
};
var keep = (captures, capture) => {
  const id = randomUUID();
  captures.set(id, capture);
  return id;
};
function withValues(value, values, { typed = false } = {}) {
  const replace = (item) => {
    if (typeof item === "string") {
      const whole2 = /^\{\{([A-Za-z][A-Za-z0-9_]*)\}\}$/.exec(item);
      if (typed && whole2 && values.has(whole2[1])) return values.get(whole2[1]);
      return item.replace(VALUE_REFERENCE, (reference, name) => values.has(name) ? String(values.get(name)) : reference);
    }
    if (Array.isArray(item)) return item.map(replace);
    return isObject(item) ? Object.fromEntries(Object.entries(item).map(([key, entry]) => [key, replace(entry)])) : item;
  };
  return replace(value);
}
async function runGameTestViewport(game, scenario, viewport, captures, signal, { loadTimeoutMs = LOAD_TIMEOUT_MS } = {}) {
  const steps = [];
  const players = [];
  const opened = [];
  const several = (scenario.players ?? 1) > 1;
  const call = { signal };
  const allSteps = [
    ...(scenario.setupSteps ?? []).map((step, index) => ({ step, index, setup: true })),
    ...scenario.steps.map((step, index) => ({ step, index, setup: false }))
  ];
  const named = (player, text2) => several ? `player ${player}: ${text2}` : text2;
  let current;
  const failed = (extra) => ({
    viewport,
    status: "failed",
    steps,
    ...extra,
    ...current && "logs" in current ? { logs: current.logs.slice(-MAX_FAILURE_LOGS) } : {}
  });
  const checked = async (work) => {
    const value = await work;
    signal?.throwIfAborted();
    return value;
  };
  try {
    const networkControl = allSteps.some(({ step }) => step.action?.type === "offline");
    const capture = (player) => checked(player.session.capture(call));
    const inspect = async (player) => {
      player.snapshot = await checked(player.session.inspect(call));
      return player.snapshot;
    };
    for (let number2 = 1; number2 <= (scenario.players ?? 1); number2 += 1) {
      const session = await checked(game.open({
        viewport,
        ...scenario.path ? { path: scenario.path } : {},
        ...networkControl ? { networkControl } : {},
        signal
      }));
      opened.push(session);
      if (session.snapshot.runtime !== "web") throw new GameTestError("Game tests run web games only.");
      const player = { number: number2, session, problems: new GameProblems(scenario.ignoreErrors ?? []), snapshot: session.snapshot, previous: void 0 };
      current = session.snapshot;
      player.previous = await capture(player);
      const loading = Date.now() + loadTimeoutMs;
      while (player.previous.analysis.likelyBlank && Date.now() < loading) {
        await delay(POLL_MS * 2, void 0, { signal });
        player.previous = await capture(player);
      }
      current = await inspect(player);
      const loadProblems = player.problems.next(player.snapshot);
      if (player.previous.analysis.likelyBlank) loadProblems.push(`the game stayed blank for ${loadTimeoutMs / 1e3} seconds after it opened`);
      if (loadProblems.length) return failed({ error: named(number2, `While loading: ${loadProblems.join("; ")}`), captureId: keep(captures, player.previous) });
      if (scenario.seed !== void 0) {
        const bridge = player.snapshot.bridgeCapabilities ?? [];
        if (!bridge.includes("setSeed")) return failed({ error: "This test sets a seed, but the game has no window.__NEXUS_STUDIO_PLAYTEST__.setSeed()." });
        const actions = [{ type: "bridge", method: "setSeed", value: scenario.seed }];
        if (bridge.includes("reset")) actions.push({ type: "bridge", method: "reset" });
        player.snapshot = await checked(session.act(actions, call));
        player.previous = await capture(player);
      }
      players.push(player);
    }
    const values = /* @__PURE__ */ new Map();
    const act = async (player, action) => {
      if (isTestAction(action)) {
        if (action.type === "reload") return checked(player.session.reload(call));
        const online = action.type === "online";
        if (!online) player.problems.network(false);
        const snapshot = await checked(player.session.setOnline(online, call));
        if (online) player.problems.network(true);
        return snapshot;
      }
      return checked(player.session.act([withValues(action, values)], call));
    };
    for (const [position, { step: written, index, setup }] of allSteps.entries()) {
      const step = written.expect ? { ...written, expect: withValues(written.expect, values, { typed: true }) } : written;
      const started = Date.now();
      const acting = step.together ? step.together.map((entry) => players[entry.player - 1]) : [players[(step.player ?? 1) - 1]];
      const label = (player, text2) => step.together ? named(player.number, text2) : text2;
      const failures = [];
      if (step.together) {
        const snapshots = await checked(game.actTogether(
          step.together.map((entry) => ({
            session: players[entry.player - 1].session,
            actions: entry.actions.map((action) => withValues(action, values))
          })),
          call
        ));
        snapshots.forEach((snapshot, at) => {
          acting[at].snapshot = snapshot;
        });
      } else if (step.action) {
        acting[0].snapshot = await act(acting[0], step.action);
      } else {
        await inspect(acting[0]);
      }
      const deadline = Date.now() + (step.expect?.timeoutMs ?? GAME_TEST_DEFAULT_TIMEOUT_MS);
      for (const player of acting) {
        let expected = snapshotFailures(player.snapshot, step.expect);
        while (expected.length && Date.now() < deadline) {
          await delay(POLL_MS, void 0, { signal });
          expected = snapshotFailures(await inspect(player), step.expect);
        }
        failures.push(...expected.map((failure) => label(player, failure)));
      }
      current = acting[0].snapshot;
      for (const [name, dotted] of Object.entries(step.remember ?? {})) {
        const { found, value } = stateAt(acting[0].snapshot.gameState, dotted);
        if (found && (typeof value === "string" || typeof value === "number" || typeof value === "boolean")) values.set(name, value);
        else failures.push(`can't remember ${name}: state ${dotted} ${found ? `is ${shown(value)}, not text or a number` : "is missing"}`);
      }
      const last = position === allSteps.length - 1;
      const frames = /* @__PURE__ */ new Map();
      let shownFrame;
      for (const player of acting) {
        const frame = await capture(player);
        frames.set(player, frame);
        const frameFailures = [];
        if (step.expect?.screenChanged && frame.data === player.previous.data) frameFailures.push(label(player, "the frame didn't change"));
        if ((step.expect?.notBlank || last) && frame.analysis.likelyBlank) frameFailures.push(label(player, "the frame looks blank"));
        frameFailures.push(...player.problems.next(last ? await inspect(player) : player.snapshot).map((problem) => named(player.number, problem)));
        if (frameFailures.length || failures.some((failure) => !step.together || failure.startsWith(`player ${player.number}:`))) shownFrame ??= frame;
        failures.push(...frameFailures);
      }
      for (const other of players) {
        if (acting.includes(other)) continue;
        const problems = other.problems.next(await inspect(other));
        if (problems.length && !failures.length) current = other.snapshot;
        failures.push(...problems.map((problem) => named(other.number, problem)));
      }
      shownFrame ??= frames.get(acting[0]);
      steps.push({
        index,
        ...setup ? { setup } : {},
        ...several ? step.together ? { together: acting.map((player) => player.number) } : { player: acting[0].number } : {},
        status: failures.length ? "failed" : "passed",
        ...failures.length ? { failures } : {},
        ...(failures.length || last) && shownFrame ? { captureId: keep(captures, shownFrame) } : {},
        durationMs: Date.now() - started
      });
      if (failures.length) return failed({});
      for (const [player, frame] of frames) player.previous = frame;
    }
    return { viewport, status: "passed", steps };
  } catch (cause) {
    if (signal?.aborted) return { viewport, status: "cancelled", steps };
    return failed({ error: message(cause) });
  } finally {
    await Promise.all(opened.map((session) => session.close().catch(() => {
    })));
  }
}

// plugins/game-tests/src/tests.ts
async function jsonFiles(root, directory) {
  try {
    const stats = await lstat(directory);
    if (!stats.isDirectory()) return void 0;
    const [project, real] = await Promise.all([realpath(root), realpath(directory)]);
    if (!real.startsWith(project + path.sep)) return void 0;
    return (await readdir(directory, { withFileTypes: true })).filter((entry) => entry.isFile() && entry.name.endsWith(".json")).map((entry) => entry.name).sort((a, b) => a.localeCompare(b)).slice(0, GAME_TEST_MAX_FILES);
  } catch (cause) {
    if (cause.code === "ENOENT") return void 0;
    throw cause;
  }
}
async function readText(file) {
  const stats = await lstat(file);
  if (stats.size > GAME_TEST_MAX_FILE_BYTES) throw new GameTestError(`It is larger than ${GAME_TEST_MAX_FILE_BYTES / 1024} KiB.`);
  return readFile(file, "utf8");
}
async function readGameTests(folder) {
  const directory = path.join(folder, GAME_TESTS_DIRECTORY);
  const names = await jsonFiles(folder, directory);
  if (!names) return [];
  const setupDirectory = path.join(directory, "setup");
  const setups = new Map(
    await Promise.all(
      (await jsonFiles(folder, setupDirectory) ?? []).map(async (file) => {
        try {
          return [file, parseGameTestSetup(await readText(path.join(setupDirectory, file)))];
        } catch (cause) {
          return [file, cause instanceof GameTestError ? cause : new GameTestError(message(cause))];
        }
      })
    )
  );
  return Promise.all(
    names.map(async (file) => {
      try {
        const scenario = parseGameTest(await readText(path.join(directory, file)), setups);
        return {
          file: { file, name: scenario.name, steps: (scenario.setupSteps?.length ?? 0) + scenario.steps.length, players: scenario.players ?? 1, viewports: scenario.viewports ?? [GAME_TEST_DEFAULT_VIEWPORT] },
          scenario
        };
      } catch (cause) {
        return { file: { file, error: message(cause) } };
      }
    })
  );
}
var overall = (statuses) => statuses.includes("failed") ? "failed" : statuses.includes("cancelled") ? "cancelled" : "passed";
var GameTests = class {
  constructor(folder, game, options = {}) {
    this.folder = folder;
    this.game = game;
    this.options = options;
  }
  folder;
  game;
  options;
  #current;
  async state() {
    const files2 = (await readGameTests(this.folder)).map((entry) => entry.file);
    const run = this.#current?.run;
    return { files: files2, ...run ? { run: structuredClone(run) } : {} };
  }
  /** A test file's scenario, its setup's steps first, for the panel's details; undefined when the file can't be read. */
  async detail(file) {
    return (await readGameTests(this.folder)).find((entry) => entry.file.file === file)?.scenario;
  }
  /** Starts a run of the named files, or all of them. The returned run finishes with `done`. */
  async start({ files: files2, source }) {
    const game = this.game;
    if (!game) throw new GameTestError("Game tests need the game capability, which this plugin wasn't given.");
    const entries = await readGameTests(this.folder);
    if (!entries.length) throw new GameTestError(`This project has no game tests. Add them as JSON files in ${GAME_TESTS_DIRECTORY}/.`);
    const missing = files2?.filter((file) => !entries.some((entry) => entry.file.file === file));
    if (missing?.length) throw new GameTestError(`No game test named ${missing.join(", ")} in ${GAME_TESTS_DIRECTORY}/.`);
    const chosen = files2 ? entries.filter((entry) => files2.includes(entry.file.file)) : entries;
    await this.cancel();
    const run = { id: randomUUID2(), status: "running", source, startedAt: (/* @__PURE__ */ new Date()).toISOString(), files: chosen.map((entry) => entry.file.file), scenarios: [] };
    const controller = new AbortController();
    const current = { run, files: entries.map((entry) => entry.file), captures: /* @__PURE__ */ new Map(), controller, done: Promise.resolve(run) };
    this.#current = current;
    const changed = () => {
      if (this.#current === current) this.options.onChange?.(structuredClone(run));
    };
    current.done = (async () => {
      for (const entry of chosen) {
        const result = { file: entry.file.file, name: entry.file.name ?? entry.file.file, status: "passed", viewports: [] };
        run.scenarios.push(result);
        changed();
        if (!entry.scenario) {
          Object.assign(result, { status: "failed", error: entry.file.error });
          continue;
        }
        for (const viewport of entry.scenario.viewports ?? [GAME_TEST_DEFAULT_VIEWPORT]) {
          if (controller.signal.aborted) break;
          result.viewports.push(await runGameTestViewport(game, entry.scenario, viewport, current.captures, controller.signal, { loadTimeoutMs: this.options.loadTimeoutMs }));
          result.status = overall(result.viewports.map((item) => item.status));
          changed();
        }
        if (controller.signal.aborted) {
          if (result.status === "passed") result.status = "cancelled";
          break;
        }
      }
      run.status = controller.signal.aborted ? "cancelled" : overall(run.scenarios.map((item) => item.status));
      run.finishedAt = (/* @__PURE__ */ new Date()).toISOString();
      changed();
      return run;
    })();
    return { run: structuredClone(run), done: current.done };
  }
  /** Runs the named files, or all, and waits for the result; aborting the signal ends the run. */
  async run(options, signal) {
    const { done } = await this.start(options);
    const current = this.#current;
    const cancel = () => current?.controller.abort();
    if (signal?.aborted) cancel();
    signal?.addEventListener("abort", cancel, { once: true });
    try {
      return structuredClone(await done);
    } finally {
      signal?.removeEventListener("abort", cancel);
    }
  }
  /** Ends the run, if one is going, and waits for its windows to close. */
  async cancel() {
    const current = this.#current;
    if (!current || current.run.status !== "running") return;
    current.controller.abort();
    await current.done.catch(() => {
    });
  }
  /** A frame the latest run kept. */
  capture(runId, captureId) {
    return this.#current?.run.id === runId ? this.#current.captures.get(captureId) : void 0;
  }
  dispose() {
    this.#current?.controller.abort();
  }
};

// plugins/game-tests/src/unit.ts
import { spawn } from "node:child_process";
import { randomUUID as randomUUID3 } from "node:crypto";
import { access, readFile as readFile2 } from "node:fs/promises";
import path2 from "node:path";
var UNIT_TEST_OUTPUT_CHARS = 64 * 1024;
var UNIT_TEST_MAX_FAILURES = 50;
var UNIT_TEST_MAX_TESTS = 1e3;
var UNIT_TEST_TIMEOUT_MS = 5 * 6e4;
var MANAGERS = ["npm", "pnpm", "yarn", "bun"];
var UnitTestError = class extends Error {
};
var PLACEHOLDER = /no test specified/i;
var LOCKFILES = [
  ["pnpm-lock.yaml", "pnpm"],
  ["yarn.lock", "yarn"],
  ["bun.lockb", "bun"],
  ["bun.lock", "bun"],
  ["package-lock.json", "npm"]
];
var exists = (file) => access(file).then(() => true, () => false);
async function packageManager(folder, manifest) {
  if (typeof manifest.packageManager === "string") {
    const name = manifest.packageManager.split("@")[0];
    if (MANAGERS.includes(name)) return name;
  }
  for (const [file, manager] of LOCKFILES) if (await exists(path2.join(folder, file))) return manager;
  return "npm";
}
async function findScript(folder) {
  let manifest;
  try {
    manifest = JSON.parse(await readFile2(path2.join(folder, "package.json"), "utf8"));
  } catch {
    return void 0;
  }
  const script = manifest.scripts?.test;
  if (typeof script !== "string" || !script.trim() || PLACEHOLDER.test(script)) return void 0;
  const manager = await packageManager(folder, manifest);
  return { command: `${manager} run test`, script: script.trim(), folder, manager };
}
var ANSI = /\u001b\[[0-9;?]*[ -/]*[@-~]/g;
var Output = class {
  #text = "";
  append(chunk) {
    this.#text += chunk.replace(ANSI, "").replace(/\r\n?/g, "\n");
    if (this.#text.length > UNIT_TEST_OUTPUT_CHARS * 2) this.#text = this.#text.slice(-UNIT_TEST_OUTPUT_CHARS);
  }
  get text() {
    return this.#text.length > UNIT_TEST_OUTPUT_CHARS ? `\u2026
${this.#text.slice(-UNIT_TEST_OUTPUT_CHARS)}` : this.#text;
  }
};
function readUnitTestOutput(output) {
  const text2 = output.replace(ANSI, "");
  const number2 = (pattern) => {
    const match = pattern.exec(text2);
    return match ? Number(match[1]) : void 0;
  };
  let passed;
  let failed;
  const summary = /^\s*Tests\s+(.+?)\s*\(\d+\)\s*$/m.exec(text2) ?? /^Tests:\s+(.+?),\s*\d+ total\s*$/m.exec(text2);
  if (summary) {
    passed = Number(/(\d+) passed/.exec(summary[1])?.[1] ?? 0);
    failed = Number(/(\d+) failed/.exec(summary[1])?.[1] ?? 0);
  } else {
    passed = number2(/^(?:#|ℹ) pass (\d+)\s*$/m) ?? number2(/^\s*(\d+) pass\s*$/m);
    failed = number2(/^(?:#|ℹ) fail (\d+)\s*$/m) ?? number2(/^\s*(\d+) fail\s*$/m);
  }
  const failures = /* @__PURE__ */ new Map();
  const add = (name, detail) => {
    name = name.trim();
    if (!name || failures.has(name) || failures.size >= UNIT_TEST_MAX_FAILURES) return;
    failures.set(name, detail?.trim() ? { name, message: detail.trim() } : { name });
  };
  const lines = text2.split("\n");
  const nextLine = (index) => lines.slice(index + 1).find((line) => line.trim())?.trim();
  const specFailures = lines.findIndex((line) => line.startsWith("\u2716 failing tests:"));
  lines.forEach((line, index) => {
    let match;
    if (match = /^\s*FAIL\s+(\S.* > .+)$/.exec(line)) return add(match[1], nextLine(index));
    if (match = /^\s*● (.+ › .+)$/.exec(line)) return add(match[1], nextLine(index));
    if (match = /^\(fail\) (.+?)(?: \[[\d.]+m?s\])?$/.exec(line)) return add(match[1]);
    if (specFailures >= 0 && index > specFailures && (match = /^✖ (.+?) \([\d.]+m?s\)$/.exec(line))) return add(match[1], nextLine(index));
    if (match = /^(\s*)not ok \d+ - (.+?)(?: # .*)?$/.exec(line)) {
      const block = [];
      for (const item of lines.slice(index + 1)) {
        if (item.trim() === "...") break;
        block.push(item);
      }
      if (block.some((item) => item.includes("failureType: 'subtestsFailed'"))) return;
      const at = block.findIndex((item) => /^\s*error: /.test(item));
      const value = at >= 0 ? block[at].replace(/^\s*error: /, "").trim() : void 0;
      const indent = at >= 0 ? /^\s*/.exec(block[at])[0].length : 0;
      const continued = () => {
        const end = block.findIndex((item, row) => row > at && item.trim() && /^\s*/.exec(item)[0].length <= indent);
        return block.slice(at + 1, end < 0 ? void 0 : end).map((item) => item.trim()).filter(Boolean).slice(0, 4).join(" ");
      };
      add(match[2], value && /^[|>][-+]?$/.test(value) ? continued() : value?.replace(/^(['"])(.*)\1$/, "$2"));
    }
  });
  const listed = readUnitTestList(text2);
  const counted = (passed ?? 0) + (failed ?? 0);
  const tests = listed.filter((test) => test.status !== "skipped").length >= counted ? listed : [];
  for (const test of tests) {
    if (test.status !== "failed" || test.message) continue;
    const found = [...failures.values()].find((failure) => failure.name === test.name || /(?: > | › )/.test(failure.name) && failure.name.split(/ > | › /).at(-1) === test.name);
    if (found?.message) test.message = found.message;
  }
  passed ??= tests.length ? tests.filter((test) => test.status === "passed").length : void 0;
  failed ??= tests.length ? tests.filter((test) => test.status === "failed").length : void 0;
  return {
    ...passed !== void 0 ? { passed } : {},
    ...failed !== void 0 ? { failed } : {},
    ...failures.size ? { failures: [...failures.values()] } : {},
    ...tests.length ? { tests } : {}
  };
}
var TEST_FILE = /^\S*?[^\s/]+[._-](?:test|spec)\.[cm]?[jt]sx?$/;
var ms = (value, unit = "ms") => value === void 0 ? void 0 : Number(value) * (unit === "s" ? 1e3 : 1);
var indentOf = (line) => /^\s*/.exec(line)[0].length;
var groupsAt = (stack, indent) => {
  while (stack.length && stack.at(-1).indent >= indent) stack.pop();
  return stack.map((item) => item.name);
};
function readUnitTestList(text2) {
  const tests = [];
  const add = (test) => {
    if (tests.length >= UNIT_TEST_MAX_TESTS || !test.name.trim()) return;
    tests.push({
      name: test.name.trim(),
      ...test.groups?.length ? { groups: test.groups } : {},
      ...test.file ? { file: test.file } : {},
      status: test.status,
      ...test.durationMs !== void 0 && Number.isFinite(test.durationMs) ? { durationMs: test.durationMs } : {},
      ...test.message ? { message: test.message } : {}
    });
  };
  const lines = text2.split("\n");
  const subtests = [];
  const suites = [];
  const groups = [];
  let file;
  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    let match;
    if (line.startsWith("\u2716 failing tests:")) break;
    if (match = /^(\s*)# Subtest: (.+)$/.exec(line)) {
      groupsAt(subtests, match[1].length);
      subtests.push({ indent: match[1].length, name: match[2] });
      continue;
    }
    if (match = /^(\s*)(not ok|ok) \d+ - (.+?)(?: # (SKIP|TODO)\b.*)?$/i.exec(line)) {
      const block = [];
      if (lines[index + 1]?.trim() === "---") for (const item of lines.slice(index + 2)) {
        if (item.trim() === "...") break;
        block.push(item);
      }
      const parents = groupsAt(subtests, match[1].length);
      if (block.some((item) => /^\s*type: 'suite'/.test(item))) continue;
      const duration = block.map((item) => /^\s*duration_ms: ([\d.]+)/.exec(item)?.[1]).find(Boolean);
      add({ name: match[3], groups: parents, status: match[4] ? "skipped" : match[2] === "ok" ? "passed" : "failed", durationMs: ms(duration) });
      continue;
    }
    if (match = /^(\s*)▶ (.+?)(?: \([\d.]+m?s\))?$/.exec(line)) {
      const indent = match[1].length;
      const open = suites.at(-1);
      if (open?.indent === indent && open.name === match[2]) suites.pop();
      else {
        groupsAt(suites, indent);
        suites.push({ indent, name: match[2] });
      }
      continue;
    }
    if (match = /^(\s*)([✔✖﹣]) (.+?) \(([\d.]+)(m?s)\)(?: # (SKIP|TODO)\b.*)?$/.exec(line)) {
      const indent = match[1].length;
      const open = suites.at(-1);
      if (open?.indent === indent && open.name === match[3]) {
        suites.pop();
        continue;
      }
      add({ name: match[3], groups: groupsAt(suites, indent), status: match[2] === "\uFE63" || match[6] ? "skipped" : match[2] === "\u2714" ? "passed" : "failed", durationMs: ms(match[4], match[5]) });
      continue;
    }
    if ((match = /^(\S+):$/.exec(line)) && TEST_FILE.test(match[1])) {
      file = match[1];
      continue;
    }
    if (match = /^\((pass|fail|skip|todo)\) (.+?)(?: \[([\d.]+)(m?s)\])?$/.exec(line)) {
      const path3 = match[2].split(" > ");
      add({ name: path3.pop(), groups: path3, file, status: match[1] === "pass" ? "passed" : match[1] === "fail" ? "failed" : "skipped", durationMs: ms(match[3], match[4]) });
      continue;
    }
    if (match = /^(PASS|FAIL) +(\S+)/.exec(line)) {
      file = match[2].replace(/^\.\//, "");
      groups.length = 0;
      continue;
    }
    if (match = /^(\s+)([✓✕○✎]) (?:(skipped|todo) )?(.+?)(?: \((\d+) ms\))?$/.exec(line)) {
      const indent = match[1].length;
      const path3 = match[4].split(" > ");
      if (path3.length > 1 && TEST_FILE.test(path3[0])) {
        const last = path3.pop().replace(/ (\d+(?:\.\d+)?)(m?s)$/, "");
        const duration = / (\d+(?:\.\d+)?)(m?s)$/.exec(match[4]);
        add({ name: last, groups: path3.slice(1), file: path3[0], status: match[2] === "\u2713" ? "passed" : match[2] === "\u2715" ? "failed" : "skipped", durationMs: ms(duration?.[1], duration?.[2]) });
        continue;
      }
      add({ name: match[4], groups: groupsAt(groups, indent), file, status: match[2] === "\u2713" ? "passed" : match[2] === "\u2715" ? "failed" : "skipped", durationMs: ms(match[5]) });
      continue;
    }
    if ((match = /^\s*([×↓]) (\S+) > (.+?)(?: (\d+(?:\.\d+)?)(m?s))?$/.exec(line)) && TEST_FILE.test(match[2])) {
      const path3 = match[3].split(" > ");
      const next = lines[index + 1]?.trim();
      add({ name: path3.pop(), groups: path3, file: match[2], status: match[1] === "\xD7" ? "failed" : "skipped", durationMs: ms(match[4], match[5]), message: next?.startsWith("\u2192 ") ? next.slice(2) : void 0 });
      continue;
    }
    if (file && /^\s+\S/.test(line) && !/^\s*[●›→]/.test(line) && groups !== void 0) {
      const indent = indentOf(line);
      const name = line.trim();
      if (!/^(Tests|Test Suites|Snapshots|Time):/.test(name)) {
        groupsAt(groups, indent);
        groups.push({ indent, name });
      }
    }
  }
  return tests;
}
function listingArguments(script, manager) {
  if (/[;&|<>`$]/.test(script)) return [];
  const runner = /^(?:npx\s+|bunx\s+|pnpm\s+(?:exec\s+)?|yarn\s+)?(vitest|jest)(?:\s|$)/.exec(script.trim())?.[1];
  const extra = runner === "vitest" ? ["--reporter=verbose"] : runner === "jest" ? ["--verbose"] : [];
  return extra.length && manager === "npm" ? ["--", ...extra] : extra;
}
var Cancelled = class extends Error {
};
function environment() {
  const result = { ...process.env };
  // compat: the app's variables are NEXUS_STUDIO_*, and older setups may still pass the previous prefix; keep both out of a test run.
  for (const name of Object.keys(result)) if (name.toUpperCase().startsWith("NEXUS_STUDIO_") || name.toUpperCase().startsWith("OHMYGAME_")) delete result[name];
  return { ...result, CI: "1", NO_COLOR: "1", FORCE_COLOR: "0" };
}
function runCommand(command, args, cwd, output, signal, timeoutMs) {
  return new Promise((resolve, reject) => {
    const windows = process.platform === "win32";
    const child = spawn(command, args, { cwd, env: environment(), stdio: ["ignore", "pipe", "pipe"], detached: !windows, shell: windows, windowsHide: true });
    child.stdout.setEncoding("utf8").on("data", (chunk) => output.append(chunk));
    child.stderr.setEncoding("utf8").on("data", (chunk) => output.append(chunk));
    let stopped;
    const kill = () => {
      if (!child.pid) return;
      try {
        if (windows) spawn("taskkill", ["/pid", String(child.pid), "/t", "/f"], { stdio: "ignore", windowsHide: true });
        else process.kill(-child.pid, "SIGKILL");
      } catch {
      }
    };
    const stop = (reason) => {
      stopped ??= reason;
      kill();
    };
    const abort = () => stop(new Cancelled());
    const timer = setTimeout(() => stop(new UnitTestError(`The tests didn't finish within ${Math.round(timeoutMs / 6e4)} minutes, so they were stopped.`)), timeoutMs);
    if (signal.aborted) abort();
    signal.addEventListener("abort", abort, { once: true });
    child.once("error", (cause) => {
      stopped ??= cause;
    });
    child.once("close", (code) => {
      clearTimeout(timer);
      signal.removeEventListener("abort", abort);
      kill();
      if (stopped) reject(stopped);
      else resolve(code ?? void 0);
    });
  });
}
var UnitTests = class {
  constructor(folder, options = {}) {
    this.folder = folder;
    this.options = options;
  }
  folder;
  options;
  #current;
  async state() {
    const found = await findScript(this.folder);
    const run = this.#current?.run;
    return { ...found ? { script: { command: found.command, script: found.script } } : {}, ...run ? { run: structuredClone(run) } : {} };
  }
  /** Starts a run, ending the current one. The returned run finishes with `done`. */
  async start() {
    const found = await findScript(this.folder);
    if (!found) throw new UnitTestError('This project has no unit tests: its package.json has no "test" script.');
    await this.cancel();
    const run = { id: randomUUID3(), status: "running", phase: "testing", startedAt: (/* @__PURE__ */ new Date()).toISOString(), command: found.command, output: "" };
    const controller = new AbortController();
    const current = { run, controller, done: Promise.resolve(run) };
    this.#current = current;
    const changed = () => {
      if (this.#current === current) this.options.onChange?.(structuredClone(run));
    };
    const output = new Output();
    const timeoutMs = this.options.timeoutMs ?? UNIT_TEST_TIMEOUT_MS;
    current.done = (async () => {
      try {
        if (!await exists(path2.join(found.folder, "node_modules"))) {
          run.phase = "installing";
          changed();
          const code2 = await runCommand(found.manager, ["install"], found.folder, output, controller.signal, timeoutMs);
          if (code2 !== 0) throw new UnitTestError(`Installing the project's dependencies failed (exit code ${code2 ?? "unknown"}).`);
          run.phase = "testing";
          changed();
        }
        const code = await runCommand(found.manager, ["run", "test", ...listingArguments(found.script, found.manager)], found.folder, output, controller.signal, timeoutMs);
        Object.assign(run, readUnitTestOutput(output.text), { exitCode: code, status: code === 0 ? "passed" : "failed" });
      } catch (cause) {
        if (controller.signal.aborted || cause instanceof Cancelled) run.status = "cancelled";
        else {
          run.status = "error";
          run.error = cause instanceof Error ? cause.message : String(cause);
        }
      }
      delete run.phase;
      run.output = output.text;
      run.finishedAt = (/* @__PURE__ */ new Date()).toISOString();
      changed();
      return run;
    })();
    changed();
    return { run: structuredClone(run), done: current.done };
  }
  /** Runs the tests and waits for the result; aborting the signal ends the run. */
  async run(signal) {
    const { done } = await this.start();
    const current = this.#current;
    const cancel = () => current?.controller.abort();
    if (signal?.aborted) cancel();
    signal?.addEventListener("abort", cancel, { once: true });
    try {
      return structuredClone(await done);
    } finally {
      signal?.removeEventListener("abort", cancel);
    }
  }
  async cancel() {
    const current = this.#current;
    if (!current || current.run.status !== "running") return;
    current.controller.abort();
    await current.done.catch(() => void 0);
  }
  dispose() {
    this.#current?.controller.abort();
  }
};

// plugins/game-tests/src/index.ts
var files = (input) => {
  const value = input?.files;
  return Array.isArray(value) && value.every((item) => typeof item === "string") ? value : void 0;
};
var progress = (call) => (run) => call.progress(`Running ${Math.max(1, run.scenarios.length)} of ${run.files.length}`);
function activate(context) {
  const folder = context.project?.folder;
  if (!folder) return;
  let report;
  const game = new GameTests(folder, context.game, { onChange: (run) => report?.(run) });
  const unit = new UnitTests(folder);
  context.onDispose(() => {
    game.dispose();
    unit.dispose();
  });
  const plainly = async (work) => {
    try {
      return await work();
    } catch (cause) {
      if (cause instanceof GameTestError || cause instanceof UnitTestError) throw new Error(cause.message);
      throw cause;
    }
  };
  context.registerTool(
    "game_test",
    (input, call) => plainly(async () => {
      const operation = input?.operation;
      if (operation === "list") return filesSummary((await game.state()).files);
      report = progress(call);
      return runSummary(await game.run({ files: files(input), source: "agent" }, call.signal));
    })
  );
  context.registerCommand("state", async () => ({ game: await game.state(), unit: await unit.state() }));
  context.registerCommand(
    "run",
    (input, call) => plainly(async () => {
      report = progress(call);
      return game.run({ files: files(input), source: "person" }, call.signal);
    })
  );
  context.registerCommand("cancel", async () => {
    await game.cancel();
    return null;
  });
  context.registerCommand("detail", async (input) => {
    const file = input?.file;
    return typeof file === "string" ? await game.detail(file) ?? null : null;
  });
  context.registerCommand("capture", async (input) => {
    const { runId, captureId } = input ?? {};
    const capture = typeof runId === "string" && typeof captureId === "string" ? game.capture(runId, captureId) : void 0;
    return capture ? { mediaType: capture.mediaType, data: capture.data } : null;
  });
  context.registerCommand("unitRun", (_input, call) => plainly(() => unit.run(call.signal)));
  context.registerCommand("unitCancel", async () => {
    await unit.cancel();
    return null;
  });
}
export {
  activate
};
