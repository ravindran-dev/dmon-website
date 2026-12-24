"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
export type Place = { t: string; h: string; k: string };
const main = [["Overview", "/"], ["Features", "/features/"], ["Apps", "/apps/"], ["Docs", "/docs/"], ["Releases", "/releases/"]];
const more = [["Developer", "/developer/"], ["Products", "/developer/products/"], ["Roadmap", "/roadmap/"], ["Connect", "/connect/"], ["Donate", "/donate/"], ["Feedback", "/feedback/"], ["Report a bug", "/issues/"]];
export function Header({ cta, places }: { cta: string; places: Place[] }) {
  const path = usePathname(); const [open, setOpen] = useState(false); const [find, setFind] = useState(false); const bar = useRef<HTMLElement>(null);
  const dlg = useRef<HTMLDialogElement>(null), det = useRef<HTMLDetailsElement>(null);
  useEffect(() => { setOpen(false); if (det.current) det.current.open = false; }, [path]);
  useEffect(() => { const d = dlg.current; if (!d) return; if (open && !d.open) d.showModal(); if (!open && d.open) d.close(); document.documentElement.classList.toggle("locked", open); }, [open]);
  useEffect(() => {
    const away = (e: Event) => { const d = det.current; if (!d?.open) return; if (e instanceof KeyboardEvent ? e.key === "Escape" : !d.contains(e.target as Node)) { d.open = false; if (e instanceof KeyboardEvent) d.querySelector("summary")?.focus(); } };
    document.addEventListener("click", away); document.addEventListener("keydown", away); return () => { document.removeEventListener("click", away); document.removeEventListener("keydown", away); };
  }, []);
  // The header steps aside while reading down and returns on the way up.
  useEffect(() => {
    let last = scrollY, wait = false;
    const step = () => { wait = false; const y = Math.max(0, scrollY), el = bar.current; if (!el || Math.abs(y - last) < 6) return; el.toggleAttribute("data-away", y > last && y > 320 && !el.contains(document.activeElement)); el.toggleAttribute("data-low", y > 40); last = y; };
    const move = () => { if (!wait) { wait = true; requestAnimationFrame(step); } };
    const back = () => bar.current?.removeAttribute("data-away");
    const key = (e: KeyboardEvent) => { const t = e.target as HTMLElement; if ((e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey)) || (e.key === "/" && !t.closest("input,textarea,select"))) { e.preventDefault(); setOpen(false); setFind(true); } };
    addEventListener("scroll", move, { passive: true }); document.addEventListener("keydown", key); const el = bar.current; el?.addEventListener("focusin", back);
    return () => { removeEventListener("scroll", move); document.removeEventListener("keydown", key); el?.removeEventListener("focusin", back); };
  }, []);
  const on = (h: string) => (h === "/" || h === "/developer/" ? path === h : path.startsWith(h.slice(0, -1)));
  const item = ([t, h]: string[]) => <li key={h}><Link href={h} aria-current={on(h) ? "page" : undefined}>{t}</Link></li>;
  return <><header className="top" ref={bar}><div className="wrap">
    <Link href="/" className="brand" aria-label="Dmon OS home"><img src="/branding/lion-256.webp" width="68" height="68" alt="" /><span>Dmon OS</span></Link>
    <nav aria-label="Main" className="main"><ul>{main.map(item)}<li><details ref={det}><summary>More</summary><ul>{more.map(item)}</ul></details></li></ul></nav>
    <button type="button" className="find" aria-label="Search the site" aria-keyshortcuts="Control+K" onClick={() => setFind(true)}><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13Zm5 11.5L21 21" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" /></svg><kbd aria-hidden="true">Ctrl K</kbd></button>
    <Link className="btn dark small cta" href="/download/">{cta}</Link>
    <button type="button" className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}><span aria-hidden="true" />Menu</button>
    <dialog id="menu" ref={dlg} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
      <div className="mhead"><span>Dmon OS</span><button type="button" onClick={() => setOpen(false)}>Close</button></div>
      <nav aria-label="Mobile"><ul>{[...main, ["Install", "/install/"], ...more].map(item)}</ul></nav>
      <Link className="btn dark" href="/download/">{cta}</Link>
    </dialog>
  </div><span className="readbar" aria-hidden="true" /></header>
  {find && <Finder places={places} close={() => setFind(false)} />}</>;
}

/** Ctrl+K: every page, guide, app and feature in one list. */
function Finder({ places, close }: { places: Place[]; close: () => void }) {
  const dlg = useRef<HTMLDialogElement>(null), list = useRef<HTMLUListElement>(null), router = useRouter(); const [q, setQ] = useState(""); const [at, setAt] = useState(0);
  const hits = useMemo(() => { const w = q.toLowerCase().split(/\s+/).filter(Boolean); return places.filter((p) => w.every((x) => (p.t + " " + p.k).toLowerCase().includes(x))).sort((a, b) => +!a.t.toLowerCase().startsWith(w[0] ?? "") - +!b.t.toLowerCase().startsWith(w[0] ?? "")).slice(0, 12); }, [q, places]);
  useEffect(() => { dlg.current?.showModal(); }, []);
  useEffect(() => { list.current?.children[at]?.scrollIntoView({ block: "nearest" }); }, [at]);
  const go = (h: string) => { dlg.current?.close(); router.push(h); };
  const keys = (e: React.KeyboardEvent) => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); if (hits.length) setAt((at + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length); } else if (e.key === "Enter" && hits[at]) { e.preventDefault(); go(hits[at].h); } };
  return <dialog ref={dlg} className="finder" aria-label="Search the site" onClose={close} onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close(); }}><div>
    <input type="text" autoFocus role="combobox" aria-expanded="true" aria-controls="places" aria-activedescendant={hits[at] ? `place-${at}` : undefined} aria-label="Search pages, guides, apps and features" placeholder="Where to?" value={q} onChange={(e) => { setQ(e.target.value); setAt(0); }} onKeyDown={keys} />
    <ul id="places" role="listbox" aria-label="Results" ref={list}>{hits.map((p, i) => <li key={p.h + p.t} id={`place-${i}`} role="option" aria-selected={i === at} onMouseMove={() => setAt(i)} onClick={() => go(p.h)}><b>{p.t}</b><span>{p.k}</span></li>)}</ul>
    {!hits.length && <p>Nothing matches “{q}”.</p>}
    <p className="keys" aria-hidden="true"><kbd>↑</kbd> <kbd>↓</kbd> move <kbd>Enter</kbd> open <kbd>Esc</kbd> close</p></div></dialog>;
}

const tour: Record<string, [string, string]> = {
  "/features/": ["Apps", "/apps/"], "/apps/": ["Get Dmon", "/download/"], "/download/": ["Install guide", "/install/"], "/install/": ["Documentation", "/docs/"], "/docs/": ["Roadmap", "/roadmap/"], "/releases/": ["Roadmap", "/roadmap/"],
  "/roadmap/": ["The developer", "/developer/"], "/developer/": ["My other products", "/developer/products/"], "/developer/products/": ["Write to me", "/contact/"], "/connect/": ["Support Dmon", "/donate/"], "/donate/": ["Features", "/features/"], "/feedback/": ["Roadmap", "/roadmap/"], "/issues/": ["Documentation", "/docs/"], "/security/": ["Privacy", "/privacy/"], "/privacy/": ["Licences", "/license/"], "/license/": ["The developer", "/developer/"], "/contact/": ["The developer", "/developer/"],
};
/** The next stop at the end of a page. */
export function NextUp() {
  const next = tour[usePathname()]; if (!next) return null;
  return <nav className="nextup" aria-label="Next page"><Link href={next[1]}><span className="wrap"><small>Next</small><b>{next[0]}</b><i aria-hidden="true">→</i></span></Link></nav>;
}

/** One quiet line under the header. It scrolls away, and closing it is remembered in this browser only. */
export function TipLine() {
  const path = usePathname(); if (path.startsWith("/donate")) return null;
  const close = () => { document.documentElement.classList.add("notip"); try { localStorage.setItem("tip", "off"); } catch { /* private window: it comes back next time */ } document.getElementById("main")?.focus({ preventScroll: true }); };
  return <aside className="tipline" aria-label="Support Dmon"><Link href="/donate/"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 21S3 14.6 3 8.4A4.9 4.9 0 0 1 12 5.8a4.9 4.9 0 0 1 9 2.6C21 14.6 12 21 12 21Z" fill="currentColor" /></svg><span>Dmon is free<span className="wide"> and built by one developer</span>.</span> <b>Chip in <i aria-hidden="true">→</i></b></Link>
    <button type="button" aria-label="Hide this message" onClick={close}><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 4l16 16M20 4 4 20" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg></button></aside>;
}
