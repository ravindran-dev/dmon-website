# Product evidence

Checked on 2026-12-25 against the ISO built from Dmon `35aaea7`, started and installed in virtual machines. Paths are in the Dmon repository.

| Claim | Evidence | Status | On the site |
| --- | --- | --- | --- |
| Hub, launcher, clipboard, wallpaper, sound, calendar, notifications, power popups | opened in the installed system | released (preview) | In the ISO |
| Installer, recovery, CLI, SDK, boot splash | `linux/docs`, `docs/cli.md`; five automated installs | released (preview) | In the ISO |
| Archon Store | Fresh offline install: the store opened, installed `galculator` from Arch, listed installed apps and checked for updates. `yay-bin` from the AUR was installed on the previous test build with the same Archon package | released (preview) | In the ISO, limits stated |
| Theme change sweeps across the desktop | single frames captured in the installed system | released (preview) | Features, themes guide |
| Twelve themes and the picker | `branding/themes`; switched in the installed system | released (preview) | In the ISO |
| Files, Camera, Clock, Gaming Hub | opened in the installed system; Camera without a camera, Gaming Hub without games | released (preview) | In the ISO |
| Jarvis | the orb opens; answers need LocalMind, which is not in the ISO | experimental | In the ISO, needs LocalMind |
| Tools, Shield, Focus, recorder, restore points | `docs/dmon-tools.md`, `docs/shield-focus-textgrab.md` | released (preview) | In the ISO, limits stated |
| Power saver lowers refresh rate, effects and brightness, and starts when unplugged | `rust/dmon-daemon/src/powermode.rs` | experimental; battery life not measured, so no figure is given | Home page, features |
| Installs on physical hardware | `linux/docs/known-issues.md` | unverified | "Not tested yet" |
| Dual boot | simulated Windows disk image only | experimental | "Limited" |
| Secure Boot | `linux/docs/requirements.md` | not-supported | Stated |
| ISO size and SHA-256 | the built file and SourceForge, compared on 2026-12-25 | verified | Release history |
| Signed ISO, public package repository, Dmon Studio, Welcome | known issues | planned | Roadmap |

## Screenshots

Captured on 2026-12-24 at 3840x2160 with the installed build in a sandbox with its own home folder and demo user. It has a virtual sound output, a virtual wired network without internet and a virtual Bluetooth adapter, so the bar shows a complete state. The landscape wallpaper was generated for this site. Camera shows no device, and the update window shows a sample list of package versions, because the sandbox has no connection. The Gaming Hub banner is artwork from the Dmon repository.
The Archon Store picture is from an installed test system on 2026-12-25, at 1920x1080 with an internet connection.
Not used: the lofi and Dmon Gate wallpapers (licence unknown) and older images with the previous logo.
