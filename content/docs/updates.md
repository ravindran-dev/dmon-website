---
title: Updates and packages
category: Updates
summary: How a Dmon system stays current.
order: 8
verified: 2026-12-24
---
Dmon is based on Arch Linux, which updates continuously. Read the [Arch news](https://archlinux.org/news/) before a large update.

```bash
sudo pacman -Syu
```

In the current source, **Dmon Shield → View and update** does the same in a window, with security fixes listed first. The window also warns when the battery is low, and the update keeps going if you hide it.

## Dmon's own parts

There is no public Dmon package repository yet, so pacman updates Arch packages but not Dmon itself. To update a desktop installed from source, run these in your copy of the source:

```bash
git pull
./install-dmon.sh
```

## If an update breaks something

Try **Tools → Restore points** first. If the computer no longer starts, use the recovery environment on the ISO.
