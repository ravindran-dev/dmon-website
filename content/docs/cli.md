---
title: The dmon command
category: Developer
summary: Every command, in one table.
order: 10
verified: 2026-12-24
---
`dmon` never needs administrator rights. Commands marked with * can print JSON with `--json`.

| Command | What it does |
| --- | --- |
| `dmon status` * | Version, theme, compositor and running parts |
| `dmon doctor` * | Finds problems and prints the fix |
| `dmon theme list`, `set <id>` * | Shows or changes the theme |
| `dmon motion full`, `reduced`, `off` | Sets the amount of animation |
| `dmon wallpaper list`, `set <file>` * | Shows or changes the wallpaper |
| `dmon config show`, `get`, `set` * | Reads or changes settings |
| `dmon reload` * | Applies the theme and restarts the bar |
| `dmon backup`, `dmon restore` | Saves or restores your settings |
| `dmon logs` | Shows recent logs |
| `dmon boot install --run` * | Installs the boot screen |
| `dmon lock` | Locks the screen |
| `dmon gaming` | Opens the Gaming Hub |
| `dmon fetch` | System summary with the Dmon lion |
| `dmon completion zsh` | Prints shell completions |
