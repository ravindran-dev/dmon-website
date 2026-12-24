import Link from "next/link";
import { PageHead, Section, Ext } from "@/components/ui";
import { DEV, REPO, meta } from "@/lib/site";
export const metadata = meta("Connect", "Where to ask, report, contribute and reach the developer of Dmon.", "/connect/");
export default function Page() { return <><PageHead title="Come say hello"><p>Dmon is young, so you will talk to the person who writes it.</p></PageHead>
  <Section><ul className="cards two">
    <li className="card link"><h2><Link href="/issues/">Something is broken</Link></h2><p>Report it on the public issue tracker. A short form helps you write it.</p></li>
    <li className="card link"><h2><Link href="/feedback/">I have an idea</Link></h2><p>Tell us what felt awkward, or what you miss.</p></li>
    <li className="card link"><h2><Ext href={REPO}>Code and contributions</Ext></h2><p>Read the source, open a pull request, or watch the repository for news.</p></li>
    <li className="card link"><h2><Link href="/contact/">Write to the developer</Link></h2><p>Send a message from this website, straight to the inbox of Ravindran S.</p></li>
    <li className="card link"><h2><Ext href={DEV.linkedin}>LinkedIn</Ext></h2><p>For work and professional contact with Ravindran S.</p></li>
    <li className="card link"><h2><Link href="/security/">A security problem</Link></h2><p>Please do not post it in public. Read this first.</p></li>
  </ul><p className="note">There is no chat room or forum yet. If you find one that uses the Dmon name, it is not ours.</p></Section></>; }
