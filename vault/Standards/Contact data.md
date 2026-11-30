---
title: Contact data
tags: [standards, data]
standard: vCard 4.0 (RFC 6350), E.164
---

# Contact data

The model in `lib/contacts.ts` follows vCard 4.0 ([RFC 6350](https://www.rfc-editor.org/rfc/rfc6350)), from `assets/research.md`.

| App field | vCard | Rule |
|---|---|---|
| `id` | `UID` | UUID (`crypto.randomUUID()`) |
| `displayName()` | `FN` | built from name, then company, email, then phone |
| `givenName`, `familyName` | `N` | first name required |
| `gender` | `GENDER` (`M`, `F`, empty) | `male` / `female` / `unspecified`; drives the avatar ([[ADR-0002 Gender-based avatars]]) |
| `company`, `jobTitle` | `ORG`, `TITLE` | optional |
| `phones[]` | `TEL` (`tel:` URI) | stored in E.164 (`+962791234567`) |
| `emails[]` | `EMAIL` | optional, repeatable |
| `urls[]` | `URL` | always `https://` |
| `address` | `ADR` | one line now; the 7-part ADR later |
| `groups[]` | `CATEGORIES` | `work`, `family`, `friends` |
| `notes` | `NOTE` | free text |
| `createdAt`, `updatedAt` | `REV` | ISO 8601, UTC |

## Rules
- A contact needs a first name **and** at least one phone or email (form rule).
- Each repeatable value has a `label` and may have `isPrimary`.
- The stored shape has a version (`contacts.v1`); a new shape needs a migration and a SemVer major change ([[Commits and versioning]]).
- Contact data is personal data: never log it ([[Logging]]).
