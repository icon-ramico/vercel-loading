---
title: Issues log
tags: [log, issues]
---

# Issues log

Known problems and gaps. Each entry has an ID, status (`open` / `fixed` / `won't fix`), severity (`high` / `medium` / `low`), and the date found.
Close an entry by changing its status and linking the change in the [[Changelog]].

| ID | Title | Severity | Status | Found |
|---|---|---|---|---|
| ISS-001 | Loader title overlaps the book in small windows | low | open | 2026-11-30 |
| ISS-002 | No automated tests | medium | open | 2026-11-30 |
| ISS-003 | No linter set up | low | open | 2026-11-30 |
| ISS-004 | No Content Security Policy or security headers | medium | open | 2026-11-30 |
| ISS-005 | Delete uses the browser `confirm()` dialog | low | open | 2026-11-30 |
| ISS-006 | Only one phone and one email can be edited in the form | low | open | 2026-11-30 |
| ISS-007 | No vCard import or export | low | open | 2026-11-30 |

## ISS-001
Loader title overlaps the book in small windows. In windows about 800×600, the "Contacts" heading at the bottom sits on the lower part of the book. The original `assets/3d/phonebook-3d.html` does the same. Fix idea: move the camera back or the book up when the window is short.

## ISS-002
No automated tests. Add unit tests for `lib/contacts.ts` (display name, initials, avatar choice, phone normalizing) and one browser test for the add-contact flow.

## ISS-003
No linter set up. `next lint` was removed in Next.js 16, so ESLint needs its own config (flat config, `eslint-config-next`). Some files already have `eslint-disable` comments for `@next/next/no-img-element`.

## ISS-004
No Content Security Policy or security headers. See [[Security]] (OWASP A02 Security Misconfiguration).

## ISS-005
Delete uses the browser `confirm()` dialog. It is not translated with the rest of the UI. Replace it with an in-app dialog.

## ISS-006
Only one phone and one email can be edited in the form. The data model allows many ([[Contact data]]), but extra values are kept and can't be edited yet.

## ISS-007
No vCard import or export. See [[Contact data]].
