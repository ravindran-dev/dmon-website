import Link from "next/link";
import { PageHead, Section, Ext } from "@/components/ui";
import { ReportForm } from "@/components/client";
import { REPO, DEV, meta } from "@/lib/site";
export const metadata = meta("Feedback", "Suggest a feature or tell us how Dmon felt to use.", "/feedback/");
export default function Page() { return <><PageHead title="What should be better?" tone="s"><p>Ideas and rough edges are both useful. Is something broken? <Link href="/issues/">Report a bug</Link> instead.</p></PageHead>
  <Section><div className="split form-split"><ReportForm repo={REPO} prefix="Feedback" fields={[
    { id: "category", label: "Topic", required: true, options: ["Feature request", "Look and feel", "Installation", "Documentation", "Something else"] },
    { id: "title", label: "In one line", required: true, hint: "For example: let me choose the clock format" }, { id: "details", label: "Tell us more", required: true, area: true, hint: "What were you doing, and what would have helped?" }, { id: "version", label: "Dmon version", hint: "Run dmon status to see it" } ]} />
    <aside className="card yel"><h2>Where this goes</h2><p>This page stores nothing and sends nothing. You check the text, then finish on GitHub, where it becomes public.</p><p>No GitHub account? <Ext href={`mailto:${DEV.email}?subject=Dmon%20feedback`}>Send an email</Ext>.</p></aside></div></Section></>; }
