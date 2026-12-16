<h1 align="center">✈️ TRVL</h1>

<p align="center">
  A responsive travel landing site built with <strong>React</strong>: full-screen video hero, destination cards, and a mobile navigation menu.
</p>

---

## ✨ Features

| Page | Route |
|---|---|
| Home: video hero ("Adventure Awaits") and destination cards | `/` |
| Services | `/services` |
| Products | `/products` |
| Sign up | `/sign-up` |

- **Responsive navbar** that turns into a hamburger menu on small screens.
- **Background video** hero section (`public/videos/`).
- **Destination cards** with image zoom on hover.
- Footer with newsletter sign-up, link columns and social icons.

## 🛠️ Built with

- **React** (Create React App), **React Router DOM**
- **CSS3** (component stylesheets, media queries)
- Font Awesome icons

## 🗂️ Structure

```text
src/
├── App.js
└── components/
    ├── Navbar.js / .css
    ├── HeroSection.js / .css
    ├── Cards.js, CardItem.js / Cards.css
    ├── Button.js / .css
    ├── Footer.js / .css
    └── pages/        # Home, Services, Products, SignUp
public/
├── images/
└── videos/
```

## 💻 Run locally

Requires Node.js and npm.

```bash
git clone https://github.com/AhmedElbedfy/trvl.git
cd trvl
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
