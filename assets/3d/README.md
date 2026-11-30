# 3D phone book — entry page assets
- `phonebook-3d.html` — entry page: a 3D phone book built with Three.js 0.160 (loaded from jsDelivr), floating and turning toward the mouse, with an "Open contacts" button linking to `../index.html`.
- `cover.svg` / `cover.png` — the front-cover texture (1024 px): blue spine band, rings, person figure, phone badge, "Contacts".
- Book colors follow the design system: primary #0B57D0, page white #F4F6FA, tabs red #E9152D, teal #008575, gold #A16A00, purple #564ADE.
Open through a local server (e.g. `npx serve` in the assets folder or Vite) — browsers block loading the cover texture from file://.
