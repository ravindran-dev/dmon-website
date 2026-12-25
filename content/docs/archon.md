---
title: Archon Store
category: Desktop
summary: Install, update and remove apps in a window.
order: 9
verified: 2026-12-25
---
Search for **Archon** in the Hub. The store shows apps from the Arch repositories and the AUR together, and it follows your theme.

## Install an app

1. Connect to the internet.
2. Search, open an app and choose **Install**.
3. Read the plan. It lists everything that will be added or replaced.
4. Confirm, then type your password when Dmon asks for it.

Only one install runs at a time. The others wait in line.

## Apps from the AUR

The AUR is a collection of recipes written by the community. Archon builds them on your computer inside a sandbox. **Downloads happen first, and the build itself has no internet.**

Some recipes download more files while they build, and those will not build in Archon. The store tells you when that is the reason. Look for a version whose name ends in `-bin`, which is already compiled.

Archon and the compilers that AUR apps need are part of every install profile except Minimal.

## In a terminal

```bash
archon search firefox
archon install firefox
archon --help
```

## Updates

Archon belongs to the system, so `archon self-update` is switched off here. See [Updates and packages](/docs/updates/) for how Dmon's own parts are updated.
