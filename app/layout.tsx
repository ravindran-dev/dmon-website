import "./globals.css";
import type { Metadata, Viewport } from "next";
import { ViewTransition, type ReactNode } from "react";
import Link from "next/link";
import { Header, NextUp, TipLine, type Place } from "@/components/nav";
import { Enhance } from "@/components/client";
import { SITE, REPO, DEV } from "@/lib/site";
import { current } from "@/lib/releases";
import gift from "@/content/donate.json";
import { docs } from "@/lib/docs";
import { apps, groups } from "@/lib/features";
export const metadata: Metadata = { metadataBase: new URL(SITE), title: "Dmon OS", icons: { icon: [{ url: "/favicon.ico" }, { url: "/branding/icon-192.png", type: "image/png", sizes: "192x192" }], apple: "/branding/apple-touch-icon.png" }, alternates: { types: { "application/atom+xml": "/feed.xml" } } };
export const viewport: Viewport = { themeColor: "#ffe17c", width: "device-width", initialScale: 1 };
const cols: [string, [string, string][]][] = [
  ["Product", [["Features", "/features/"], ["Apps", "/apps/"], ["Download", "/download/"], ["Roadmap", "/roadmap/"]]],
  ["Resources", [["Install", "/install/"], ["Documentation", "/docs/"], ["Releases", "/releases/"], ["Report a bug", "/issues/"]]],
  ["Community", [["Connect", "/connect/"], ["Feedback", "/feedback/"], ["Contribute", "/docs/contributing/"], ["Donate", "/donate/"]]],
  ["Project", [["Developer", "/developer/"], ["Products", "/developer/products/"], ["Security", "/security/"], ["Privacy", "/privacy/"], ["Licences", "/license/"]]],
];
const places: Place[] = [{ t: "Overview", h: "/", k: "Page" }, ...cols.flatMap(([, l]) => l.map(([t, h]) => ({ t, h, k: "Page" }))), { t: "Write to the developer", h: "/contact/", k: "Page" },
  ...docs.map((d) => ({ t: d.title, h: `/docs/${d.slug}/`, k: "Guide" })), ...apps.map((a) => ({ t: a.name, h: `/apps/${a.slug}/`, k: "App" })), ...groups.flatMap((g) => g.items.map((f) => ({ t: f.name, h: `/features/#${f.id}`, k: "Feature" })))]
  .filter((p, i, all) => all.findIndex((x) => x.h === p.h) === i);
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" suppressHydrationWarning><head>
    {/* before the first paint, so a line someone closed never flashes back */}
    <script dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem("tip")==="off")document.documentElement.classList.add("notip")}catch(e){}` }} />
    <link rel="preload" href="/fonts/CabinetGrotesk-Variable.woff2" as="font" type="font/woff2" crossOrigin="" />
    <link rel="preload" href="/fonts/Satoshi-Variable.woff2" as="font" type="font/woff2" crossOrigin="" />
  </head><body>
    <a className="skip" href="#main">Skip to content</a>
    <Header cta={current ? "Download ISO" : "Get Dmon"} places={places} />
    {gift.upiId && <TipLine />}
    <main id="main" tabIndex={-1}><ViewTransition default="page">{children}</ViewTransition></main>
    <NextUp />
    <footer className="foot"><div className="wrap">
      <div className="fbrand"><img src="/branding/lion-256.webp" width="128" height="128" alt="" loading="lazy" /><p className="big">Own your space.</p>
        <p><a className="sq" href={REPO} rel="noopener noreferrer">GitHub</a> <a className="sq" href={DEV.linkedin} rel="noopener noreferrer">LinkedIn</a></p></div>
      <nav aria-label="Footer" className="fcols">{cols.map(([t, l]) => <div key={t}><h2>{t}</h2><ul>{l.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul></div>)}</nav>
      <p className="legal">© 2026 Ravindran S. Dmon’s own code is MIT licensed. Based on Arch Linux, and not affiliated with or endorsed by Arch Linux.</p>
      <a className="up" href="#main">Back to top ↑</a>
    </div></footer>
    <Enhance />
  </body></html>;
}
