---
status: accepted
date: 2026-11-30
decision-makers: project owner
tags: [adr, avatars]
---

# ADR-0002: Choose avatar images from the contact's gender

## Context and Problem Statement
The assets include a male figure (`logo.svg`) and a female figure (`logo-female.svg`). The request was to show these "according to the data inserted". The design system ([[Design tokens]]) says contacts without a photo get colored initials.

## Considered Options
- A `gender` field with `male` / `female` / `unspecified`, mapped to an image or to initials
- Guess gender from the first name
- Use initials only

## Decision Outcome
Chosen: **a `gender` field the user picks**, with three values:

| `gender` | Avatar |
|---|---|
| `male` | `public/avatars/male.svg` |
| `female` | `public/avatars/female.svg` |
| `unspecified` (default) | white initials on `avatar-1`…`avatar-10`, picked by hashing the display name |

The logic is in `lib/contacts.ts` (`avatarImage`) and `components/Avatar.tsx`.
Names are never used to guess gender: guesses are often wrong, especially across Arabic and English names.

### Consequences
- Good: the user decides; "Not specified" is the default and is always a choice.
- Good: the form shows the avatar change live, before saving.
- Neutral: when contact photos are added, a photo should win over the gender image.
