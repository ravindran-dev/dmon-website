import { PageHead, Section } from "@/components/ui";
import { DocsSearch } from "@/components/client";
import { docs } from "@/lib/docs";
import { meta } from "@/lib/site";
export const metadata = meta("Documentation", "Guides for installing, using, customizing and extending Dmon.", "/docs/");
export default function Page() { return <><PageHead title="Documentation" tone="s"><p>Short guides, checked against the current source.</p></PageHead><Section><DocsSearch docs={docs.map(({ slug, title, category, summary, text }) => ({ slug, title, category, summary, text }))} /></Section></>; }
