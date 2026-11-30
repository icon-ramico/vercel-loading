# Contacts (Next.js)

Built from the design in `assets/` (research, tokens, 3D phone book, avatar SVGs).

- `/` — entry/loading screen: the 3D phone book (Three.js) floats and follows the pointer; a progress bar tracks asset loading, then **Open contacts** appears.
- `/contacts` — three-pane contacts app (groups · A–Z list · detail), English/Arabic (RTL), light/dark, saved in `localStorage`.
- Avatars come from the gender entered on each contact: male → `public/avatars/male.svg`, female → `public/avatars/female.svg`, not specified → colored initials.

```
npm install
npm run dev
```
