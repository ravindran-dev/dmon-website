import Link from "next/link";
import { docs, render } from "@/lib/docs";
import { day } from "@/lib/releases";
import { meta, WEB_REPO } from "@/lib/site";
type P = { params: Promise<{ slug: string[] }> };
export const dynamicParams = false;
export const generateStaticParams = () => docs.map((d) => ({ slug: [d.slug] }));
export async function generateMetadata({ params }: P) { const s = (await params).slug.join("/"); const d = docs.find((x) => x.slug === s)!; return meta(d.title, d.summary, `/docs/${s}/`); }
export default async function Page({ params }: P) {
  const s = (await params).slug.join("/"), i = docs.findIndex((x) => x.slug === s), d = docs[i], { html, toc } = render(d.body), prev = docs[i - 1], next = docs[i + 1];
  return <div className="wrap doc">
    <aside><details open><summary>All guides</summary><ul>{docs.map((x) => <li key={x.slug}><Link href={`/docs/${x.slug}/`} aria-current={x.slug === s ? "page" : undefined}>{x.title}</Link></li>)}</ul></details></aside>
    <article><nav aria-label="Breadcrumb" className="crumbs"><ol><li><Link href="/docs/">Documentation</Link></li><li>{d.category}</li></ol></nav><h1>{d.title}</h1><p className="lead">{d.summary}</p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
      <p className="note">Checked against the current source on {day(d.verified)}. <a href={`${WEB_REPO}/blob/main/content/docs/${d.slug}.md`} rel="noopener noreferrer">Edit this page</a> or <Link href="/issues/">report a problem</Link>.</p>
      <nav className="pn" aria-label="More guides">{prev && <Link className="card" href={`/docs/${prev.slug}/`}><small>Previous</small>{prev.title}</Link>}{next && <Link className="card nx" href={`/docs/${next.slug}/`}><small>Next</small>{next.title}</Link>}</nav></article>
    {toc.length > 1 && <nav className="toc" aria-label="On this page"><h2>On this page</h2><ul>{toc.map((t) => <li key={t.id}><a href={`#${t.id}`} dangerouslySetInnerHTML={{ __html: t.text }} /></li>)}</ul></nav>}
  </div>;
}
