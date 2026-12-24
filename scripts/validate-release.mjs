import { readFileSync } from "node:fs";
import { problems, recommended } from "../lib/release-rules.mjs";
const list = JSON.parse(readFileSync("content/releases/releases.json", "utf8"));
const bad = list.flatMap(problems);
if (new Set(list.map((r) => r.version)).size !== list.length) bad.push("duplicate version");
if (bad.length) { console.error(bad.join("\n")); process.exit(1); }
// --remote also asks the host for size and checksum, without downloading the ISO
if (process.argv.includes("--remote")) for (const r of list) {
  const iso = r.artifacts.find((a) => a.kind === "iso"), sum = r.artifacts.find((a) => a.kind === "checksum");
  if (!iso) continue;
  const head = await fetch(iso.url, { method: "HEAD", signal: AbortSignal.timeout(30000) });
  if (!head.ok || Number(head.headers.get("content-length")) !== iso.bytes) { console.error(`${r.version}: hosted size differs`); process.exit(1); }
  if (sum) { const t = await (await fetch(sum.url)).text(); if (t.trim() !== `${iso.sha256}  ${iso.filename}`) { console.error(`${r.version}: hosted checksum differs`); process.exit(1); } }
  console.log(`${r.version}: hosted size${sum ? " and checksum" : ""} match`);
}
console.log(`${list.length} release(s) valid; offered on /download: ${recommended(list)?.version ?? "none"}`);
