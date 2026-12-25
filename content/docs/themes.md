---
title: Themes and wallpapers
category: Customization
summary: Switch the look, or make your own.
order: 6
verified: 2026-12-24
---
Press **Super + S** for the theme picker. In a terminal:

```bash
dmon theme list
dmon theme set aurora
```

The bar, popups, notifications, lock screen, terminal and Dmon's apps change together.

When you switch, the new colours sweep across the whole desktop. With `dmon motion off` or in power saver, the change is instant.

## The twelve themes

**Dark:** Void, AMOLED, Aurora, Carbon, Cyberpunk, Dune, Dusk, Ember, Minimal and Mono.

**Light:** Clay and Frost.

The ISO starts with Cyberpunk. An install from source starts with Void.

## Wallpapers

Press **Super + W**. **Match theme** tints the picture with the theme's colours; turn it off to keep the original. **Ctrl + Alt + W** picks one at random.

## Animations

```bash
dmon motion reduced
```

Use `full`, `reduced` or `off`. The power saver profile turns animations off.

## Make a theme

A theme is one JSON file with named colours. Create one with the SDK:

```bash
dmon sdk new theme my-theme
```
