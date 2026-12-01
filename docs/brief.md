# Project brief — Contacts on Vercel

_Last updated: 2026-12-01 (end of day). Summarizes the project chats so far._

## Goal
Build a complete bilingual (English/Arabic) **Contacts** app and use it to test **Vercel deployment**.
Target stack is **SENN**: **S**QLite, **E**xpress, **N**ext.js, **N**ode (REST API + Next.js front end).

## Phases so far
1. **Planning** — contacts app on a SQLite database with a REST API; research similar apps, then design as a separate step.
2. **Research** (2026-11-30) — colors, fonts, localization and fields from Apple, Fluent 2, Google, HubSpot, Monica and vCard 4.0 (RFC 6350). Output: [`assets/research.md`](../assets/research.md).
3. **Design** (2026-11-30) — design system (one blue accent `#0B57D0`, IBM Plex Sans + IBM Plex Sans Arabic, 4px spacing, colored initials avatars), logos, icons and a 3D phone-book entry page. Output: `assets/`.
4. **Front end v0.1.0** (2026-11-30) — Next.js 16 app: `/` 3D loading screen, `/contacts` manager (groups, A–Z search, detail card, add/edit/delete, favorites, EN/AR RTL, light/dark, gender-based avatars). Data in `localStorage` for now.

## Design assets (HTML)
Open through a local server (e.g. `npx serve assets`); the 3D page can't load its texture from `file://`.

| File | What it is |
|---|---|
| [`assets/index.html`](../assets/index.html) | Static design mockup of the contacts screen |
| [`assets/3d/phonebook-3d.html`](../assets/3d/phonebook-3d.html) | 3D phone book entry page (three.js) |
| [`assets/design-system/cover.html`](../assets/design-system/cover.html) | Design-system cover page |

Supporting files: [`assets/tokens.css`](../assets/tokens.css), [`assets/design-system/tokens.json`](../assets/design-system/tokens.json), [`assets/design-system/README.md`](../assets/design-system/README.md), [`assets/3d/README.md`](../assets/3d/README.md), logos (`logo.svg`, `logo-female.svg`, `logo-main.svg`) and icons (`icon-email.svg`, `icon-web.svg`, `icon-social.svg`).

5. **First deployment** (2026-12-01) — pushed to GitHub `icon-ramico/vercel-loading`, imported into Vercel (team `icon-2ee3`, project `vercel-loading`), production build **Ready**. Turso installed from the Vercel Marketplace (free Starter plan, database `database-bole-prism`), not yet connected to the project.

## Current status
- Live at https://vercel-loading.vercel.app (protected by Vercel Authentication; see Issues).
- v0.1.0 still saves contacts in each visitor's browser (`localStorage`), so data is per browser, not shared.
- Turso database exists but the app doesn't use it yet.
- Open items: see [`vault/Logs/Issues log.md`](../vault/Logs/Issues%20log.md) (no tests, no linter, no CSP, `confirm()` delete, single phone/email in form, no vCard).

## Environment variables
| Where | File / place | In git? |
|---|---|---|
| Local | `.env.local` (Next.js ignores it) | No |
| Template | `.env.example` (names only) | Yes |
| Vercel | Project → Settings → Environment Variables | Never |

Planned: `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN` (added by the Turso integration), `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`. Pull Vercel values locally with `vercel env pull .env.development.local`.

## Issues faced (2026-12-01)
- **`*.vercel.app` blocked by the internet provider.** "Connection reset" in Firefox, the Claude built-in browser and the phone on mobile data, while `vercel.com` worked and a friend on another network could open the site. Not a project or router setting. Workarounds: Cloudflare WARP (worked) or Firefox's built-in VPN (chosen). Permanent fix for other visitors: a custom domain.
- **Vercel Authentication on every address.** Project protection is `all_except_custom_domains`, so visitors must sign in to Vercel. Change under Settings → Deployment Protection (https://vercel.com/icon-2ee3/vercel-loading/settings/deployment-protection) to Standard Protection once the admin login exists.
- **"Data saved without a database."** A friend's added contact persisted because it lives in his browser's `localStorage`, not on the server.
- **Turso install looked unfinished.** It completed: Vercel creates the Turso account on install; no separate sign-up needed. No AWS account needed.

## Next steps
1. ADR-0005: Turso + single repo + API as Next.js route handlers (supersedes ADR-0004).
2. Local SQLite file (`file:contacts.db`), `db/schema.sql`, migration script.
3. `app/api/contacts` CRUD routes with Joi validation.
4. Admin login: `/login`, bcrypt hash from env, signed httpOnly session cookie, `middleware.ts` guarding `/contacts` and `/api/*`.
5. Switch `ContactsApp` from `localStorage` to the API.
6. Connect `database-bole-prism` to the project (Storage → Connect Project), add admin env vars, redeploy, then set Deployment Protection to Standard.

See also: [decisions.md](decisions.md), `vault/` (changelog, dev logs, ADRs, standards).
