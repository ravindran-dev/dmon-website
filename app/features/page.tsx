import Link from "next/link";
import { PageHead, Section, Shot, Tag, Button, captured } from "@/components/ui";
import { groups } from "@/lib/features";
import { meta } from "@/lib/site";
export const metadata = meta("Features", "Every Dmon feature with a current screenshot: the Hub, twelve themes, popups, Dmon Tools, Shield, the boot screen and the installer.", "/features/");
export default function Page() {
  return <><PageHead title={<>Everything in its place. <span className="outline">Yours.</span></>}><p>Every feature below is shown as it looks today. {captured}</p>
    <p>A label on each one shows whether it is in the first ISO or only in the current source, which the next ISO will include.</p></PageHead>
    <nav className="index" aria-label="Feature groups"><div className="wrap"><ul>{groups.map((g) => <li key={g.id}><a href={`#${g.id}`}>{g.title}</a></li>)}</ul></div></nav>
    {groups.map((g) => <Section key={g.id} tone={g.tone} id={g.id}><div className="ghead"><h2>{g.title}</h2><p>{g.intro}</p></div>
      <div className="flist">{g.items.map((f) => <article key={f.id} id={f.id} className={`feat${f.shot ? "" : " textonly"}`}>
        {f.shot && <Shot name={f.shot} size={f.size} alt={f.alt!} />}
        <div><p className="meta"><Tag status={f.status} />{f.keys && <kbd>{f.keys}</kbd>}</p><h3>{f.name}</h3><p className="line">{f.line}</p><p>{f.text}</p>{f.doc && <Link className="more" href={f.doc.startsWith("/") ? f.doc : `/docs/${f.doc}/`}>Read the guide<span className="sr"> for {f.name}</span></Link>}</div></article>)}</div></Section>)}
    <Section tone="y" className="final"><h2 className="huge">See it on your own screen.</h2><p className="row"><Button href="/download/">Get Dmon</Button><Button href="/roadmap/" kind="light">What comes next</Button></p></Section></>;
}
