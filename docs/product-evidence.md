# Product evidence

Checked on 2026-12-24 against Dmon `59ff578` and the ISO built from `f5ae489` (2026-12-12). Paths are in the Dmon repository.

| Claim | Evidence | Status | On the site |
| --- | --- | --- | --- |
| Hub, launcher, clipboard, wallpaper, sound, calendar, notifications, power popups | `waybar/*-popup` at `f5ae489` | released (preview) | In the first ISO |
| Installer, recovery, CLI, SDK, boot splash | `linux/docs`, `docs/cli.md` | released (preview) | In the first ISO |
| Themes: 10 in the ISO, 12 in source | `branding/themes` | released / experimental | 12, picker marked as source |
| Files, Camera, Clock, Gaming Hub, Jarvis | absent at `f5ae489`; `apps/`, `files/`, `core/gaming-engine` | experimental | In current source |
| Tools, Shield, Focus, recorder, restore points | `docs/dmon-tools.md`, `docs/shield-focus-textgrab.md` | experimental | In current source, limits stated |
| Power saver lowers refresh rate, effects and brightness, and starts when unplugged | `rust/dmon-daemon/src/powermode.rs` | experimental; battery life not measured, so no figure is given | Home page, features |
| Installs on physical hardware | `linux/docs/known-issues.md` | unverified | "Not tested yet" |
| Dual boot | simulated Windows disk image only | experimental | "Limited" |
| Secure Boot | `linux/docs/requirements.md` | not-supported | Stated |
| ISO size and SHA-256 | SourceForge, compared on 2026-12-24 | verified | Release history |
| Signed ISO, public package repository, Dmon Studio, Welcome | known issues | planned | Roadmap |

## Screenshots

Captured on 2026-12-24 at 3840x2160 with the installed build in a sandbox with its own home folder and demo user. It has a virtual sound output, a virtual wired network without internet and a virtual Bluetooth adapter, so the bar shows a complete state. The landscape wallpaper was generated for this site. Camera shows no device, and the update window shows a sample list of package versions, because the sandbox has no connection. The Gaming Hub banner is artwork from the Dmon repository.
Not used: the lofi and Dmon Gate wallpapers (licence unknown) and older images with the previous logo.
