import Link from "next/link";
import { PageHead, Section, Ext } from "@/components/ui";
import { ContactForm } from "@/components/client";
import { CONTACT, DEV, meta } from "@/lib/site";
export const metadata = meta("Write to the developer", "Send a message to Ravindran S, the developer of Dmon OS.", "/contact/");
export default function Page() { return <><PageHead title="Write to the developer" crumbs={[["Connect", "/connect/"]]}><p>Your message goes to the inbox of Ravindran S, who builds Dmon.</p></PageHead>
  <Section tone="s"><div className="split form-split"><div><noscript><p className="card">The form needs JavaScript. You can write to <a href={`mailto:${DEV.email}`}>{DEV.email}</a> instead.</p></noscript><ContactForm action={CONTACT} email={DEV.email} /></div>
    <aside className="stack-notes"><div className="card"><h2>Before you write</h2><p>For a bug, <Link href="/issues/">report it on GitHub</Link>, where others can find the answer too.</p><p>For a security problem, <Link href="/security/">read this first</Link>.</p></div><div className="card"><h2>Your data</h2><p>FormSubmit, a separate service, passes your message on by email. Do not include passwords. <Link href="/privacy/">Privacy</Link></p><p>You can also write to <Ext href={`mailto:${DEV.email}`}>{DEV.email}</Ext>.</p></div></aside></div></Section></>; }
