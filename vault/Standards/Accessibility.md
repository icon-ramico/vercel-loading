---
title: Accessibility
tags: [standards, a11y]
standard: WCAG 2.2 AA
---

# Accessibility — WCAG 2.2, level AA

## In place
- Buttons are real `<button>` elements; filters use `aria-pressed`.
- The loader progress bar has `role="progressbar"` and `aria-valuenow`; icon-only buttons have `aria-label`.
- The favorite state shows a ★ as well as color (design system rule; WCAG 1.4.1).
- The dialog is a native `<dialog>` opened with `showModal()`, so focus stays inside and **Esc** closes it. Focus starts in **First name**.
- Gender radios stay keyboard-reachable and show a focus ring (WCAG 2.4.7).
- Avatar images are decorative (`alt=""`); the name is shown next to them.

## To check
- Contrast: white initials on each `avatar-1`…`avatar-10` must reach 4.5:1 (1.4.3). Check `avatar-3` `#A16A00` and `avatar-10` `#956D51` first.
- Target size: buttons at least 24×24 px (2.5.8).
- Reduced motion: stop the book's float and turning when `prefers-reduced-motion: reduce` is set (good practice; see 2.3.3).
- The 3D canvas needs a text alternative (`aria-label` or a hidden description) (1.1.1).
- Translate the delete confirmation ([[Issues log#ISS-005]]).
