---
title: Security
tags: [standards, security]
standard: OWASP Top 10:2025
---

# Security

Checked against the [OWASP Top 10:2025](https://owasp.org/Top10/2025/). The A01, A08, A09 and A10 names come from owasp.org; the others come from secondary sources ([[Standards register]]).

| # | Risk | Where it applies here | State |
|---|---|---|---|
| A01 | Broken Access Control | No accounts yet; needed before any server storage | n/a now |
| A02 | Security Misconfiguration | No CSP or security headers | **open** — [[Issues log#ISS-004]] |
| A03 | Software Supply Chain Failures | npm dependencies; commit `package-lock.json` | keep `npm audit` clean, review upgrades |
| A04 | Cryptographic Failures | Contacts stored unencrypted in `localStorage` | accepted for v0.1 — [[ADR-0004 Local storage for contacts]] |
| A05 | Injection | React escapes text; no `dangerouslySetInnerHTML`; URLs are forced to `https://` | ok |
| A06 | Insecure Design | Personal data model; see [[Contact data]] | review with server work |
| A07 | Authentication Failures | No sign-in yet | n/a now |
| A08 | Software or Data Integrity Failures | Data read from `localStorage` is not validated | add a schema check on load |
| A09 | Security Logging & Alerting Failures | No logging yet | follow [[Logging]] |
| A10 | Mishandling of Exceptional Conditions | Storage errors are caught; 3D load errors still show the button | ok |

## Rules
- Add headers in `next.config.ts`: `Content-Security-Policy`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`.
- `images.dangerouslyAllowSVG` is on only for our own SVG files in `public/`. Never allow user-uploaded SVGs through it.
- External links use `rel="noreferrer"`.
- Never put contact data in URLs or query strings.
