---
title: Verify and write a USB stick
category: Installation
summary: Check the download, then make a stick that boots.
order: 3
verified: 2026-12-24
---
[Watch the video](/install/#video) to see these steps on a real screen.

## Check the download

Put the ISO and its `.sha256` file in the same folder.

```bash
sha256sum -c dmon-linux-*.iso.sha256
```

Continue only if it says `OK`. On Windows, compare this with the checksum on the release page:

```powershell
(Get-FileHash .\dmon-linux-VERSION.iso -Algorithm SHA256).Hash.ToLower()
```

A matching checksum shows that the file is complete. It does not prove who made it. Signed images are planned.

## Write the stick

> **Everything on the USB stick will be erased.** Back it up first, and check the name twice.

On Windows or macOS, use balenaEtcher or Ventoy. Rufus works on Windows in DD mode.

On Linux, find the stick. It is the device that appears when you plug it in:

```bash
lsblk -o NAME,SIZE,MODEL,TRAN
```

Replace `sdX` with that name, without a number at the end:

```bash
sudo dd if=dmon-linux-VERSION.iso of=/dev/sdX bs=4M status=progress oflag=sync
```

## Start from it

Restart and open the boot menu, usually with F12, F8, F11 or Esc.

| Entry | What it does |
| --- | --- |
| Start Dmon Installer | Opens the live desktop with the installer |
| Try Dmon Desktop | Live desktop only; nothing on the computer changes |
| Safe graphics mode | For screens that stay black |
| Recovery environment | Repairs an installed system |
| Memory test | Runs Memtest86+ |
