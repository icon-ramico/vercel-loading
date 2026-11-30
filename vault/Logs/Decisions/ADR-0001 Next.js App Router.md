---
status: accepted
date: 2026-11-30
decision-makers: project owner
tags: [adr]
---

# ADR-0001: Build on Next.js 16 with the App Router and TypeScript

## Context and Problem Statement
The design in `assets/` is static HTML. The app needs routing (entry page → contacts), a component model, and a way to deploy on Vercel (the repo is `vercel-loading`).

## Considered Options
- Next.js 16 with the App Router
- Vite + React
- Keep the static HTML pages

## Decision Outcome
Chosen: **Next.js 16 with the App Router**, because it deploys on Vercel with no setup, gives file-based routes for `/` and `/contacts`, and loads IBM Plex fonts on its own server through `next/font`.
TypeScript runs in `strict` mode.

### Consequences
- Good: both routes are pre-rendered as static pages, so they load fast.
- Good: fonts are self-hosted, so no request goes to Google Fonts at runtime.
- Bad: the 3D and contacts screens are client components (`"use client"`), so most of the UI still runs in the browser.
