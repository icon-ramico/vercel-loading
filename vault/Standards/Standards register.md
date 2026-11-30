---
title: Standards register
tags: [standards]
last-review: 2026-11-30
next-review: 2027-05-30
---

# Standards register

Each standard the app follows, the version in use, and how sure we are that it is current.
**Checked** means a web search on that date confirmed it. **Not re-checked** means it was taken from known sources but not confirmed on that date.

| Area | Standard | Version | Note | Checked |
|---|---|---|---|---|
| Changelog | [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) | 1.1.0 | [[Changelog]] | Not re-checked |
| Versions | [Semantic Versioning](https://semver.org/) | 2.0.0 | [[Commits and versioning]] | Not re-checked |
| Commits | [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) | 1.0.0 | [[Commits and versioning]] | Not re-checked |
| Decisions | [MADR](https://adr.github.io/madr/) | 4.0.0 | [[Decisions]] | 2026-11-30 (secondary source) |
| Security | [OWASP Top 10](https://owasp.org/Top10/2025/) | 2025 | [[Security]] | 2026-11-30 |
| Logging | [OpenTelemetry Logs Data Model](https://opentelemetry.io/docs/specs/otel/logs/data-model/) | Stable | [[Logging]] | 2026-11-30 |
| Logging | [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html) | living doc | [[Logging]] | Not re-checked |
| Accessibility | [WCAG](https://www.w3.org/TR/WCAG22/) | 2.2, level AA | [[Accessibility]] | Not re-checked |
| Contact data | [vCard, RFC 6350](https://www.rfc-editor.org/rfc/rfc6350) | 4.0 | [[Contact data]] | 2026-11-30 (in `assets/research.md`) |
| Phone numbers | ITU-T E.164 | — | [[Contact data]] | Not re-checked |
| Dates | ISO 8601 / [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339) | — | [[Contact data]] | Not re-checked |
| Language tags | [BCP 47](https://www.rfc-editor.org/info/bcp47) | — | [[Internationalization]] | Not re-checked |
| Code | TypeScript `strict`, React 19, Next.js 16 | see `package.json` | [[Code style]] | 2026-11-30 (installed) |
| Design | Contacts design system | v1 | [[Design tokens]] | 2026-11-30 |

## Review
Every 6 months, or before a major release: confirm each version, update **Checked**, and log changes in the dev log.
WCAG 3 is still a working draft; do not move to it until W3C publishes it as a Recommendation.
