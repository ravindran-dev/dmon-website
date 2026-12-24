"use client";
import { useEffect, useId, useMemo, useRef, useState } from "react";

/** Copy buttons and enlarged screenshots for the whole site. */
export function Enhance() {
  const dlg = useRef<HTMLDialogElement>(null); const [pic, setPic] = useState<{ src: string; alt: string } | null>(null); const [said, setSaid] = useState("");
  useEffect(() => {
    const click = async (e: MouseEvent) => {
      const el = e.target as HTMLElement, copy = el.closest<HTMLButtonElement>("[data-copy]"), zoom = el.closest<HTMLAnchorElement>("[data-zoom]");
      if (copy) {
        let ok = true; const text = copy.dataset.copy!;
        try { await navigator.clipboard.writeText(text); } catch {
          const t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0"; document.body.append(t); t.select(); ok = document.execCommand("copy"); t.remove(); copy.focus();
        }
        copy.textContent = ok ? "Copied" : "Press Ctrl+C"; setSaid(ok ? "Copied to the clipboard" : "Could not copy"); setTimeout(() => { copy.textContent = "Copy"; setSaid(""); }, 1800);
      } else if (zoom && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); setPic({ src: zoom.getAttribute("href")!, alt: zoom.dataset.zoom! }); }
    };
    document.addEventListener("click", click); return () => document.removeEventListener("click", click);
  }, []);
  useEffect(() => { if (pic) dlg.current?.showModal(); }, [pic]);
  return <><p className="sr" role="status">{said}</p>
    <dialog ref={dlg} className="zoom" aria-label="Enlarged screenshot" onClose={() => setPic(null)} onClick={(e) => { if (e.target === e.currentTarget) dlg.current?.close(); }}>
      {pic && <><button type="button" onClick={() => dlg.current?.close()}>Close</button><img src={pic.src} alt={pic.alt} /><p>{pic.alt}</p></>}
    </dialog></>;
}

type T = { id: string; name: string; note: string; swatch: string[]; alt: string };
/** The hero: pick a theme and see the real desktop in it. */
export function ThemeStage({ themes }: { themes: T[] }) {
  const [at, setAt] = useState(0); const t = themes[at]; const name = useId();
  return <div className="stage">
    <figure className="shot window">
      <div className="bar" aria-hidden="true"><i /><i /><i /><span>Dmon {t.name}</span></div>
      <a href={`/shots/desk-${t.id}.webp`} data-zoom={t.alt} aria-label={`Enlarge: ${t.alt}`}>
        <img key={t.id} src={`/shots/desk-${t.id}.webp`} srcSet={`/shots/desk-${t.id}-s.webp 1100w, /shots/desk-${t.id}-m.webp 2200w, /shots/desk-${t.id}.webp 3840w`} sizes="(max-width: 1460px) 93vw, 1340px" width={1920} height={1080} alt={t.alt} fetchPriority="high" />
      </a>
    </figure>
    <fieldset className="chips"><legend>Try a theme</legend>
      {themes.map((x, i) => <label key={x.id} className={i === at ? "on" : ""}><input type="radio" name={name} checked={i === at} onChange={() => setAt(i)} /><span aria-hidden="true" className="sw" style={{ background: `linear-gradient(135deg, ${x.swatch[0]} 50%, ${x.swatch[1]} 50%)` }} />{x.name}</label>)}
    </fieldset>
    <p className="note" aria-live="polite">{t.note}</p>
  </div>;
}

export function Marquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);
  return <div className={`marquee${paused ? " paused" : ""}`}>
    <div className="track"><ul>{items.map((i) => <li key={i}>{i}</li>)}</ul><ul aria-hidden="true">{items.map((i) => <li key={i}>{i}</li>)}</ul></div>
    <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>{paused ? "Play" : "Pause"}</button>
  </div>;
}

export function DocsSearch({ docs }: { docs: { slug: string; title: string; category: string; summary: string; text: string }[] }) {
  const [q, setQ] = useState(""); const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = useMemo(() => docs.map((d) => ({ d, n: words.every((w) => (d.title + d.summary + d.text).toLowerCase().includes(w)) ? 1 + words.filter((w) => d.title.toLowerCase().includes(w)).length : 0 })).filter((h) => h.n).sort((a, b) => b.n - a.n).map((h) => h.d), [q, docs]);
  const cats = [...new Set(hits.map((d) => d.category))];
  return <><label className="search"><span>Search the docs</span><input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “wallpaper” or “USB”" /></label>
    <p className="sr" role="status">{q ? `${hits.length} articles found` : ""}</p>
    {hits.length === 0 && <p>No article matches “{q}”. <a href="/issues/">Ask on the issue tracker</a>.</p>}
    {cats.map((c) => <div key={c} className="cat"><h2>{c}</h2><ul className="cards three">{hits.filter((d) => d.category === c).map((d) => <li key={d.slug} className="card link"><h3><a href={`/docs/${d.slug}/`}>{d.title}</a></h3><p>{d.summary}</p></li>)}</ul></div>)}
  </>;
}

type Field = { id: string; label: string; hint?: string; area?: boolean; required?: boolean; options?: string[] };
/** Builds a GitHub issue in the browser. Nothing is sent until the person submits it on GitHub. */
export function ReportForm({ fields, repo, prefix }: { fields: Field[]; repo: string; prefix: string }) {
  const [v, setV] = useState<Record<string, string>>({}); const [errs, setErrs] = useState<string[]>([]); const [view, setView] = useState(false); const out = useRef<HTMLDivElement>(null);
  useEffect(() => { if (view) out.current?.focus(); }, [view]);
  const title = `${prefix}: ${(v.title ?? "").trim()}`;
  const body = fields.filter((f) => f.id !== "title" && v[f.id]?.trim()).map((f) => `### ${f.label}\n\n${v[f.id].trim()}`).join("\n\n");
  const url = `${repo}/issues/new?title=${encodeURIComponent(title)}&body=${encodeURIComponent(body)}`; const long = url.length > 7500;
  const leak = /\/home\/[\w.-]+|\b(?:\d{1,3}\.){3}\d{1,3}\b|gh[pousr]_\w{20,}|[\w.+-]+@[\w-]+\.\w+/.exec(body)?.[0];
  const check = (e: React.FormEvent) => { e.preventDefault(); const miss = fields.filter((f) => f.required && !v[f.id]?.trim()).map((f) => f.id); setErrs(miss); setView(!miss.length); if (miss.length) document.getElementById(`f-${miss[0]}`)?.focus(); };
  return <form className="form" onSubmit={check} noValidate>
    {fields.map((f) => { const p = { id: `f-${f.id}`, value: v[f.id] ?? "", "aria-invalid": errs.includes(f.id) || undefined, "aria-describedby": `h-${f.id}`, required: f.required, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setV({ ...v, [f.id]: e.target.value }); setView(false); } };
      return <div key={f.id} className="field"><label htmlFor={p.id}>{f.label}{!f.required && <small> (optional)</small>}</label>
        {f.options ? <select {...p}><option value="">Choose one</option>{f.options.map((o) => <option key={o}>{o}</option>)}</select> : f.area ? <textarea rows={4} maxLength={3000} {...p} /> : <input type="text" maxLength={140} {...p} />}
        <p id={`h-${f.id}`} className={errs.includes(f.id) ? "err" : "hint"}>{errs.includes(f.id) ? `Fill in “${f.label}”.` : f.hint}</p></div>; })}
    <button className="btn light" type="submit">Preview</button>
    {view && <div ref={out} tabIndex={-1} className="card preview" aria-label="Preview"><h3>{title}</h3><pre>{body}</pre>
      {leak && <p className="err">This may contain something private: “{leak}”. Remove it first if it is.</p>}
      <p>This text will be public on GitHub. You need a GitHub account, and you can still edit it there.</p>
      {long ? <><p>It is too long for a link. Copy it, then paste it into the new issue.</p><button type="button" className="btn light" data-copy={body}>Copy</button> <a className="btn dark" href={`${repo}/issues/new?title=${encodeURIComponent(title)}`} target="_blank" rel="noopener noreferrer">Open GitHub</a></>
        : <a className="btn dark" href={url} target="_blank" rel="noopener noreferrer">Continue on GitHub</a>}</div>}
  </form>;
}

type PayOption = { label: string; link: string; qr: string };
/** UPI details, a QR code per amount and a link that opens the payer's own UPI app. */
export function PayPanel({ id, name, options }: { id: string; name: string; options: PayOption[] }) {
  const [at, setAt] = useState(0); const [copied, setCopied] = useState(""); const o = options[at]; const group = useId();
  // the home page links to an amount, for example /donate/?amount=500
  useEffect(() => { const want = new URLSearchParams(location.search).get("amount"); const i = want ? options.findIndex((x) => x.label.replace(/\D/g, "") === want) : -1; if (i > 0) setAt(i); }, [options]);
  const copy = async () => { try { await navigator.clipboard.writeText(id); setCopied("Copied"); } catch { setCopied("Select the ID to copy it"); } setTimeout(() => setCopied(""), 2000); };
  return <div className="pay">
    <div className="pay-qr"><div role="img" aria-label={`UPI QR code to pay ${name}, ${o.label}`} dangerouslySetInnerHTML={{ __html: o.qr }} /><p>Scan with any UPI app</p></div>
    <div className="pay-do">
      <h2>Support Dmon</h2>
      <fieldset className="chips"><legend>Amount</legend>{options.map((x, i) => <label key={x.label} className={i === at ? "on" : ""}><input type="radio" name={group} checked={i === at} onChange={() => setAt(i)} />{x.label}</label>)}</fieldset>
      <dl><div><dt>Paying</dt><dd>{name}</dd></div><div><dt>UPI ID</dt><dd><code>{id}</code></dd></div></dl>
      <p className="row"><a className="btn dark" href={o.link}>Pay with a UPI app</a><button type="button" className="btn light" onClick={copy}>Copy UPI ID</button></p>
      <p role="status">{copied}</p>
      <p>The button works on a phone with a UPI app. Check the name in your app before you pay. This site never sees your payment details.</p>
    </div>
  </div>;
}

type Mail = { name: string; email: string; topic: string; message: string };
/** Sends a message to the developer without leaving the site. The text stays in the form if sending fails. */
export function ContactForm({ action, email }: { action: string; email: string }) {
  const [v, setV] = useState<Mail>({ name: "", email: "", topic: "Question", message: "" }); const [trap, setTrap] = useState("");
  const [errs, setErrs] = useState<Partial<Mail>>({}); const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle"); const done = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state === "sent" || state === "failed") done.current?.focus(); }, [state]);
  const send = async (e: React.FormEvent) => {
    e.preventDefault(); if (state === "sending") return;
    const bad: Partial<Mail> = {};
    if (!v.name.trim()) bad.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) bad.email = "Enter an email address, so you can get an answer.";
    if (v.message.trim().length < 10) bad.message = "Write at least 10 characters.";
    setErrs(bad); const first = Object.keys(bad)[0]; if (first) { document.getElementById(`c-${first}`)?.focus(); return; }
    setState("sending");
    try {
      const r = await fetch(action, { method: "POST", signal: AbortSignal.timeout(20000), headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ name: v.name.trim(), email: v.email.trim(), topic: v.topic, message: v.message.trim(), _subject: `Dmon website: ${v.topic}`, _template: "table", _honey: trap }) });
      const answer = await r.json(); setState(r.ok && String(answer.success) === "true" ? "sent" : "failed");
    } catch { setState("failed"); }
  };
  if (state === "sent") return <div ref={done} tabIndex={-1} className="card yel" role="status"><h2>Message sent</h2><p>Thank you, {v.name.trim()}. The answer will go to {v.email.trim()}.</p><button type="button" className="btn light" onClick={() => { setV({ ...v, message: "" }); setState("idle"); }}>Write another</button></div>;
  const p = (id: keyof Mail) => ({ id: `c-${id}`, name: id, value: v[id], "aria-invalid": errs[id] ? true : undefined, "aria-describedby": errs[id] ? `e-${id}` : undefined, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { setV({ ...v, [id]: e.target.value }); setErrs({ ...errs, [id]: undefined }); } });
  const err = (id: keyof Mail) => errs[id] && <p id={`e-${id}`} className="err">{errs[id]}</p>;
  const mail = `mailto:${email}?subject=${encodeURIComponent(`Dmon website: ${v.topic}`)}&body=${encodeURIComponent(v.message.slice(0, 1500))}`;
  return <form className="form" onSubmit={send} noValidate>
    <div className="field"><label htmlFor="c-name">Your name</label><input type="text" autoComplete="name" maxLength={80} required {...p("name")} />{err("name")}</div>
    <div className="field"><label htmlFor="c-email">Your email</label><input type="email" autoComplete="email" maxLength={160} required {...p("email")} />{err("email")}</div>
    <div className="field"><label htmlFor="c-topic">What is it about?</label><select {...p("topic")}>{["Question", "Idea", "Working together", "Something else"].map((o) => <option key={o}>{o}</option>)}</select></div>
    <div className="field"><label htmlFor="c-message">Message</label><textarea rows={8} maxLength={4000} required {...p("message")} />{err("message")}</div>
    <div className="trap" aria-hidden="true"><label>Leave this empty<input type="text" name="_honey" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} /></label></div>
    {state === "failed" && <div ref={done} tabIndex={-1} className="card" role="alert"><h3>Your message was not sent</h3><p>It is still in the form. Try again, or send it as an email.</p><p><a className="btn light" href={mail}>Open in your email app</a></p></div>}
    <button className="btn dark" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send message"}</button>
  </form>;
}
