---
status: accepted
date: 2026-11-30
decision-makers: project owner
tags: [adr, data]
---

# ADR-0004: Keep contacts in the browser's `localStorage` for now

## Context and Problem Statement
The first version needs to save contacts between visits without a backend.

## Considered Options
- `localStorage` (key `contacts.v1`)
- IndexedDB
- A server database (for example Postgres on Vercel)

## Decision Outcome
Chosen: **`localStorage`**, because it is enough for a single-user first version and needs no server.
The key has a version (`contacts.v1`) so the stored shape can be migrated later. If nothing is stored, the seed data in `lib/contacts.ts` is used.

### Consequences
- Bad: data stays in one browser and isn't shared or backed up.
- Bad: contact details are personal data stored unencrypted in the browser; see [[Security]] and [[Logging]].
- Next: replace this with a server API when there are accounts; write a new ADR then.
