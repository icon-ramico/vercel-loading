---
title: Design tokens
tags: [standards, design]
---

# Design tokens

The source is `assets/tokens.css`, `assets/design-system/tokens.json` and `assets/design-system/README.md`. The app copies them into `app/globals.css`.

- **One accent:** `--color-primary` `#0B57D0` (dark `#5CB8FF`) for links, the main button and the selected row.
- **Surfaces:** `--color-bg`, `--color-surface` `#F2F2F7`, `--color-border`.
- **Danger** only for delete and errors; **favorite** is always shown with ★.
- **Avatars:** gender images, or initials on `--avatar-1`…`--avatar-10` ([[ADR-0002 Gender-based avatars]]).
- **Spacing:** 4 px scale (`--space-1` … `--space-8`); rows are 56 px.
- **Radius:** 12 px for buttons, cards and dialogs; full for avatars and pills.
- **3D book colors:** primary `#0B57D0`, pages `#F4F6FA`, tabs `#E9152D`, `#008575`, `#A16A00`, `#564ADE`.

When a token changes, change `assets/` first, then `app/globals.css`, and note it in the [[Changelog]].
