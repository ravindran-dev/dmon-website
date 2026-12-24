import Link from "next/link";
import { PageHead, Section } from "@/components/ui";
import { releases, day } from "@/lib/releases";
import { meta } from "@/lib/site";
export const metadata = meta("Releases", "Every Dmon release with its notes, known problems and checksums.", "/releases/");
const label: Record<string, string> = { published: "Current", superseded: "Archived", withdrawn: "Withdrawn", draft: "" };
export default function Page() { return <><PageHead title="Releases" tone="c"><p>What changed, and what still does not work. Use a feed reader? <a href="/feed.xml">Get the release feed</a>.</p></PageHead>
  <Section><ol className="timeline"><li className="card dashed"><p className="meta"><span className="tag progress">In progress</span></p><h2>The next ISO</h2><p>The current desktop, apps, themes and the lion logo in one installable image. No date yet. <Link href="/roadmap/">See the roadmap</Link></p></li>
    {releases.map((r) => <li key={r.version} className="card"><p className="meta"><span className="tag">{label[r.status]}</span><span className="tag">{r.channel}</span><time dateTime={r.publishedAt}>{day(r.publishedAt)}</time></p><h2><Link href={`/releases/${r.version}/`}>{r.version}</Link></h2><p>{r.summary}</p></li>)}</ol></Section></>; }
