# CLAUDE.md

Guidance for Claude Code in this repository.

## What this is
**Contacts**, a Next.js app built from the design in `assets/`:
- `/` is the entry/loading screen: a 3D phone book (three.js) that floats and follows the pointer, then shows **Open contacts**.
- `/contacts` is the contacts manager: groups sidebar, A–Z list with search, detail card, add/edit/delete, favorites, English/Arabic (RTL), light/dark.
- Avatars come from the contact's `gender`: `male` → `public/avatars/male.svg`, `female` → `public/avatars/female.svg`, `unspecified` → colored initials. Never guess gender from a name.

## Project docs
- [`docs/brief.md`](docs/brief.md): project goal (SENN stack + Vercel test), phases, status, next steps. Read first.
- [`docs/decisions.md`](docs/decisions.md): summary of all decisions and open questions; full ADRs in `vault/Logs/Decisions/`.
- Design assets as HTML (serve with `npx serve assets`):
  - [`assets/index.html`](assets/index.html): contacts screen mockup
  - [`assets/3d/phonebook-3d.html`](assets/3d/phonebook-3d.html): 3D phone book entry page
  - [`assets/design-system/cover.html`](assets/design-system/cover.html): design-system cover
- Update `docs/` when goals, status or a decision change.

## Commands
```
npm install
npm run dev      # http://localhost:3000
npm run build
npx tsc --noEmit
```
There are no tests or linter yet (see `vault/Logs/Issues log.md`).

## Stack
Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, three.js. Fonts come from `next/font` (IBM Plex Sans + IBM Plex Sans Arabic).

## Layout
| Path | Holds |
|---|---|
| `app/` | routes (`page.tsx`, `contacts/page.tsx`), `layout.tsx`, `globals.css` (design tokens + all styles) |
| `components/` | `PhoneBookLoader.tsx` (3D loader), `ContactsApp.tsx` (contacts UI + dialog), `Avatar.tsx` |
| `lib/` | `contacts.ts` (model, seed data, avatar logic, `localStorage`), `i18n.ts` (en/ar strings) |
| `public/` | avatars, icons, `3d/cover.png`, `logo.svg` (copied from `assets/`) |
| `assets/` | design source (research, tokens, original 3D HTML). Treat as read-only; copy into `public/` |
| `vault/` | log vault: changelog, dev logs, decision records, issues, standards (Obsidian-compatible) |

## Rules
- Add `"use client"` only where state, effects or browser APIs are needed.
- Use the `@/` import alias.
- Colors, spacing and radii come from CSS variables in `app/globals.css`; don't add raw hex colors in components.
- Use CSS logical properties only (`inset-inline-start`, `margin-inline-end`); never `left`/`right`.
- Every user-facing string goes in `lib/i18n.ts` in **both** `en` and `ar`.
- Wrap names in `<bdi>`; phone numbers, emails and URLs get `dir="ltr"`. Store phones in E.164.
- Contacts are stored in `localStorage` under `contacts.v1`. Changing the stored shape needs a migration and a new key version.
- three.js effects must clean up: cancel the animation frame, remove listeners, dispose geometry, materials, textures and the renderer.
- Never log contact details (names, phones, emails, addresses, notes, gender). Log IDs only.

## Keeping the vault up to date
After a change, update `vault/`:
- A user-visible change goes in a line under **Unreleased** in `vault/Logs/Changelog.md` (Keep a Changelog).
- A day of work goes in a note at `vault/Logs/Dev log/YYYY-MM-DD.md`.
- A hard-to-reverse choice gets a new ADR in `vault/Logs/Decisions/` (MADR), added to `Decisions.md`.
- A known gap goes in `vault/Logs/Issues log.md`.

Commit messages follow Conventional Commits (`feat(avatar): …`, `fix(contacts): …`, `docs(vault): …`).

## Before finishing a change
`npx tsc --noEmit` and `npm run build` pass, and both routes have been checked in the browser in English and Arabic.
