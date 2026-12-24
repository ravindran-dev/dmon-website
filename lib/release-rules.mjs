// Shared by the site, the validator and the tests.
const CHANNELS = ["stable", "beta", "preview", "development"];
const STATUSES = ["draft", "published", "superseded", "withdrawn"];
const KINDS = ["iso", "checksum", "signature", "manifest"];
const HOSTS = ["downloads.sourceforge.net", "downloads.dmonos.tech", "github.com"];

export function problems(r) {
  const out = [];
  const bad = (m) => out.push(`${r?.version ?? "?"}: ${m}`);
  if (!r || typeof r !== "object") return ["not an object"];
  if (!/^\d+\.\d+\.\d+(-[a-z]+\.\d+)?$/.test(r.version ?? "")) bad("bad version");
  if (!CHANNELS.includes(r.channel)) bad("bad channel");
  if (!STATUSES.includes(r.status)) bad("bad status");
  if (!/^\d{4}-\d\d-\d\d$/.test(r.publishedAt ?? "") || Number.isNaN(Date.parse(r.publishedAt))) bad("bad date");
  if (!Array.isArray(r.artifacts)) return [...out, `${r.version}: no artifacts list`];
  for (const a of r.artifacts) {
    if (!KINDS.includes(a.kind)) bad(`bad artifact kind ${a.kind}`);
    let u; try { u = new URL(a.url); } catch { bad(`bad url for ${a.filename}`); continue; }
    if (u.protocol !== "https:" || !HOSTS.includes(u.hostname)) bad(`untrusted host for ${a.filename}`);
    if (!u.pathname.endsWith("/" + a.filename)) bad(`url does not end in ${a.filename}`);
    if (a.kind === "iso" && !(Number.isInteger(a.bytes) && a.bytes > 1e8)) bad("iso without a real size");
    if (a.kind === "iso" && !/^[0-9a-f]{64}$/.test(a.sha256 ?? "")) bad("iso without a sha256");
  }
  if (r.status === "published" && !r.artifacts.some((a) => a.kind === "iso")) bad("published without an iso");
  return out;
}
const newest = (l) => [...l].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))[0] ?? null;
/** What /download offers: newest valid published stable release, else the newest valid published one. */
export function recommended(list) {
  const ok = list.filter((r) => r?.status === "published" && problems(r).length === 0);
  return newest(ok.filter((r) => r.channel === "stable")) ?? newest(ok);
}
export const visible = (list) => list.filter((r) => r?.status !== "draft" && problems(r).length === 0);
