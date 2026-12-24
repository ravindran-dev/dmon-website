---
title: Dmon SDK
category: Developer
summary: Make widgets, themes, services and apps.
order: 11
verified: 2026-12-24
---
```bash
dmon sdk init
dmon sdk new widget my-widget
cd my-widget
dmon sdk test
dmon sdk preview
dmon sdk build
```

You can create a `widget`, `theme`, `service` or `app`. Widgets, services and apps are Rust projects. `test` runs them against a private copy of Dmon Core.

## Permissions

An extension lists what it needs in `dmon-extension.json`, and Dmon asks before installing it.

| Permission | Allows |
| --- | --- |
| `theme.read`, `theme.write` | Read or change the theme |
| `config.read` | Read Dmon's settings |
| `sway.read`, `sway.command` | Read or control windows |
| `system.read` | Battery, power and network status |
| `notify`, `task`, `events` | Notifications, progress and events |

> Permissions limit what an extension can ask Dmon for. They are not a sandbox: an extension runs as you. Install only what you trust.

Examples are in [`linux/sdk/examples`](https://github.com/ravindran-dev/Dmon/tree/main/linux/sdk/examples).
