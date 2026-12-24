---
title: Dmon Hub
category: Desktop
summary: Search, launch and control Dmon from one window.
order: 4
verified: 2026-12-24
---
Tap **Super**, press **Super + Space** or click the lion on the bar. Press **Esc** or click outside to close it.

## Find things

Type to search apps, settings and system actions. **Up** and **Down** choose a result, **Enter** opens it, and **/** returns to the search box.

## Pins and recent apps

Use the star beside a result to pin it. The pin editor changes the order. Recent apps are off by default. When you turn them on, the list stays on your computer.

## Convert files

Drop images, documents, audio or video on the lion in the bar. The Format Wheel opens, and the converted copy is saved beside the original.

## Restart and shut down

Both ask for confirmation. To turn that off, set `confirm_power` to `false` in `~/.config/dmon/hub.json`.

## Desktop widgets

Open the Hub, go to **Settings** and choose **Desktop widgets**. There are eight: media player, weather, system rings, activity, calendar, month calendar, clock, and a memory and CPU graph. They sit on the wallpaper, below your windows.

## Google account

Run `dmon account connect` to add your calendar, tasks and mail counts. It is optional, and you need your own free Google Cloud project first. The command prints the steps. `dmon account disconnect` removes everything it stored.
