---
title: Code style
tags: [standards, code]
---

# Code style

## Stack
Next.js 16 (App Router, Turbopack) · React 19 · TypeScript `strict` · three.js. Exact versions are in `package.json`; don't upgrade a major version without an ADR ([[Decisions]]).

## Layout
| Folder | Holds |
|---|---|
| `app/` | routes, `layout.tsx`, `globals.css` |
| `components/` | React components, one per file, `PascalCase.tsx` |
| `lib/` | plain TypeScript: data model, helpers, translations |
| `public/` | static files served as they are (avatars, icons, 3D texture) |
| `assets/` | design source; read-only, copy into `public/` |
| `vault/` | this log vault |

## Rules
- Server components by default; add `"use client"` only when a file needs state, effects or browser APIs.
- Use the `@/` import alias, not long `../../` paths.
- No `any`. Model data in `lib/contacts.ts` types.
- Colors, spacing and radii come from CSS variables ([[Design tokens]]); no new hex colors in components.
- Use CSS logical properties (`margin-inline-start`, `inset-inline-end`), never `left`/`right` ([[Internationalization]]).
- Every user-facing string goes through `lib/i18n.ts`, in English and Arabic.
- Clean up in effects: listeners, animation frames, three.js geometry, materials and renderers.

## Before merging
- `npx tsc --noEmit` and `npm run build` pass.
- The change is checked in the browser (both routes, both languages).
- [[Changelog]] **Unreleased** is updated if users would notice.
