---
status: accepted
date: 2026-11-30
decision-makers: project owner
tags: [adr, 3d]
---

# ADR-0003: Use plain three.js for the 3D entry page

## Context and Problem Statement
`assets/3d/phonebook-3d.html` is the entry page: a 3D phone book that floats and turns toward the pointer. In Next.js it has to work as a component and act as a loading screen.

## Considered Options
- Plain `three` inside a React `useEffect`
- React Three Fiber (`@react-three/fiber` + `drei`)
- An `<iframe>` with the original HTML

## Decision Outcome
Chosen: **plain `three` in `components/PhoneBookLoader.tsx`**, because it keeps the original scene code almost line for line and adds only one dependency.
A `THREE.LoadingManager` drives the progress bar. When loading ends (or fails), **Open contacts** appears, and `/contacts` is prefetched. On unmount, the component frees all geometry, materials, the texture and the renderer.

### Consequences
- Good: the scene matches the design asset, and the user never gets stuck on the loader, because a load error still shows the button.
- Bad: a bigger scene would be easier to manage in React Three Fiber; look at this again if the 3D part grows.
