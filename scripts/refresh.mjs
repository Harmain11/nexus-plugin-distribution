import {readFile,writeFile,mkdir} from "node:fs/promises";
import {createHash} from "node:crypto";
import path from "node:path";

const root = process.cwd();
const upstream = "https://plugins.ohmygame.ai/plugins/v2/";
const distribution = "https://raw.githubusercontent.com/Harmain11/nexus-plugin-distribution/main/";
const allowedRepositories = new Set(["WhiteTowerAI/ohmygame-plugins", "muxi0930/pixel-preview"]);
const digest = (data) => createHash("sha256").update(data).digest("hex");
async function download(url) {
  let last;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetch(url, {signal: AbortSignal.timeout(45000)});
      if (!response.ok) throw new Error("HTTP " + response.status);
      return Buffer.from(await response.arrayBuffer());
    } catch (error) { last = error; }
  }
  throw new Error("Download failed for " + url, {cause: last});
}
const pointer = JSON.parse((await download(upstream + "index.json")).toString("utf8"));
if (!/^index\.[a-f0-9]{64}\.json$/.test(pointer.latest) || pointer.latest !== "index." + pointer.sha256 + ".json") throw Error("Invalid upstream catalog pointer");
const source = await download(upstream + pointer.latest);
if (digest(source) !== pointer.sha256) throw Error("Upstream catalog checksum mismatch");
const index = JSON.parse(source.toString("utf8"));
const files = new Map();
for (const version of index.versions) {
  if (!allowedRepositories.has(version.repository)) throw Error("Review redistribution rights for " + version.repository);
  if (version.release) {
    const url = new URL(version.release.url);
    if (url.origin !== "https://plugins.ohmygame.ai" || !url.pathname.startsWith("/plugins/packages/")) throw Error("Unexpected package URL");
    const relative = url.pathname.slice("/plugins/".length);
    files.set(relative, {url: url.href, sha256: version.release.sha256, size: version.release.size});
    version.release.url = distribution + relative;
    delete version.github;
  }
  for (const asset of [version.plugin?.icon, ...(version.plugin?.screenshots ?? []).map((item) => item.path)].filter(Boolean)) {
    if (!/^assets\/[a-f0-9]{64}\.[a-z0-9]+$/.test(asset)) throw Error("Unexpected asset path " + asset);
    files.set("v2/" + asset, {url: upstream + asset, sha256: asset.match(/[a-f0-9]{64}/)[0]});
  }
}
let next = 0;
const queue = [...files];
await Promise.all(Array.from({length: 6}, async () => {
  while (next < queue.length) {
    const [name, file] = queue[next++];
    const bytes = await download(file.url);
    if (digest(bytes) !== file.sha256 || (file.size && bytes.length !== file.size)) throw Error("Integrity failure " + name);
    const target = path.join(root, name);
    await mkdir(path.dirname(target), {recursive: true});
    await writeFile(target, bytes);
  }
}));
const bytes = Buffer.from(JSON.stringify(index));
const hash = digest(bytes);
await mkdir(path.join(root, "v2"), {recursive: true});
await writeFile(path.join(root, "v2", "index." + hash + ".json"), bytes);
await writeFile(path.join(root, "v2", "index.json"), JSON.stringify({schemaVersion: 2, latest: "index." + hash + ".json", sha256: hash, generatedAt: pointer.generatedAt}, null, 2) + "\n");
console.log("Verified " + files.size + " files from " + index.versions.length + " releases");

