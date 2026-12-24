import { PageHead, Section, Code, Ext, Button } from "@/components/ui";
import { releases, iso, size, day } from "@/lib/releases";
import { meta, REPO } from "@/lib/site";
type P = { params: Promise<{ version: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => releases.map((r) => ({ version: r.version }));
export async function generateMetadata({ params }: P) { const v = (await params).version; return meta(`Release ${v}`, releases.find((r) => r.version === v)!.summary, `/releases/${v}/`); }
export default async function Page({ params }: P) {
  const v = (await params).version, r = releases.find((x) => x.version === v)!, f = iso(r);
  return <><PageHead title={r.version} tone="c" crumbs={[["Releases", "/releases/"]]}><p>{r.summary}</p><p className="meta"><span className="tag">{r.channel}</span><time dateTime={r.publishedAt}>{day(r.publishedAt)}</time></p></PageHead>
    <Section>{r.status !== "published" && <p className="card warn"><strong>{r.status === "withdrawn" ? "This release was withdrawn. Do not install it." : "This is an older preview, kept for reference. We do not recommend it for new installs."}</strong></p>}
      <div className="split"><div><h2>What changed</h2><ul className="ticks">{r.changes.map((c) => <li key={c}>{c}</li>)}</ul></div><div><h2>Known problems</h2><ul>{r.knownIssues.map((c) => <li key={c}>{c}</li>)}</ul></div></div>
      {f && r.status !== "withdrawn" && <><h2>Files</h2><div className="card artifact"><dl><div><dt>File</dt><dd><Ext href={f.url}>{f.filename}</Ext></dd></div><div><dt>Size</dt><dd>{size(f.bytes!)}</dd></div><div><dt>Architecture</dt><dd>{f.architecture}</dd></div>{r.artifacts.filter((a) => a.kind !== "iso").map((a) => <div key={a.filename}><dt>{a.kind}</dt><dd><Ext href={a.url}>{a.filename}</Ext></dd></div>)}</dl><h3>SHA-256</h3><Code>{f.sha256!}</Code></div></>}
      <p className="row">{r.notesUrl && <Button href={r.notesUrl} kind="light">Notes on GitHub</Button>}{r.sourceRef && <Button href={`${REPO}/tree/${r.sourceRef}`} kind="light">Source of this release</Button>}</p></Section></>;
}
