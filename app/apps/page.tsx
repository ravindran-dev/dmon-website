import Link from "next/link";
import { PageHead, Section, Tag, captured } from "@/components/ui";
import { apps } from "@/lib/features";
import { meta } from "@/lib/site";
export const metadata = meta("Apps", "Dmon Hub, Files, Camera, Clock, Gaming Hub and Jarvis: apps that follow your Dmon theme.", "/apps/");
export default function Page() {
  return <><PageHead title="Apps that match your desktop" tone="s"><p>They follow the active theme while they are open. {captured}</p></PageHead>
    <Section><ul className="cards two">{apps.map((a) => <li key={a.slug} className="card link pic"><img src={`/shots/${a.shot}.webp`} width={a.size[0]} height={a.size[1]} alt={a.alt} loading="lazy" /><p className="meta"><Tag status={a.status} /><span>{a.kind}</span></p><h2><Link href={`/apps/${a.slug}/`}>{a.name}</Link></h2><p>{a.line}</p></li>)}</ul></Section></>;
}
