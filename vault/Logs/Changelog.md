---
title: Changelog
tags: [log, changelog]
standard: Keep a Changelog 1.1.0, SemVer 2.0.0
---

# Changelog

All notable changes to the Contacts app. The format follows [Keep a Changelog 1.1.0](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning 2.0.0](https://semver.org/spec/v2.0.0.html).
Sections: Added, Changed, Deprecated, Removed, Fixed, Security. Newest version first; dates are ISO 8601 (`YYYY-MM-DD`).

## [Unreleased]
### Added
- Project docs: `docs/brief.md` and `docs/decisions.md`, linked from `CLAUDE.md` with the HTML design assets.
- First deployment to Vercel (`vercel-loading.vercel.app`); Turso database provisioned, not yet used.

## [0.1.0] - 2026-11-30
### Added
- Entry route `/`: a 3D phone book loading screen (three.js) that floats and turns toward the pointer, with zoom, auto-rotate and reset controls. A progress bar follows asset loading, then shows **Open contacts**. See [[ADR-0003 Three.js loading screen]].
- Route `/contacts`: groups sidebar, A–Z list with search, detail card; add, edit, delete and favorite contacts.
- Avatars from the gender entered on a contact: male → `public/avatars/male.svg`, female → `public/avatars/female.svg`, not specified → colored initials. See [[ADR-0002 Gender-based avatars]].
- English and Arabic UI with right-to-left layout; light and dark themes.
- Email, website and social icons on the detail card.
- Seed data with 5 contacts; contacts kept in `localStorage`. See [[ADR-0004 Local storage for contacts]].

### Fixed
- The new-contact dialog now puts the cursor in **First name**; before, the hidden gender radio took focus and typing was lost.

[Unreleased]: ../../compare/v0.1.0...HEAD
[0.1.0]: ../../releases/tag/v0.1.0
