<h1 align="center">📝 Note Keeper</h1>

<p align="center">
  A Google Keep–style notes app built with <strong>React</strong> and <strong>Material UI</strong>: add a note with a title and content, and delete it when you're done.
</p>

---

## ✨ Features

- **Expanding input:** the "Take a note…" box grows to show the title field when you click it.
- **Add notes** with a floating action button (Material UI `Fab` with a `Zoom` animation).
- **Delete notes** from each note card.
- Notes live in React state (`useState`), so they reset when the page reloads.

## 🛠️ Built with

- **React** (Create React App, hooks)
- **Material UI** (`@material-ui/core`, `@material-ui/icons`)

## 🗂️ Structure

```text
src/
├── index.js
└── components/
    ├── App.jsx         # Notes list, addNote / deleteNote
    ├── Header.jsx
    ├── CreateArea.jsx  # Expanding note form
    ├── Note.jsx        # Single note card with delete button
    └── Footer.jsx
public/
├── index.html
└── styles.css
```

## 💻 Run locally

Requires Node.js and npm.

```bash
git clone https://github.com/AhmedElbedfy/note-keeper.git
cd note-keeper
npm install
npm start
# open http://localhost:3000
```

## 🚀 Deployment

The production build lives in the `docs/` folder, so GitHub Pages can serve it straight from the `main` branch (Settings → Pages → Deploy from a branch → `main` / `docs`). Routes use `HashRouter` so page refreshes work on Pages.

To publish a new version:

```bash
npm install
# Node 17 or newer needs the legacy OpenSSL flag for this older react-scripts
NODE_OPTIONS=--openssl-legacy-provider npm run build
rm -rf docs && cp -r build docs && touch docs/.nojekyll
git add docs && git commit -m "Rebuild site" && git push
```
