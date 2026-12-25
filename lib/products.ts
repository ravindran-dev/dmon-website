import { DEV } from "@/lib/site";
/** Other things the developer makes. Names, lines and stages follow the products page of the portfolio. `source` is only set for public repositories. */
export type Product = { slug: string; name: string; line: string; text: string; runs: string; built: string; stage: string; icon: string; source?: string };
export const page = (p: Product) => `${DEV.portfolio}/${p.slug}/`;
export const products: Product[] = [
  { slug: "localmind", name: "LocalMind", line: "AI that stays on your computer", text: "A local AI runtime with a terminal assistant and a Python SDK. It powers Dmon Jarvis.", runs: "Linux", built: "Python, Rust", stage: "Active development", icon: "localmind.webp" },
  { slug: "hertix", name: "Hertix", line: "Your music library, kept close", text: "A local-first media library and player, with a native Android app and a Windows app.", runs: "Android 8+, Windows", built: "Kotlin, TypeScript", stage: "Active development", icon: "hertix.webp", source: "Hertix" },
  { slug: "quantum-ide", name: "Quantum IDE", line: "Code offline", text: "A keyboard-driven terminal IDE on Linux, and a desktop IDE with the Monaco editor on Windows.", runs: "Linux, Windows", built: "JavaScript, Python", stage: "Active development", icon: "quantum.webp", source: "quantum" },
  { slug: "keynix", name: "Keynix", line: "Make any keyboard yours", text: "Remaps keys at system level, finds shortcut conflicts and helps you practise typing.", runs: "Linux", built: "Rust, TypeScript", stage: "Active development", icon: "keynix.webp" },
  { slug: "archon", name: "Archon", line: "One way to manage packages", text: "An app store window and a command for packages, with sandboxed AUR builds on Arch Linux. It comes with Dmon.", runs: "Linux", built: "Rust", stage: "Experimental", icon: "archon.svg", source: "archon" },
  { slug: "airlink", name: "Airlink", line: "Share files with a phone nearby", text: "Private, peer-to-peer transfers between Android devices, over your local network.", runs: "Android 8+", built: "Kotlin", stage: "Active development", icon: "airlink.webp", source: "Airlink" },
  { slug: "zenmode", name: "ZenMode", line: "Focus, then put it all back", text: "Starts a focused Windows workspace and restores the system when you finish.", runs: "Windows 10 and 11", built: "C#", stage: "Active development", icon: "zenmode.webp" },
  { slug: "arch-linux-dev-pack", name: "Arch Dev Pack", line: "A developer desktop, ready to clone", text: "Sway, shell and Neovim configurations that work together on Arch Linux.", runs: "Arch Linux", built: "Shell, Lua", stage: "Maintained", icon: "devpack.svg", source: "swayfx" },
];
