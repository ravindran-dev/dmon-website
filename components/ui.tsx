import Link from "next/link";
import type { ReactNode } from "react";
import { codeHtml } from "@/lib/docs";
import { statusText, type Status } from "@/lib/features";

export function Button({ href, children, kind = "dark", small }: { href: string; children: ReactNode; kind?: "dark" | "light"; small?: boolean }) {
  const cls = `btn ${kind}${small ? " small" : ""}`;
  return href.startsWith("/") || href.startsWith("#") ? <Link className={cls} href={href}>{children}</Link> : <a className={cls} href={href} rel="noopener noreferrer">{children}</a>;
}
export function Ext({ href, children }: { href: string; children: ReactNode }) { return <a href={href} rel="noopener noreferrer">{children}</a>; }
export function Section({ tone = "w", id, children, className = "" }: { tone?: "w" | "y" | "s" | "c"; id?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`sec ${tone} ${className}`}><div className="wrap">{children}</div></section>;
}
export function Tag({ status }: { status: Status }) { return <span className={`tag ${status}`}>{statusText[status]}</span>; }
/** A screenshot that opens large. Works as a plain link without JavaScript. */
export function Shot({ name, alt, size = [880, 550], small, caption, eager, frame }: { name: string; alt: string; size?: [number, number]; small?: boolean; caption?: string; eager?: boolean; frame?: string }) {
  const src = `/shots/${name}.webp`;
  return <figure className={frame === undefined ? "shot" : "shot window"}>
    {frame !== undefined && <div className="bar" aria-hidden="true"><i /><i /><i /><span>{frame}</span></div>}
    <a href={src} data-zoom={alt} aria-label={`Enlarge: ${alt}`}>
      <img src={src} srcSet={small ? `/shots/${name}-s.webp 1100w, /shots/${name}-m.webp 2200w, ${src} 3840w` : undefined} sizes={small ? "(max-width: 1040px) 94vw, 980px" : undefined} width={size[0]} height={size[1]} alt={alt} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} decoding="async" />
    </a>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}
/** The installation film: recorded from the real ISO, original music, nothing loads before Play. */
export function Film() {
  return <figure className="shot window film" id="video">
    <div className="bar" aria-hidden="true"><i /><i /><i /><span>From download to desktop</span></div>
    <video controls playsInline preload="none" poster="/video/install.webp" width={1920} height={1080} aria-label="Video: download, check, write and install Dmon OS">
      <source src="/video/install.mp4" type="video/mp4" />
      <track kind="captions" src="/video/install.vtt" srcLang="en" label="English" />
      <a href="/video/install.mp4">Download the video</a>
    </video>
  </figure>;
}
export function Code({ children }: { children: string }) { return <div dangerouslySetInnerHTML={{ __html: codeHtml(children) }} />; }
export function PageHead({ title, children, tone = "y", crumbs }: { title: ReactNode; children?: ReactNode; tone?: "y" | "s" | "c"; crumbs?: [string, string][] }) {
  return <section className={`sec head ${tone}`}><div className="wrap">
    {crumbs && <nav aria-label="Breadcrumb" className="crumbs"><ol>{crumbs.map(([t, h]) => <li key={h}><Link href={h}>{t}</Link></li>)}</ol></nav>}
    <h1>{title}</h1><div className="lead">{children}</div></div></section>;
}
export function Faq({ items }: { items: [string, ReactNode][] }) {
  return <div className="faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><div>{a}</div></details>)}</div>;
}
export const captured = "Screenshots were taken on 24 December 2026 from the current Dmon source, in a demo session.";
/** The developer's portrait, the same one as on ravindran-dev.github.io. It stands at the right edge of a `.me` section. */
export function Portrait({ eager }: { eager?: boolean }) {
  return <img className="portrait" src="/branding/ravindran.webp" width="1126" height="1085" alt="Illustrated portrait of Ravindran S" loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />;
}
