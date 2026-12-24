---
title: Dmon Tools
category: Desktop
summary: Recorder, focus, text grab, screens, restore points and more.
order: 7
verified: 2026-12-24
---
Open Tools from the bar, left of the power button, or press **Super + Alt + E**.

## Screen recorder

**Super + Alt + R** starts and stops a recording of the whole screen. Tools also offers an area or a window, and sound. Click the time on the bar to pause or stop. Files go to `Videos/Recordings`.

## Focus mode

Choose 15, 25, 50 or 90 minutes. Focus mutes notifications and stops windows from taking the focus. Blocking websites needs the administrator setup. A browser that always uses its own secure DNS can ignore the block.

## Text grab

Select part of the screen to copy its text. Recognition uses Tesseract on your computer. Translation uses a model in your local Ollama. The last 200 results are kept in a file only you can read, and **Clear** removes them.

## Screens

Each set of monitors has its own arrangement. A change goes back by itself after 12 seconds unless you keep it.

## Restore points

Before each update, Dmon saves the package list, the package files and a copy of `/etc`, and keeps four points. Going back reinstalls those versions. It does not touch your files, and it does not put `/etc` back for you. It cannot help a computer that no longer starts, except from a rescue system.

## Dmon Shield

The firewall blocks incoming connections and leaves outgoing ones alone. It is **off until you switch it on**. Shield also lists waiting updates, security fixes first, and the programs that listen to the network.

## App permissions

Only Flatpak apps can be limited. Programs from pacman run with all your rights on any Linux desktop. The page shows which of them use the camera or microphone right now.

## Accessibility

Change the text and pointer size, or open the magnifier with **Super + Alt + M**. The magnifier enlarges a still picture of the screen. The screen reader needs the `orca` package.

## Window switcher

Hold **Alt** and press **Tab**. Each window shows as a live picture, last used first. Keep pressing **Tab** to move on, add **Shift** to go back, and let go of **Alt** to open the window.

## Phone

Open Tools, then Phone. The page works with a phone paired through KDE Connect. If Dmon Shield's firewall is on, choose **Let phones in** first.

## Exam mode

Open Tools and turn on Exam mode before a fullscreen exam in the browser. No window can take the focus, and notifications and automatic locking pause until you turn it off.

## Hotspot

Press **Super + Shift + H** to share your connection over Wi-Fi. If a phone is slow, **Hotspot doctor** in Tools checks the connection and tells you what to fix.
