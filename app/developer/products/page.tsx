import { PageHead, Section, Button, Ext } from "@/components/ui";
import { products, page } from "@/lib/products";
import { DEV, meta } from "@/lib/site";
export const metadata = meta("Products", "Other software by Ravindran S, the developer of Dmon: LocalMind, Hertix, Quantum IDE, Keynix, Archon and more.", "/developer/products/");
export default function Page() { return <><PageHead title={<>More from <span className="outline">the developer.</span></>}><p>Dmon is one of nine products by Ravindran S. These are the other eight, for Linux, Windows and Android.</p><p className="row"><Button href={`${DEV.portfolio}/products/`}>See them on my portfolio</Button><Button href="/developer/" kind="light">About me</Button></p></PageHead>
  <Section tone="s"><ul className="prods">{products.map((p) => <li key={p.slug} className="card link"><div className="ptop"><img src={`/products/${p.icon}`} width="256" height="256" alt="" loading="lazy" /><span className="tag">{p.stage}</span></div>
    <h2><Ext href={page(p)}>{p.name}</Ext></h2><p className="line">{p.line}</p><p>{p.text}</p><dl><div><dt>Runs on</dt><dd>{p.runs}</dd></div><div><dt>Built with</dt><dd>{p.built}</dd></div></dl>
    {p.source && <p className="src"><Ext href={`${DEV.github}/${p.source}`}>Source code<span className="sr"> of {p.name}</span></Ext></p>}</li>)}</ul></Section>
  <Section tone="y" className="final"><h2 className="huge">Like what you see?</h2><p className="row"><Button href="/contact/">Write to me</Button><Button href="/donate/" kind="light">Support my work</Button></p></Section></>; }
