---
title: Commits and versioning
tags: [standards, git]
---

# Commits and versioning

## Commit messages — Conventional Commits 1.0.0
```
<type>(<scope>): <short summary>

<body: what and why>

<footer: BREAKING CHANGE: …, Refs: ISS-00N>
```
Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
Scopes for this app: `loader`, `contacts`, `avatar`, `i18n`, `data`, `ui`, `vault`.

Examples:
- `feat(avatar): choose male or female avatar from contact gender`
- `fix(contacts): focus first name when the dialog opens`
- `docs(vault): add ADR-0005 for server storage`

## Versions — SemVer 2.0.0
- `MAJOR` — breaking change to stored data or URLs (for example a new `localStorage` shape with no migration).
- `MINOR` — new feature.
- `PATCH` — bug fix.
While the version is `0.x`, minor versions may still break things; say so in the [[Changelog]].

## Branches and releases
- Work on short branches (`feat/…`, `fix/…`) and merge to `main` through a pull request.
- To release: move **Unreleased** in the [[Changelog]] to a new version with the date, set `version` in `package.json`, and tag `vX.Y.Z`.
