// Downloads the official, unmodified web fonts from Fontshare. The licence allows
// self-hosting but not redistribution, so they are never committed.
import { existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os"; import { join } from "node:path";
const dir = "public/fonts"; mkdirSync(dir, { recursive: true });
const fonts = [["cabinet-grotesk", "CabinetGrotesk_Complete", "CabinetGrotesk-Variable.woff2"], ["satoshi", "Satoshi_Complete", "Satoshi-Variable.woff2"]];
for (const [slug, root, file] of fonts) {
  if (existsSync(join(dir, file))) continue;
  const tmp = mkdtempSync(join(tmpdir(), "font-"));
  try {
    const res = await fetch(`https://api.fontshare.com/v2/fonts/download/${slug}`, { signal: AbortSignal.timeout(40000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const zip = join(tmp, "f.zip"); writeFileSync(zip, Buffer.from(await res.arrayBuffer()));
    const read = (p) => execFileSync("unzip", ["-p", zip, `${root}/${p}`], { maxBuffer: 1e7 });
    const woff = read(`Fonts/WEB/fonts/${file}`);
    if (woff.subarray(0, 4).toString() !== "wOF2") throw new Error("not a woff2 file");
    writeFileSync(join(dir, file), woff); writeFileSync(join(dir, "FFL.txt"), read("License/FFL.txt"));
    console.log("fetched", file);
  } catch (e) {
    console.error(`${slug}: ${e.message}`);
    if (process.env.CI) process.exit(1); // never publish without the brand fonts
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}
