// Every internal link, image and #anchor in the built site must exist.
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
const pages = readdirSync("out", { recursive: true }).filter((f) => f.endsWith(".html")), bad = [], outside = new Set(); let n = 0;
const file = (p) => { const f = "out" + decodeURIComponent(p); return existsSync(f) && statSync(f).isFile() ? f : existsSync(f + "/index.html") ? f + "/index.html" : null; };
for (const p of pages) { const h = readFileSync(`out/${p}`, "utf8").replace(/<script[\s\S]*?<\/script>/g, "");
  if ((h.match(/<h1\b/g) ?? []).length !== 1 && p !== "_not-found/index.html") bad.push(`${p}: needs exactly one h1`);
  for (const [, , raw] of h.matchAll(/\b(href|src)="([^"]*)"/g)) { const u = raw.replaceAll("&amp;", "&"); n++;
    if (u === "" || u === "#") bad.push(`${p}: empty link`); else if (/^https?:/.test(u)) outside.add(u); else if (!/^(mailto|data|upi):/.test(u)) { const [path, hash] = u.split("#"), here = path ? path.split("?")[0] : "/" + p; const t = file(here); if (!t) bad.push(`${p}: ${u}`); else if (hash && !readFileSync(t, "utf8").includes(`id="${hash}"`)) bad.push(`${p}: no anchor ${u}`); } } }
if (process.argv.includes("--external")) await Promise.all([...outside].filter((u) => !u.startsWith("https://dmonos.tech") && !u.includes("linkedin.com")).map(async (u) => { try { const r = await fetch(u, { method: "HEAD", signal: AbortSignal.timeout(20000) }); if (r.status >= 400) bad.push(`${r.status} ${u}`); } catch (e) { bad.push(`${e.name} ${u}`); } }));
if (bad.length) { console.error([...new Set(bad)].join("\n")); process.exit(1); } console.log(`${pages.length} pages, ${n} links, ${outside.size} external: all good`);
