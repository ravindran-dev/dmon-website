"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
const main = [["Overview", "/"], ["Features", "/features/"], ["Apps", "/apps/"], ["Docs", "/docs/"], ["Releases", "/releases/"]];
const more = [["Developer", "/developer/"], ["Roadmap", "/roadmap/"], ["Connect", "/connect/"], ["Donate", "/donate/"], ["Feedback", "/feedback/"], ["Report a bug", "/issues/"]];
export function Header({ cta }: { cta: string }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null), det = useRef<HTMLDetailsElement>(null);
  useEffect(() => { setOpen(false); if (det.current) det.current.open = false; }, [path]);
  useEffect(() => { const d = dlg.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); document.documentElement.classList.toggle("locked", open); }, [open]);
  useEffect(() => {
    const away = (e: Event) => { const d = det.current; if (!d?.open) return; if (e instanceof KeyboardEvent ? e.key === "Escape" : !d.contains(e.target as Node)) { d.open = false; if (e instanceof KeyboardEvent) d.querySelector("summary")?.focus(); } };
    document.addEventListener("click", away); document.addEventListener("keydown", away); return () => { document.removeEventListener("click", away); document.removeEventListener("keydown", away); };
  }, []);
  const on = (h: string) => (h === "/" ? path === "/" : path.startsWith(h.slice(0, -1)));
  const item = ([t, h]: string[]) => <li key={h}><Link href={h} aria-current={on(h) ? "page" : undefined}>{t}</Link></li>;
  return <header className="top"><div className="wrap">
    <Link href="/" className="brand" aria-label="Dmon OS home"><img src="/branding/lion-256.webp" width="68" height="68" alt="" /><span>Dmon OS</span></Link>
    <nav aria-label="Main" className="main"><ul>{main.map(item)}<li><details ref={det}><summary>More</summary><ul>{more.map(item)}</ul></details></li></ul></nav>
    <Link className="btn dark small cta" href="/download/">{cta}</Link>
    <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}><span aria-hidden="true" />Menu</button>
    <dialog id="menu" ref={dlg} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
      <div className="mhead"><span>Dmon OS</span><button type="button" onClick={() => setOpen(false)}>Close</button></div>
      <nav aria-label="Mobile"><ul>{[...main, ["Install", "/install/"], ...more].map(item)}</ul></nav>
      <Link className="btn dark" href="/download/">{cta}</Link>
    </dialog>
  </div></header>;
}
