# Contacts

A calm, bilingual (English and Arabic) design system for a contacts manager: one blue accent, neutral surfaces, and colorful initials avatars.

## Content fundamentals
- Short, plain labels: "New contact", "Save", "Favorites". Arabic: «جهة اتصال جديدة»، «حفظ»، «المفضلة».
- Sentence case in English. Never all caps except the small group heading in the sidebar.
- Field labels name the kind of value: Mobile, Work, Home.

## Visual foundations
- **Color:** `primary` is the only accent: links, the main button, the selected row. `surface` holds the sidebar and detail card on `bg`. `danger` appears only on delete and errors. Never use color alone to carry meaning: the favorite state always shows a ★ next to `favorite`.
- **Avatars:** with no photo, show initials in white on one of `avatar-1`…`avatar-10`, picked by hashing the display name, so a person keeps one color.
- **Type:** IBM Plex Sans for Latin, IBM Plex Sans Arabic for Arabic (Google Fonts, SIL OFL). Arabic styles use taller line height (1.7).
- **Spacing:** 4px base (`space-1`…`space-8`). Rows are `row-height` (56px) with `space-3` padding.
- **Radius:** `radius-md` for buttons, cards and dialogs; `radius-full` for avatars and pills.

## Layout and RTL
- Three panes: groups sidebar, alphabetical contact list, contact detail card.
- Set `lang` and `dir` on `<html>`; use CSS logical properties only (`margin-inline-start`, never `left`).
- Wrap names in `<bdi>`; phone numbers always `dir="ltr"`, stored in E.164.

## Fields
Required: display name (vCard FN), plus at least one of name, company, phone or email. Phones, emails and addresses are repeatable rows with a label and a primary flag.

## Iconography
Simple outline glyphs; ★ for favorites. No emoji.
