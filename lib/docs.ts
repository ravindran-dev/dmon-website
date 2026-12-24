import { readdirSync, readFileSync } from "node:fs";
import { Marked, type Tokens } from "marked";
export type Doc = { slug: string; title: string; category: string; summary: string; order: number; verified: string; body: string; text: string };
const dir = "content/docs";
export const docs: Doc[] = readdirSync(dir).filter((f) => f.endsWith(".md")).map((f) => {
  const s = readFileSync(`${dir}/${f}`, "utf8"), i = s.indexOf("\n---\n", 4), head = s.slice(4, i), body = s.slice(i + 5);
  const m = Object.fromEntries(head.trim().split("\n").map((l) => [l.slice(0, l.indexOf(":")), l.slice(l.indexOf(":") + 1).trim()]));
  return { slug: f.slice(0, -3), title: m.title, category: m.category, summary: m.summary, order: +m.order, verified: m.verified, body, text: body.replace(/[`*|#>\[\]-]+/g, " ").replace(/\s+/g, " ") };
}).sort((a, b) => a.order - b.order);
export const slug = (s: string) => s.toLowerCase().replace(/<[^>]+>/g, "").replace(/&[^;]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export const codeHtml = (code: string) => `<div class="code"><pre tabindex="0"><code>${esc(code).split("\n").map((l) => l.replace(/^(\S+)/, "<b>$1</b>")).join("\n")}</code></pre><button type="button" class="copy" data-copy="${esc(code)}">Copy</button></div>`;
export function render(body: string) {
  const toc: { id: string; text: string }[] = [];
  const md = new Marked({ renderer: {
    heading({ tokens, depth }: Tokens.Heading) { const t = this.parser.parseInline(tokens); const id = slug(t); if (depth === 2) toc.push({ id, text: t.replace(/<[^>]+>/g, "") }); return `<h${depth} id="${id}">${t}</h${depth}>`; },
    code({ text }: Tokens.Code) { return codeHtml(text); },
    html() { return ""; }, // articles are plain Markdown
  } });
  const html = (md.parse(body) as string).replace(/<table>/g, '<div class="table" tabindex="0" role="region" aria-label="Table"><table>').replace(/<\/table>/g, "</table></div>");
  return { html, toc };
}
