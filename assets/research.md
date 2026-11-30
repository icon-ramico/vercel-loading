# Contacts App — Design Research (web-checked, 2026-11-30)

Each claim is marked **[verified]** (read on a fetched page) or **[unverified]** (page didn't load its content, or wasn't fetched).

## 1. Colors
| App | Finding | Status |
|---|---|---|
| Apple | System Blue is now `#0088FF` light / `#0091FF` dark (updated June 9, 2025; replaces `#007AFF`) | verified |
| Apple | Gray 6 = `#F2F2F7` light / `#1C1C1E` dark; use grouped background colors and don't hard-code system values | verified |
| Apple | Increased-contrast palette (red 233,21,45; green 0,137,50; blue 30,110,244 …) | verified |
| Outlook / Fluent 2 | Brand color is "Communication Blue"; a shared palette is used in avatars, calendars, badges | verified (names only, hexes unverified) |
| Google | Blue `#1A73E8` / M3 `#0B57D0`; hashed-name initials avatars | unverified |
| HubSpot | Orange `#FF7A59`, navy `#33475B` | unverified |
| Monica | Labels to organize contacts | verified |

Patterns: one accent color for actions and selection; never rely on color alone (add text or an icon) [verified, Apple HIG]; colored initials avatars.

## 2. Fonts
- Fluent 2 web: **Segoe UI**; SF Pro on Apple and Roboto on Android [verified].
- **IBM Plex Sans Arabic**: 7 weights (100–700), Arabic + Latin, SIL OFL 1.1 [verified]. Pair it with IBM Plex Sans. **Chosen for this app.**
- Tajawal: 7 weights, Arabic + Latin [verified]. Noto Sans Arabic and Cairo: unverified.

## 3. Languages and localization
- Monica: 27 languages [verified].
- Best practice (general web and i18n practice, not checked against a source page): `lang`/`dir` on `<html>`, CSS logical properties, `<bdi>` around names, phone numbers forced LTR, multi-part names stored (important for Arabic), `Intl.Collator` for sorting, E.164 phone storage with libphonenumber, `Intl.DateTimeFormat` for dates.
- vCard: TEL should be a `tel:` URI; BDAY allows `--MMDD` (no year) [verified, RFC 6350].

## 4. Fields
vCard 4.0 (RFC 6350) requires only **VERSION** and **FN** [verified]. N (family; given; additional; prefix; suffix) is optional [verified]. ADR has 7 parts [verified]. PREF goes from 1 to 100 [verified]. KIND is individual, group, org or location [verified].

**Recommended for this app**
- Required: `id`, `uid` (UUID), `display_name` (FN, filled automatically from name, company, email or phone), `created_at`, `updated_at`; rule: at least one of name, company, phone or email.
- Optional, single value: given, family, middle, prefix, suffix, nickname, company, job_title, department, birthday (year optional), notes, photo, is_favorite, kind.
- Optional, multi-value (label + is_primary): phones (E.164), emails, addresses (7 ADR parts), urls, dates, relations.
- Groups: many-to-many with name + color, exported as vCard CATEGORIES.

## 5. Design tokens
Applied in `tokens.css`. Primary `#0B57D0`, surface `#F2F2F7`, Apple increased-contrast avatar palette, IBM Plex Sans + IBM Plex Sans Arabic, line height 1.7 for Arabic, 4px spacing scale. Check the avatar colors against WCAG 4.5:1 with white text.

## Sources (fetched)
- https://rfc-editor.org/rfc/rfc6350
- https://en.wikipedia.org/wiki/VCard
- https://developer.apple.com/design/human-interface-guidelines/color
- https://fluent2.microsoft.design/typography
- https://fluent2.microsoft.design/color
- https://fontsource.org/fonts/ibm-plex-sans-arabic/about
- https://fonts.google.com/specimen/Tajawal/about
- https://github.com/asbiin/monica
- https://monicahq.com/en/personal-crm/
- https://support.google.com/contacts/answer/1069522

Couldn't load (JavaScript-only or redirect): m3.material.io, the Google Fonts pages for Plex Arabic and Noto Arabic, canvas.hubspot.com.
