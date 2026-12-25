// GitHub Pages cannot send headers, so the policy is a meta tag listing each page's inline script hashes.
import { readdirSync, readFileSync, writeFileSync } from "node:fs"; import { createHash } from "node:crypto";
let n = 0;
for (const f of readdirSync("out", { recursive: true })) { if (!f.endsWith(".html")) continue;
  let h = readFileSync(`out/${f}`, "utf8"); const hashes = new Set();
  for (const [, attrs, body] of h.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) if (body && !/\bsrc=/.test(attrs) && !attrs.includes("ld+json")) hashes.add(`'sha256-${createHash("sha256").update(body).digest("base64")}'`);
  const csp = `default-src 'none'; script-src 'self' ${[...hashes].join(" ")}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; media-src 'self'; connect-src 'self'${f.startsWith("contact") ? " https://formsubmit.co" : ""}; manifest-src 'self'; base-uri 'none'; form-action 'none'`;
  h = h.replace(/<head>/, `<head><meta http-equiv="Content-Security-Policy" content="${csp}"/><meta name="referrer" content="strict-origin-when-cross-origin"/>`); writeFileSync(`out/${f}`, h); n++; }
writeFileSync("out/.nojekyll", ""); console.log(`policy added to ${n} pages`);
