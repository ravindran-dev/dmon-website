import Link from "next/link";
import { PageHead, Section, Button, Faq, Film, Shot } from "@/components/ui";
import { current } from "@/lib/releases";
import { meta } from "@/lib/site";
export const metadata = meta("Install", "Install Dmon step by step: prepare, choose the right disk, review the plan and start your new desktop.", "/install/");
export default function Page() {
  return <><PageHead title="Install Dmon, safely"><p>Two ways in: the ISO for a whole computer, or the source for an Arch Linux system you already use.</p>
      <p className="row"><Button href="#iso">Install from the ISO</Button><Button href="#video" kind="light">Watch the video</Button><Button href="/docs/arch/" kind="light">Install on Arch Linux</Button></p></PageHead>
    <Section tone="s"><h2>See it done first</h2><p>A quick look at Dmon, then every step from the download page to the new desktop. The recordings come from a virtual machine and are sped up where you would only wait. There is music but no speech, so it also works muted.</p><Film /></Section>
    <Section tone="w" id="iso"><h2>From the ISO</h2>{!current && <p className="card yel">The new ISO is not published yet. These steps show what to expect.</p>}
      <ol className="guide">
        <li><h3>Back up your files</h3><p>Copy everything you cannot lose to another disk. Dmon has not been tested on physical hardware yet, so try a virtual machine or a spare drive first.</p></li>
        <li><h3>Check the requirements</h3><p>x86_64, UEFI, 4 GiB of memory and 20 GiB of storage at least. <Link href="/docs/requirements/">All requirements</Link></p></li>
        <li><h3>Download, check, write the stick</h3><p>Compare the checksum before you write the USB stick. Writing erases the stick. <Link href="/docs/usb/">USB guide</Link></p></li>
        <li><h3>Prepare the computer</h3><p>Turn Secure Boot off, because Dmon’s boot loader is not signed for it. If Windows is installed, find your BitLocker recovery key first and turn off Fast Startup.</p></li>
        <li><h3>Start from the stick</h3><p>Open the boot menu, usually with F12, F8, F11 or Esc. Choose <strong>Try Dmon Desktop</strong> to look around, or <strong>Start Dmon Installer</strong>.</p></li>
        <li><h3>Choose where Dmon goes</h3><p>Read the four choices below before you pick one.</p></li>
        <li><h3>Set up your system</h3><p>Language, keyboard, timezone, user, passwords, filesystem and optional encryption. You can return to any step. Pick a web browser under <strong>Optional software</strong>. Standard and Minimal installs work without internet.</p></li>
        <li><h3>Review, then install</h3><p>The installer shows the partitions before and after. To erase a disk, you must type its name. Nothing is written before this point.</p></li>
        <li><h3>Restart and sign in</h3><p>Remove the stick, choose Dmon and tap Super. <Link href="/docs/shortcuts/">Learn the shortcuts</Link></p></li>
      </ol></Section>
    <Section tone="s"><h2>Pick the right disk</h2><p>Compare the size and model with what you expect. If you are not sure, stop: the installer waits.</p>
      <div className="cards two">
        <article className="card"><h3>Free space, beside Windows</h3><p className="keep">Keeps existing partitions</p><p>Uses <em>unallocated</em> space. Free space inside a Windows drive does not count: shrink the drive in Windows Disk Management first, and do not create a new partition.</p></article>
        <article className="card"><h3>External disk</h3><p className="lose">Erases that external disk</p><p>Makes a portable system that starts from the computer’s boot menu. It adds no boot entry to the computer. Check that you have not picked the internal disk.</p></article>
        <article className="card"><h3>Clean install</h3><p className="lose">Erases the whole disk</p><p>Every file and system on the chosen disk is lost, including Windows and its recovery partition.</p></article>
        <article className="card"><h3>Manual</h3><p className="lose">Erases what you mark</p><p>For people who know their partitions. Only those marked for formatting are formatted.</p></article>
      </div></Section>
    <Section tone="w"><div className="feature-row"><div><h2>After the first start</h2><ul className="ticks"><li>Tap Super to open the Hub</li><li>Press Super + S to choose a theme</li><li>Run <code>dmon doctor</code> to check the system</li><li>Read how <Link href="/docs/updates/">updates</Link> work</li></ul></div><Shot name="themes" size={[1120, 700]} alt="Theme picker with twelve themes" frame="Themes" /></div></Section>
    <Section tone="y"><h2>If something goes wrong</h2><Faq items={[
      ["The screen stays black", <p key="a">Start again and choose Safe graphics mode.</p>],
      ["The computer does not see the stick", <p key="a">Turn Secure Boot off, try another USB port, then write the stick again.</p>],
      ["The installed system does not start", <p key="a">Start the ISO, choose Recovery environment and use Repair boot. <Link href="/docs/recovery/">Recovery guide</Link></p>],
      ["Windows is missing from the boot menu", <p key="a">Your computer’s own boot menu can still start it. The recovery guide shows how to add it back.</p>] ]} /></Section></>;
}
