import Link from "next/link";
import { PageHead, Section, Button, Code, Ext } from "@/components/ui";
import { ReportForm } from "@/components/client";
import { REPO, DEV, meta } from "@/lib/site";
export const metadata = meta("Report a bug", "Check known problems, collect the right details and report a Dmon bug.", "/issues/");
export default function Page() { return <><PageHead title="Something broke?"><p>A clear report gets a faster fix. This form helps you write one.</p><p className="row"><Button href={`${REPO}/issues`}>Search known issues</Button><Button href="/docs/recovery/" kind="light">Try the quick fixes</Button></p></PageHead>
  <Section tone="c"><p className="big">Found a security problem? <Link href="/security/">Do not post it here.</Link></p></Section>
  <Section><div className="split form-split"><ReportForm repo={REPO} prefix="Bug" fields={[
    { id: "title", label: "What is wrong, in one line", required: true }, { id: "version", label: "Dmon version", required: true, hint: "Run dmon status to see it" },
    { id: "component", label: "Where it happens", required: true, options: ["Installer", "Boot or sign-in", "Hub or launcher", "Bar or popups", "Themes", "Dmon Tools", "An app", "dmon command", "Somewhere else"] },
    { id: "steps", label: "Steps to see it", required: true, area: true, hint: "1. Open… 2. Click…" }, { id: "expected", label: "What should happen", area: true }, { id: "actual", label: "What happens instead", required: true, area: true },
    { id: "impact", label: "How bad is it", options: ["Data loss", "I cannot use Dmon", "A feature does not work", "It looks wrong"] }, { id: "hardware", label: "Computer and graphics card" }, { id: "logs", label: "Logs", area: true, hint: "Read them first, and remove anything private" } ]} />
    <aside><div className="card yel"><h2>Useful details</h2><Code>{"dmon status\ndmon doctor\ndmon logs -n 40"}</Code></div><div className="card"><h2>Remove before sharing</h2><ul><li>Your user name and home folder paths</li><li>Email addresses, IP addresses and Wi-Fi names</li><li>Passwords, tokens and serial numbers</li><li>Anything from your documents</li></ul></div><p className="note">Nothing is uploaded from this page. You finish on GitHub, where the report is public. No account? <Ext href={`mailto:${DEV.email}?subject=Dmon%20bug`}>Send an email</Ext>.</p></aside></div></Section></>; }
