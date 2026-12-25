import Link from "next/link";
import { Button, Section, Shot, captured, Portrait } from "@/components/ui";
import { ThemeStage, Marquee } from "@/components/client";
import { themes, apps } from "@/lib/features";
import { meta, REPO, SITE, DEV } from "@/lib/site";
import { current, iso, size } from "@/lib/releases";
import { pay } from "@/lib/donate";
export const metadata = meta("Dmon OS: Your desktop. Your rules.", "A keyboard-first Linux desktop based on Arch Linux and SwayFX, with twelve themes, its own apps and tools that work together.", "/");
const stack = ["Arch Linux", "SwayFX", "Wayland", "Waybar", "GTK", "Rust", "PipeWire", "pacman", "FFmpeg", "kitty"];
export default async function Home() {
  const gift = await pay();
  const file = current && iso(current);
  const ld = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", name: "Dmon OS", url: SITE },
    { "@type": "SoftwareApplication", name: "Dmon OS", url: SITE, applicationCategory: "OperatingSystem", operatingSystem: "Linux (x86_64)", image: SITE + "/branding/icon-512.png", author: { "@type": "Person", name: DEV.name, url: DEV.portfolio }, ...(current ? { softwareVersion: current.version, downloadUrl: SITE + "/download/" } : {}) } ] };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    <Section tone="y" className="hero">
      <div className="hero-top">
        <div><h1>Your desktop.<br /><span className="outline">Your rules.</span></h1></div>
        <div className="hero-side">
          <p className="lead">Dmon is a Linux desktop you drive from the keyboard. It is based on Arch Linux, and everything on screen shares one theme, one search and one set of shortcuts.</p>
          <p className="row"><Button href="/download/">{file ? "Download Dmon OS" : "Get Dmon"}</Button><Button href="/features/" kind="light">Explore the desktop</Button></p>
        </div>
      </div>
      <ThemeStage themes={themes} />
    </Section>
    <section className="stack" aria-label="Built on open-source technology"><p>Built on open source</p><Marquee items={stack} /></section>

    <Section tone="w"><div className="split">
      <h2 className="huge">Set up once.<br />Not every weekend.</h2>
      <div className="versus">
        <div className="card dashed"><h3>The usual way</h3><ul><li>Pick a bar, a launcher and a lock screen</li><li>Copy the same colours into each one</li><li>Repeat when you want a new look</li></ul></div>
        <div className="card yel"><h3>With Dmon</h3><ul><li>Bar, search, popups and lock screen arrive together</li><li>One theme file colours all of them</li><li>Your own settings stay yours when defaults change</li></ul></div>
      </div></div>
    </Section>

    <Section tone="y"><div className="feature-row">
      <div><h2>One key.<br />Everything.</h2><p>Tap <kbd>Super</kbd> and start typing. Dmon Hub finds apps, files, settings and commands, and keeps your pinned apps and recent files close.</p><p><Link className="more" href="/docs/hub/">How the Hub works</Link></p></div>
      <Shot name="hub" size={[1200, 750]} alt="Dmon Hub in the Void theme" frame="Dmon Hub" /></div>
    </Section>

    <Section tone="w"><div className="feature-row">
      <div><h2>Unplug.<br />Use less battery.</h2><p>Pull out the charger and Dmon switches to power saver by itself. Then it cuts what the desktop spends:</p>
        <ul className="ticks"><li>The laptop screen drops to its lowest smooth refresh rate</li><li>Animations, blur and shadows turn off</li><li>Brightness is capped at 45%</li><li>Background checks run less often</li></ul><p>Plug in again, and it all comes back.</p></div>
      <Shot name="battery" alt="Battery popup with charge, power draw, health and charge cycles" frame="Battery" /></div>
    </Section>

    <Section tone="y"><div className="feature-row">
      <div><h2>Find it.<br />Click install.</h2><p>Archon Store is built in. It searches the Arch repositories and the AUR together, shows what an install will change, and then asks for your password.</p><p><Link className="more" href="/docs/archon/">How Archon works</Link></p></div>
      <Shot name="archon" size={[1520, 855]} alt="Archon Store home page in the Void theme" frame="Archon Store" /></div>
    </Section>

    <Section tone="c"><h2 className="huge">Small tools.<br />Fewer detours.</h2>
      <div className="bento">
        <article className="b1"><Shot name="focus" alt="Focus mode with a 25 minute timer" /><h3>Focus mode</h3><p>Quiet notifications, a timer and the sites you want blocked.</p></article>
        <article className="b2"><Shot name="recorder" alt="Screen recorder options" /><h3>Screen recorder</h3><p>Record the screen, an area or one window.</p></article>
        <article className="b3"><Shot name="format-wheel" size={[800, 500]} alt="Format Wheel with six file formats" /><h3>Format Wheel</h3><p>Drop a file on the lion and pick a new format.</p></article>
        <article className="b4"><Shot name="clipboard" size={[1120, 700]} alt="Clipboard history" /><h3>Clipboard history</h3><p>Everything you copied, searchable.</p></article>
        <article className="b5"><Shot name="quick-look" size={[1280, 800]} alt="Quick look previewing a picture" /><h3>Quick look</h3><p>Press Space to preview a file.</p></article>
      </div>
      <p className="row"><Button href="/features/" kind="light">See every feature</Button></p>
    </Section>

    <Section tone="s"><div className="between"><h2>Apps made for Dmon</h2><Link className="more" href="/apps/">All apps</Link></div>
      <ul className="cards three">{apps.filter((a) => ["camera", "gaming-hub", "jarvis"].includes(a.slug)).map((a) => <li key={a.slug} className="card link pic"><img src={`/shots/${a.shot}.webp`} width={a.size[0]} height={a.size[1]} alt={a.alt} loading="lazy" /><h3><Link href={`/apps/${a.slug}/`}>{a.name}</Link></h3><p>{a.line}</p></li>)}</ul>
    </Section>

    <Section tone="w"><h2 className="huge">Who it suits</h2><div className="who">
      <article className="card sag"><h3>Developers</h3><p>Tiled windows, a themed terminal, a scriptable <code>dmon</code> command and an SDK for your own widgets.</p></article>
      <article className="card yel lift"><h3>People who tinker</h3><p>Twelve themes, tinted wallpapers and plain JSON files. Change one colour and see it everywhere.</p></article>
      <article className="card cha"><h3>Everyday Linux users</h3><p>Sound, Wi-Fi, screens and updates have a panel each, so you rarely need a terminal for them.</p></article>
    </div></Section>

    <Section tone="c"><h2>Three steps to Dmon</h2>
      <ol className="steps"><li><h3>{file ? "Download and check" : "Get the source"}</h3><p>{file ? "Download the ISO and compare its checksum." : "Until the new ISO is ready, Dmon installs on top of Arch Linux."}</p></li><li><h3>{file ? "Start from USB" : "Run the installer"}</h3><p>{file ? "Try the live desktop, then open the installer." : "It checks what is missing and backs up every file it replaces."}</p></li><li><h3>{file ? "Restart into Dmon" : "Sign in to Dmon"}</h3><p>Tap Super, and look around.</p></li></ol>
      <p className="row"><Button href="/install/" kind="light">Installation guide</Button></p>
    </Section>

    <Section tone="s" className="me"><div><h2>Built in the open by one developer</h2><p>Dmon is made by Ravindran S, a software engineer who likes Linux systems and keyboard-first tools. The code, the known problems and the plans are public.</p><p className="row"><Button href="/developer/">Meet the developer</Button><Button href={REPO} kind="light">Read the source</Button></p></div><Portrait />
    </Section>

    {gift && <Section tone="w" id="support" className="support"><div className="ask">
      <div><h2 className="huge">Dmon is free.<br />You can help keep it going.</h2>
        <p className="lead">There are no ads, no paid version and no company behind it. One developer builds Dmon, and your support pays for test computers, hosting and time.</p>
        <ul className="amounts" aria-label="Choose an amount to give">{gift.options.slice(1).map((o) => <li key={o.label}><Link href={`/donate/?amount=${o.label.replace(/\D/g, "")}`}>{o.label}</Link></li>)}</ul>
        <p className="row"><Button href="/donate/">Donate to the developer</Button><Button href={REPO} kind="light">Star it on GitHub</Button></p>
        <p className="note">Giving is optional and never unlocks anything.</p></div>
      <div className="card yel tip"><div role="img" aria-label={`UPI QR code to support ${gift.name}`} dangerouslySetInnerHTML={{ __html: gift.options[0].qr }} /><p><b>Scan with any UPI app</b><br />Paying {gift.name}</p></div>
    </div></Section>}

    <Section tone="y" className="final"><h2 className="huge">Make your desktop yours.</h2><p className="row"><Button href="/download/">{file ? "Download Dmon OS" : "Get Dmon"}</Button><Button href="/install/" kind="light">Read the installation guide</Button></p><p className="note">{captured}</p></Section>
  </>;
}
