import { PageHead, Section, Shot, Tag, Button, captured } from "@/components/ui";
import { apps } from "@/lib/features";
import { meta } from "@/lib/site";
type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => apps.map((a) => ({ slug: a.slug }));
const find = async (p: P["params"]) => { const { slug } = await p; return apps.find((a) => a.slug === slug)!; };
export async function generateMetadata({ params }: P) { const a = await find(params); return meta(a.name, `${a.line}. ${a.text}`.slice(0, 155), `/apps/${a.slug}/`); }
export default async function Page({ params }: P) {
  const a = await find(params);
  return <><PageHead title={a.name} crumbs={[["Apps", "/apps/"]]}><p>{a.text}</p><p className="meta"><Tag status={a.status} /><span>{a.kind}</span></p></PageHead>
    <Section tone="s"><Shot name={a.shot} size={a.size} alt={a.alt} frame={a.name} caption={captured} eager /></Section>
    <Section><div className="split"><div><h2>What it does</h2><ul className="ticks">{a.can.map((c) => <li key={c}>{c}</li>)}</ul></div><div className="card yel"><h2>Good to know</h2><ul>{a.know.map((c) => <li key={c}>{c}</li>)}</ul><p><strong>Open it:</strong> {a.start}</p></div></div>
      <p className="row"><Button href="/apps/">All apps</Button><Button href="/issues/" kind="light">Report a problem</Button></p></Section></>;
}
