---
title: Dmon on Arch Linux
category: Getting started
summary: Install the current desktop on an Arch Linux system you already have.
order: 1
verified: 2026-12-24
---
This is the way to get the newest Dmon today. It installs the desktop on top of Arch Linux and leaves your other desktops alone.

## Before you start

- You need Arch Linux with a working internet connection.
- The script never runs `sudo`. If packages are missing, it prints the command for you to run.
- Files it replaces are first copied to `~/.config/dmon-backup-<timestamp>/`.

## Get the source

```bash
git clone https://github.com/ravindran-dev/Dmon.git
cd Dmon
```

## Check, then install

The first command only reports what is missing. The second builds Dmon's programs and installs them.

```bash
./install-dmon.sh --check
./install-dmon.sh
```

Sign out and choose the Dmon or Sway session at your next sign-in. Then check that everything is in place:

```bash
dmon doctor
```

## Window effects

Rounded corners, blur and shadows need SwayFX in place of Sway. With plain Sway, Dmon works without them.

## Optional system parts

The firewall, website blocking, hotspot helper and restore points need administrator rights. Read the script first, then run it once:

```bash
sudo ./install-root.sh
```

The boot screen is a separate step:

```bash
dmon boot install --run
```

## Remove Dmon

```bash
./install-dmon.sh --uninstall
```

Your backups are never deleted. If you installed the boot screen, remove it with `dmon boot uninstall --run`.
