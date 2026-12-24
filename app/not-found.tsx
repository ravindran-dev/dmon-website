import { PageHead, Button } from "@/components/ui";
export const metadata = { title: "Page not found | Dmon OS", robots: { index: false } };
export default function NotFound() { return <PageHead title={<><span className="outline">404.</span> Nothing lives here.</>}><p>The page may have moved. Try one of these.</p><p className="row"><Button href="/">Home</Button><Button href="/docs/" kind="light">Documentation</Button><Button href="/download/" kind="light">Get Dmon</Button></p></PageHead>; }
