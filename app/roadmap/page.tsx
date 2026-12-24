import { PageHead, Section, Button } from "@/components/ui";
import plan from "@/content/roadmap.json";
import { meta } from "@/lib/site";
export const metadata = meta("Roadmap", "What Dmon has finished, what is being built and what may come later.", "/roadmap/");
export default function Page() { return <><PageHead title="Where Dmon is going"><p>Plans can change, so there are no dates here.</p></PageHead>
  <Section><div className="plan">{Object.entries(plan).map(([t, l], i) => <section key={t} className={`card p${i}`}><h2>{t}</h2><ul>{l.map((x) => <li key={x}>{x}</li>)}</ul></section>)}</div><p className="row"><Button href="/feedback/">Suggest something</Button></p></Section></>; }
