# Decisions — Contacts on Vercel

_Summary of decisions from the project chats. Full records (MADR) live in [`vault/Logs/Decisions/`](../vault/Logs/Decisions/Decisions.md)._

| # | Decision | Why | Status | Date |
|---|---|---|---|---|
| D1 | Target stack SENN: SQLite + Express + Next.js + Node | Small full-stack app to test Vercel deployment | planned | 2026-11 |
| D2 | Research first, then design as a separate step | Ground design in real contacts apps | done | 2026-11-30 |
| D3 | Fields follow vCard 4.0; only display name required + at least one of name/company/phone/email; phones in E.164 | Interop and import/export later | accepted | 2026-11-30 |
| D4 | One accent `#0B57D0`, IBM Plex Sans + IBM Plex Sans Arabic, 4px spacing, colored initials avatars | Calm bilingual design; Arabic + Latin in one family | accepted | 2026-11-30 |
| D5 | Bilingual EN/AR with RTL, CSS logical properties only, `<bdi>` for names, `dir="ltr"` for phones/emails | Correct RTL layout | accepted | 2026-11-30 |
| D6 | Next.js 16 App Router + TypeScript strict | Zero-setup Vercel deploy, file routes, self-hosted fonts | accepted (ADR-0001) | 2026-11-30 |
| D7 | Avatar from user-chosen `gender` (male/female/unspecified → initials); never guess from name | Guesses are wrong, esp. across Arabic/English | accepted (ADR-0002) | 2026-11-30 |
| D8 | Plain three.js for the 3D entry/loading page, with LoadingManager progress | Keeps asset code nearly as-is; one dependency | accepted (ADR-0003) | 2026-11-30 |
| D9 | Contacts in `localStorage` (`contacts.v1`) for v0.1 | No backend needed yet | accepted, temporary (ADR-0004) | 2026-11-30 |
| D10 | `assets/` is read-only design source; copy into `public/` | Keep design originals intact | accepted | 2026-11-30 |
| D11 | Log changes in `vault/` (Keep a Changelog, MADR ADRs, dev logs); Conventional Commits | Traceable history | accepted | 2026-11-30 |
| D13 | Database: Turso (hosted SQLite) via Vercel Marketplace, free Starter plan; local dev uses a `file:contacts.db` | Vercel has no persistent disk; free, no card | accepted | 2026-12-01 |
| D14 | One repo; API as Next.js route handlers, not a separate Express repo | One deploy, no CORS, simpler for a test project | accepted | 2026-12-01 |
| D15 | Single admin user from env vars (`ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH`, `SESSION_SECRET`); no users table | Test project needs one login | accepted | 2026-12-01 |
| D16 | Secrets in `.env.local` locally and Vercel env settings in production; never committed | Standard practice | accepted | 2026-12-01 |
| D17 | Test the site through Firefox's built-in VPN while `*.vercel.app` is blocked locally | Provider blocks the domain | accepted | 2026-12-01 |
| D12 | Never log contact details, IDs only | Personal data | accepted | 2026-11-30 |

## Open decisions
- **Custom domain** so visitors whose provider blocks `vercel.app` can open the app.
- **Deployment Protection** — switch to Standard Protection after the admin login ships.
