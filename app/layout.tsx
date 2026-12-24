import "./globals.css";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { Header } from "@/components/nav";
import { Enhance } from "@/components/client";
import { SITE, REPO, DEV } from "@/lib/site";
import { current } from "@/lib/releases";
export const metadata: Metadata = { metadataBase: new URL(SITE), title: "Dmon OS", icons: { icon: [{ url: "/favicon.ico" }, { url: "/branding/icon-192.png", type: "image/png", sizes: "192x192" }], apple: "/branding/apple-touch-icon.png" }, alternates: { types: { "application/atom+xml": "/feed.xml" } } };
export const viewport: Viewport = { themeColor: "#ffe17c", width: "device-width", initialScale: 1 };
const cols: [string, [string, string][]][] = [
  ["Product", [["Features", "/features/"], ["Apps", "/apps/"], ["Download", "/download/"], ["Roadmap", "/roadmap/"]]],
  ["Resources", [["Install", "/install/"], ["Documentation", "/docs/"], ["Releases", "/releases/"], ["Report a bug", "/issues/"]]],
  ["Community", [["Connect", "/connect/"], ["Feedback", "/feedback/"], ["Contribute", "/docs/contributing/"], ["Donate", "/donate/"]]],
  ["Project", [["Developer", "/developer/"], ["Security", "/security/"], ["Privacy", "/privacy/"], ["Licences", "/license/"]]],
];
export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><head>
    <link rel="preload" href="/fonts/CabinetGrotesk-Variable.woff2" as="font" type="font/woff2" crossOrigin="" />
    <link rel="preload" href="/fonts/Satoshi-Variable.woff2" as="font" type="font/woff2" crossOrigin="" />
  </head><body>
    <a className="skip" href="#main">Skip to content</a>
    <Header cta={current ? "Download ISO" : "Get Dmon"} />
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="foot"><div className="wrap">
      <div className="fbrand"><img src="/branding/lion-256.webp" width="128" height="128" alt="" loading="lazy" /><p className="big">Own your space.</p>
        <p><a className="sq" href={REPO} rel="noopener noreferrer">GitHub</a> <a className="sq" href={DEV.linkedin} rel="noopener noreferrer">LinkedIn</a></p></div>
      <nav aria-label="Footer" className="fcols">{cols.map(([t, l]) => <div key={t}><h2>{t}</h2><ul>{l.map(([n, h]) => <li key={h}><Link href={h}>{n}</Link></li>)}</ul></div>)}</nav>
      <p className="legal">© 2026 Ravindran S. Dmon’s own code is MIT licensed. Based on Arch Linux, and not affiliated with or endorsed by Arch Linux.</p>
    </div></footer>
    <Enhance />
  </body></html>;
}
