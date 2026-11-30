---
title: Contacts — log vault
tags: [home]
updated: 2026-11-30
---

# Contacts — log vault

The record for the **Contacts** Next.js app: what changed, why, and the standards it follows.
Open this folder as a vault in Obsidian, or read it as plain Markdown.

## Logs
- [[Changelog]] — released changes, [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/) + [SemVer 2.0.0](https://semver.org/)
- [[Logs/Dev log/2026-11-30|Dev log]] — one note per working day (`Logs/Dev log/YYYY-MM-DD`)
- [[Decisions]] — architecture decision records (MADR 4)
- [[Issues log]] — known problems and follow-ups

## Standards
- [[Standards register]] — every standard, its version, and when it was last checked
- [[Code style]] · [[Commits and versioning]] · [[Logging]]
- [[Security]] · [[Accessibility]] · [[Internationalization]]
- [[Contact data]] · [[Design tokens]]

## Templates
`Templates/` holds [[Templates/Dev log|Dev log]], [[Templates/ADR|ADR]], [[Templates/Issue|Issue]] and [[Templates/Changelog entry|Changelog entry]].
In Obsidian, *Insert template* uses them, and *Daily notes* opens today's dev log from the template.

## How to keep the log
1. Each working day: add a dev log note (what you did, what you checked, what is left).
2. A choice that is hard to reverse: write an ADR, then link it from the dev log.
3. A user-visible change: add a line under **Unreleased** in the [[Changelog]].
4. A bug or gap you won't fix now: add it to the [[Issues log]].
5. Every 6 months: re-check the versions in the [[Standards register]].

## App at a glance
| | |
|---|---|
| Framework | Next.js 16.4 (App Router, Turbopack), React 19.3, TypeScript 7 (strict) |
| 3D | three 0.187 — entry loading screen `/` |
| Routes | `/` 3D phone-book loader → `/contacts` contacts manager |
| Data | browser `localStorage` (`contacts.v1`), seed in `lib/contacts.ts` |
| Design source | `assets/` (research, tokens, 3D book, avatar SVGs) |
