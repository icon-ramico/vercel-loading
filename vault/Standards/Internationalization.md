---
title: Internationalization
tags: [standards, i18n]
---

# Internationalization — English and Arabic

- Language tags follow BCP 47: `en`, `ar`. Set both `lang` and `dir` on `<html>` (`ar` → `rtl`).
- All UI text is in `lib/i18n.ts`; the `ar` dictionary has the same keys as `en` (TypeScript enforces it).
- Use CSS logical properties only (`inset-inline-start`, `margin-inline-end`, `text-align: start`).
- Wrap names in `<bdi>` so mixed Arabic and Latin names display correctly.
- Phone numbers, emails and URLs are always `dir="ltr"`.
- Sort with `Intl.Collator` in the current language.
- Fonts: IBM Plex Sans for Latin, IBM Plex Sans Arabic for Arabic; Arabic line height is 1.7.
- Dates (when added): store as ISO 8601, show with `Intl.DateTimeFormat`.
- Never guess gender or other personal data from a name ([[ADR-0002 Gender-based avatars]]).
