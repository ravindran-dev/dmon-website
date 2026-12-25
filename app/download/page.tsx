import Link from "next/link";
import { Button, Code, Faq, Film, Section, Shot, Ext, captured } from "@/components/ui";
import { current, iso, size, day, releases } from "@/lib/releases";
import { meta, REPO } from "@/lib/site";
export const metadata = meta(current ? "Download" : "Get Dmon", current ? `Download Dmon OS ${current.version} for x86_64, with its checksum and verification steps.` : "The new Dmon ISO is being prepared. Install today's Dmon desktop on Arch Linux, or follow the release.", "/download/");
const compat: [string, string, string][] = [
  ["Processor", "x86_64 only", "yes"], ["UEFI", "Supported", "yes"], ["Legacy BIOS", "Starts the ISO; installs are made for UEFI", "part"], ["Secure Boot", "Not supported. Turn it off first", "no"],
  ["Intel and AMD graphics", "Mesa drivers included", "yes"], ["NVIDIA", "Optional driver; not officially supported by SwayFX", "part"], ["ext4 and btrfs", "Tested in virtual machines", "yes"], ["Disk encryption", "LUKS2, optional", "part"],
  ["Beside Windows", "Tested only with a simulated Windows disk", "part"], ["External SSD", "Tested in a virtual machine", "part"], ["Physical computers", "Installation not tested yet", "no"],
];
const word: Record<string, string> = { yes: "Yes", part: "Limited", no: "No" };
export default function Page() {
  const f = current && iso(current), sum = current?.artifacts.find((a) => a.kind === "checksum"), sig = current?.artifacts.find((a) => a.kind === "signature");
  return <>
    <Section tone="y" className="dl">
      <p className="pill">{current ? `${current.version} · ${current.channel}` : "New ISO in preparation"}</p>
      <h1>A better Linux desktop, <br /><span className="outline">one ISO</span> away.</h1>
      <p className="lead">{f ? "Dmon OS is an installable system based on Arch Linux, with the full Dmon desktop ready to use. Try it from a USB stick before you install." : "We are building a new ISO with the lion, all twelve themes and the new apps. Until it is ready, you can install today’s desktop on Arch Linux."}</p>
      <p className="row center">{f ? <><Button href={f.url}>{`Download ISO — ${f.architecture}`}</Button><Button href="/install/" kind="light">Installation guide</Button></> : <><Button href="/docs/arch/">Install on Arch Linux</Button><Button href={REPO + "/releases"} kind="light">Follow releases</Button></>}</p>
      <p className="mono">{f && current ? `${size(f.bytes!)} · ${day(current.publishedAt)} · ${f.architecture}` : "git clone https://github.com/ravindran-dev/Dmon.git"}</p>
      <Shot name="desk-void" small size={[1920, 1080]} alt="Dmon Hub on the Void desktop" frame="Dmon Void" eager />
    </Section>
    {current && f ? <Section tone="w" id="files"><h2>Dmon OS {current.version}</h2><div className="card artifact">
        <dl><div><dt>File</dt><dd>{f.filename}</dd></div><div><dt>Edition</dt><dd>{f.edition}</dd></div><div><dt>Size</dt><dd>{size(f.bytes!)} ({f.bytes!.toLocaleString("en-GB")} bytes)</dd></div><div><dt>Released</dt><dd>{day(current.publishedAt)}</dd></div><div><dt>Signature</dt><dd>{sig ? <Ext href={sig.url}>Download signature</Ext> : "Not signed yet"}</dd></div>{current.signingFingerprint && <div><dt>Key</dt><dd>{current.signingFingerprint}</dd></div>}</dl>
        <h3>SHA-256</h3><Code>{f.sha256!}</Code><p className="row"><Button href={f.url}>Download ISO</Button>{sum && <Button href={sum.url} kind="light">Checksum file</Button>}<Button href={`/releases/${current.version}/`} kind="light">Release notes</Button></p></div>
        <h2>Check the file</h2><Code>{`sha256sum -c ${sum?.filename ?? "SHA256SUMS"}`}</Code><p>A matching checksum means the download is complete. It does not prove who made it.</p>
        <div className="card warn"><h3>Before you install</h3><ul>{current.knownIssues.map((k) => <li key={k}>{k}</li>)}</ul></div></Section>
    : <Section tone="w" id="files"><div className="split"><div><h2>ISO not published yet</h2><p>The download button will appear here once the new image has been built, tested and uploaded, with its size, checksum and release notes.</p><p>The first preview from December is kept in the <Link href={`/releases/${releases[0]?.version}/`}>release history</Link>. It has the earlier look and lacks most of the apps shown on this site, so we do not recommend it.</p></div>
        <div className="card yel"><h2>On Arch Linux today</h2><Code>{`git clone https://github.com/ravindran-dev/Dmon.git\ncd Dmon\n./install-dmon.sh --check\n./install-dmon.sh`}</Code><p>Files it replaces are backed up first. <Link href="/docs/arch/">Read the full guide</Link>.</p></div></div></Section>}
    {current && <Section tone="c"><h2>How to install it</h2><p>Seven steps, from this page to your new desktop. It also works muted. <Link href="/install/">Read the steps instead</Link></p><Film /></Section>}
    <Section tone="s"><h2>Will it run on my computer?</h2><p>You need 4 GiB of memory and 20 GiB of storage at least; 8 GiB and a 64 GiB SSD are better. This table describes the ISO.</p>
      <ul className="compat">{compat.map(([n, t, s]) => <li key={n} className="card"><span className={`mark ${s}`}>{word[s]}</span><h3>{n}</h3><p>{t}</p></li>)}</ul></Section>
    <Section tone="w"><h2>Questions</h2><Faq items={[
      ["What is Dmon OS?", <p key="a">An Arch Linux based system with its own desktop, built around the SwayFX window manager. Arch Linux does not make or endorse it.</p>],
      ["Do I need Arch Linux first?", <p key="a">{current ? <>No. The ISO installs the whole system. If you already use Arch, you can <Link href="/docs/arch/">add the desktop to it</Link> instead.</> : "Not with the ISO. Until the new one is published, yes: the current desktop installs on top of Arch."}</p>],
      ["Can I try it without installing?", <p key="a">The ISO includes a live desktop that leaves your disks alone.</p>],
      ["Can I keep Windows?", <p key="a">The installer can use unallocated space and leaves existing partitions as they are. This was tested only with a simulated Windows disk, so back up everything first.</p>],
      ["How do updates work?", <p key="a">Arch packages update with pacman. There is no Dmon package repository yet, so Dmon’s own parts are updated from source. <Link href="/docs/updates/">More about updates</Link>.</p>],
      ["Does it work with Secure Boot?", <p key="a">No. Turn Secure Boot off before you start the ISO.</p>],
    ]} /><p className="note">{captured}</p></Section></>;
}
