---
title: Troubleshooting and recovery
category: Help
summary: What to try when something looks wrong.
order: 9
verified: 2026-12-24
---
## Start here

```bash
dmon doctor
dmon logs
```

`doctor` checks what Dmon depends on and prints a fix for each problem.

| Problem | Try |
| --- | --- |
| The bar is missing | `dmon reload` |
| Black screen after signing in | In the boot menu press `e` and add `dmon.safe-graphics` to the kernel line |
| NVIDIA session closes at once | Check that `nvidia_drm.modeset=1` is on the kernel line |
| Windows is not in the boot menu | `sudo os-prober && sudo grub-mkconfig -o /boot/grub/grub.cfg` |

## Back up and restore your settings

```bash
dmon backup
dmon restore
```

## Repair from the ISO

Start the ISO and choose **Recovery environment**. It can mount your installed system, open a shell in it, check the filesystem, repair the boot loader, reinstall Dmon packages and copy logs to a USB stick.

Still stuck? [Report the problem](/issues/).
