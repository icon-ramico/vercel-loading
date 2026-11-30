---
title: Logging
tags: [standards, logging]
---

# Logging

This note covers the app's **runtime logs**, not the project logs in `Logs/`. The app has no logging yet; this is the standard to use when it gets some (for example with a server API — [[ADR-0004 Local storage for contacts]]).

## Shape — OpenTelemetry Logs Data Model
Write structured logs (one JSON object per line), using the field names from the [OpenTelemetry Logs Data Model](https://opentelemetry.io/docs/specs/otel/logs/data-model/):

| Field | Example | Rule |
|---|---|---|
| `Timestamp` | `2026-11-30T14:05:12.345Z` | UTC, RFC 3339 |
| `SeverityText` / `SeverityNumber` | `INFO` / `9` | see levels below |
| `Body` | `"contact saved"` | short, fixed message — no values inside it |
| `EventName` | `contacts.contact.saved` | `app.area.action` |
| `Attributes` | `{ "contact.id": "…", "contact.gender_set": true }` | IDs and flags, never personal data |
| `TraceId` / `SpanId` | from the request | link a log line to its request |
| `Resource` | `{ "service.name": "contacts", "service.version": "0.1.0", "deployment.environment.name": "production" }` | set once |

## Levels
| Level | Number | Use for |
|---|---|---|
| `DEBUG` | 5 | details while developing; off in production |
| `INFO` | 9 | normal events: contact created, edited, deleted; app loaded |
| `WARN` | 13 | something odd that recovered: the 3D texture failed, so the loader showed the button anyway |
| `ERROR` | 17 | a failed action: save failed, stored data could not be read |
| `FATAL` | 21 | the app cannot run |

## Never log (contacts are personal data)
- Names, phone numbers, emails, addresses, notes, gender, birthdays.
- Full `localStorage` contents or request bodies.
- Secrets: tokens, cookies, API keys.

Log the contact's `id` instead. If a value must be shown for debugging, mask it (`+962 ••• ••34`).

## Security events to log — OWASP A09:2025 *Security Logging & Alerting Failures*
Once there are accounts, log sign-in success and failure, access denied, input that fails validation on the server, and bulk export or bulk delete. Send these to an alerting rule, not only to a file.
Follow the [OWASP Logging Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html): encode log values to stop log injection, protect logs from changes, and set how long they are kept.

## Where logs go
- Development: the console.
- Production on Vercel: Vercel runtime logs, or an OpenTelemetry exporter (`@vercel/otel`) to the chosen backend.
- Browser errors: report through a small `/api/log` route that applies the same rules, so client code never sends personal data elsewhere.
